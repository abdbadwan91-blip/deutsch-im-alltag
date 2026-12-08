#!/usr/bin/env python3
"""Audio-Generator v3 (Piper, Muttersprachler-Stimmen). Erzeugt ALLE Satzaufnahmen (auch d01–d18),
Wortaufnahmen (assets/audio/w/) und Hörproben der App-Stimmen (assets/audio/voices/).
Inkrementell: Manifest-Hash aus Text + Stimme. Parallel mit mehreren Prozessen.
Aufruf: venv/bin/python tools/gen_audio3.py [--jobs 4] [--no-words] [gruppe ...]"""
import json, wave, subprocess, os, re, sys, hashlib
from multiprocessing import Pool
ROOT = '/workspace/deutsch-app'; AUD = ROOT + '/assets/audio'; VD = '/workspace/deutsch-tools/voices/de_DE-%s.onnx'
MAN = ROOT + '/tools/audio_manifest.json'
# App-Stimmen: Modell, Sprechtempo (length_scale), Tonhöhe (rubberband, Formanten erhalten)
VOICES = {
  'm1': dict(model='thorsten-high', ls=1.0, pitch=None, g='m', name='Thorsten', ar='رجل – ألماني أصلي (الصوت الرئيسي)'),
  'f1': dict(model='lila_hokuspokus-high', ls=0.85, pitch=None, g='f', name='Lila', ar='امرأة – ألمانية أصلية (الصوت الرئيسي)'),
  'm2': dict(model='thorsten-medium', ls=1.05, pitch=0.891, g='m', name='Thorsten (tief)', ar='رجل ثانٍ – صوت أعمق'),
  'f2': dict(model='lila_hokuspokus-high', ls=0.85, pitch=1.09, g='f', name='Lila (hell)', ar='امرأة ثانية – صوت أعلى'),
  'm3': dict(model='thorsten-high', ls=0.95, pitch=1.06, g='m', name='Thorsten (hell)', ar='رجل ثالث'),
  'f3': dict(model='lila_hokuspokus-high', ls=0.9, pitch=0.95, g='f', name='Lila (tief)', ar='امرأة ثالثة'),
}
ORDER = {'m': ['m1', 'm2', 'm3'], 'f': ['f1', 'f2', 'f3']}
VSIG = {k: f"{v['model']}|{v['ls']}|{v['pitch']}" for k, v in VOICES.items()}
BITRATE = '40k'
SAMPLE = 'Guten Tag! Ich habe seit drei Tagen starke Rückenschmerzen. Können Sie mir bitte helfen?'
def num_de(n):
    return {'0':'null','1':'eins','2':'zwei','3':'drei','4':'vier','5':'fünf','6':'sechs','7':'sieben','8':'acht','9':'neun'}[n]
FIX=[
 (r' × ',' mal '),(r' : 10\)',' geteilt durch zehn)'),(r'\(|\)',' '),(r'(\d),(\d)',r'\1 Komma \2'),(r'\bWES-AA\b','W E S, A A'),(r'\b6b\b','sechs b'),(r'\bP, R, N, D\b','P, R, N, D'),(r'\bOMG\b','O M G'),(r' / ',', '),
 (r'\b116 ?117\b','eins eins sechs, eins eins sieben'),(r'\b112\b','eins eins zwei'),(r'\b110\b','eins eins null'),(r'\b115\b','eins eins fünf'),
 (r'\b(\d{1,2}):00 Uhr',r'\1 Uhr'),(r'\b(\d{1,2}):(\d{2}) Uhr',r'\1 Uhr \2'),(r'\b(\d{1,2}):(\d{2})\b',r'\1 Uhr \2'),
 (r'z\. ?B\.','zum Beispiel'),(r'\bu\. ?a\.','unter anderem'),(r'\bca\.','zirka'),(r'\bbzw\.','beziehungsweise'),(r'\bggf\.','gegebenenfalls'),(r'\bevtl\.','eventuell'),(r'\bd\. ?h\.','das heißt'),(r'\busw\.','und so weiter'),
 (r'\bDr\. ','Doktor '),(r'\bNr\. ?','Nummer '),(r'\bStr\.','Straße'),(r'\bkm/h\b','Kilometer pro Stunde'),(r'\bkm\b','Kilometer'),(r'(\d) ?m\b',r'\1 Meter'),(r'(\d) ?€',r'\1 Euro'),(r'€','Euro'),(r'(\d) ?%',r'\1 Prozent'),
 (r'\beAU\b','e A U'),(r'\bAU\b','A U'),(r'\bMRT\b','M R T'),(r'\bEKG\b','E K G'),(r'\bHNO\b','H N O'),(r'\bTÜV\b','Tüff'),(r'\bPKW\b|\bPkw\b','P K W'),(r'\bLKW\b|\bLkw\b','L K W'),
 (r'\bBAMF\b','Bamf'),(r'\bABH\b','A B H'),(r'\bWG\b','W G'),(r'\bOK\b|\bokay\b','okay'),(r'\bKfz\b','K F Z'),(r'\bIBAN\b','Iban'),(r'\bIT\b','I T'),(r'\bSMS\b','S M S'),(r'\bPDF\b','P D F'),
 (r'\bB1\b','B eins'),(r'\bB2\b','B zwei'),(r'\bA2\b','A zwei'),(r'\bC1\b','C eins'),(r'\bB1-',r'B-eins-'),(r'\bB2-','B-zwei-'),(r'\bU(\d)\b',r'U \1'),
 (r'\bSGB\b','S G B'),(r'\bDB\b','D B'),(r'\bWLAN\b','W-Lan'),(r'\bE-Mail','Imehl'),(r'\bApp\b','Äpp'),(r'\bJobcenter','Dschobcenter'),
 (r'\bDschihad\b','Dschihad'),(r'\bTawakkul\b','Tawakkul'),(r'\bTawaf\b','Tawaf'),(r'\bUmra\b','Umra'),(r'\bIhram\b','Ihram'),(r'\bQibla\b','Kibla'),(r'\bRiba\b','Riba'),(r'\bHidschra\b','Hidschra'),(r'\bHira\b','Hira'),(r'\bHasbunallahu\b','Hasbunallahu'),(r"ni.mal",'nimal'),(r'\bMaryam\b','Marjam'),(r'\bSa.i\b','Sai'), (r'\bEid\b','Id'),(r'\bal-',r'al '),(r'\bQadr\b','Kadr'),(r'\bYarhamukallah\b','Jarhamukallah'),(r'\bDschazakallahu khairan\b','Dschasakallahu chairan'),(r'\bDhuhr\b','Duhr'),(r'\bZakat\b','Sakat'),(r'\bSadaqa\b','Sadaka'),(r'\bquwwata\b','kuwwata'),(r'\b3\. Oktober','dritten Oktober'),(r'^(\d)\. ',r'\1: '),(r'\bSinngemäß:','Sinngemäß.'),
 (r'Mmh,','Mmmh,'),(r'Öztürk','Östürk'),(r'\bDigga\b','Digga'),(r'\bNee\b','Nee'),(r'\bne\?','ne?'),
]
def fix(t):
    t=t.replace(' | ',' ').replace('„','').replace('“','').replace('…','...')
    for a,b in FIX: t=re.sub(a,b,t)
    return t

_voices = {}
def V(model):
    import onnxruntime
    if not getattr(onnxruntime, '_ga3', False):  # ein Thread pro Prozess – sonst Überbelegung der Kerne
        _SO = onnxruntime.SessionOptions
        def so():
            o = _SO(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1; return o
        onnxruntime.SessionOptions = so; onnxruntime._ga3 = True
    from piper import PiperVoice
    if model not in _voices: _voices[model] = PiperVoice.load(VD % model)
    return _voices[model]
def synth(job):
    text, vk, mp3, br = job
    from piper.config import SynthesisConfig
    v = VOICES[vk]; wav = '/tmp/ga3_%d.wav' % os.getpid()
    with wave.open(wav, 'wb') as w: V(v['model']).synthesize_wav(fix(text), w, syn_config=SynthesisConfig(length_scale=v['ls']))
    af = ['-af', f"rubberband=pitch={v['pitch']}:formant=preserved"] if v['pitch'] else []
    os.makedirs(os.path.dirname(mp3), exist_ok=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav] + af + ['-ac', '1', '-ar', '22050', '-b:a', br, mp3], check=True)
    return mp3
RE = re.compile(r"[^\W\d_]+(?:[-'’][^\W\d_]+)*")
def wkey(t): return re.sub(r'[.,!?;:„“"()…]', '', t.strip().lower())
def main():
    args = sys.argv[1:]; jobs_n = max(1, (os.cpu_count() or 4)); words = '--no-words' not in args
    if '--jobs' in args: jobs_n = int(args[args.index('--jobs') + 1])
    only = {a for a in args if not a.startswith('--') and not a.isdigit()}
    data = json.loads(subprocess.check_output(['node', ROOT + '/tools/export_json.js']))
    man = json.load(open(MAN)) if os.path.exists(MAN) else {}
    jobs = []
    for d in data['dialogues']:
        order = {g: list(v) for g, v in ORDER.items()}; assign = {}
        for k, s in d['speakers'].items():
            g = s.get('g', 'm'); assign[k] = order[g].pop(0) if order[g] else ORDER[g][-1]
        for i, l in enumerate(d['lines']): jobs.append((d['id'], str(i), l[1], assign[l[0]], BITRATE))
    for lid, cats in data['lists'].items():
        k = 0
        for c in cats:
            for it in c['items']:
                if lid == 'fahrschule': v = {'L': 'm1', 'S': 'f1', 'P': 'm2'}.get(it.get('who'), 'f1' if k % 2 else 'm1')
                else: v = 'm1' if k % 2 == 0 else 'f1'
                jobs.append((lid, str(it['i']), it.get('sd') or it['de'], v, BITRATE))  # sd = Sprechform (englische Vollformen, Liste abk)
                if it.get('ex'): jobs.append((lid, 'e' + str(it['i']), it.get('sx') or it['ex'], 'f1' if v == 'm1' else 'm1', BITRATE))  # Beispielsatz (sx: Abkürzungen ausgesprochen), andere Stimme
                k += 1
    wmap = {}
    if words:
        seen = {}
        texts = [l[1] for d in data['dialogues'] for l in d['lines']] + [it['de'] for cats in data['lists'].values() for c in cats for it in c['items']]
        for t in texts:
            for m in RE.finditer(t.replace(' | ', ' ')):
                w = m.group(0); k = wkey(w)
                if k and k not in seen: seen[k] = w
        for k, w in seen.items():
            h = hashlib.md5(k.encode()).hexdigest()[:8]; wmap[k] = h
            jobs.append(('w', h, w, 'm1', '32k'))
    for vk, v in VOICES.items(): jobs.append(('voices', vk, SAMPLE, vk, '48k'))
    if only: jobs = [j for j in jobs if j[0] in only]
    todo = []
    for gid, i, text, vk, br in jobs:
        key = f'{gid}/{i}'; h = hashlib.md5((text + VSIG[vk] + br).encode()).hexdigest()[:10]
        mp3 = f'{AUD}/{gid}/{i}.mp3'
        if os.path.exists(mp3) and man.get(key) == h: continue
        todo.append(((text, vk, mp3, br), key, h))
    print('todo', len(todo), 'of', len(jobs), flush=True)
    done = 0
    with Pool(jobs_n) as pool:
        for (job, key, h), _ in zip(todo, pool.imap(synth, [t[0] for t in todo], chunksize=4)):
            man[key] = h; done += 1
            if done % 100 == 0: json.dump(man, open(MAN, 'w')); print(done, key, flush=True)
    json.dump(man, open(MAN, 'w'))
    write_counts(data, wmap if words else None)
def write_counts(data, wmap):
    counts = {}
    for g in [d['id'] for d in data['dialogues']] + list(data['lists'].keys()):
        n = 0
        while os.path.exists(f'{AUD}/{g}/{n}.mp3'): n += 1
        counts[g] = n
    av = [dict(id=k, name=v['name'], g=v['g'], ar=v['ar'], preview=f'assets/audio/voices/{k}.mp3') for k, v in VOICES.items() if k in ('m1', 'f1', 'm2', 'f2') and os.path.exists(f'{AUD}/voices/{k}.mp3')]
    open(ROOT + '/data/audio.js', 'w').write('/* automatisch erzeugt: Anzahl Audiodateien je Dialog/Liste (Piper TTS, Muttersprachler-Stimmen) – tools/gen_audio3.py */\nDA.setAudio(' + json.dumps(counts) + ');\nDA.appVoices = ' + json.dumps(av, ensure_ascii=False) + ';\n')
    if wmap is not None:
        wm = {k: h for k, h in wmap.items() if os.path.exists(f'{AUD}/w/{h}.mp3')}
        open(ROOT + '/data/wordaudio.js', 'w').write('/* automatisch erzeugt: Wortaufnahmen (Kleinbuchstaben → Datei assets/audio/w/<hash>.mp3) – tools/gen_audio3.py */\nDA.wordAudio = ' + json.dumps(wm, ensure_ascii=False, separators=(',', ':')) + ';\n')
        print('wordaudio', len(wm), flush=True)
    print('audio.js written', len(counts), sum(counts.values()), flush=True)
if __name__ == '__main__': main()
