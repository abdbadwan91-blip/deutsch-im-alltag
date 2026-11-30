#!/usr/bin/env python3
"""Inkrementeller Audio-Generator (Piper). Erzeugt nur fehlende/veränderte MP3s für neue Dialoge und Listen.
d01–d18 werden NIE angefasst. Schreibt data/audio.js (Zähler je Dialog/Liste)."""
import json, wave, subprocess, os, re, sys, hashlib
ROOT='/workspace/deutsch-app'; AUD=ROOT+'/assets/audio'; VD='/workspace/deutsch-tools/voices/de_DE-%s.onnx'
MAN=ROOT+'/tools/audio_manifest.json'
PROTECT={f'd{i:02d}' for i in range(1,19)}
from piper import PiperVoice
from piper.config import SynthesisConfig
cfg=SynthesisConfig(length_scale=1.08)
VOICES=['thorsten-medium','karlsson-low','kerstin-low','ramona-low']
voices={}
def V(k):
    if k not in voices: voices[k]=PiperVoice.load(VD%k)
    return voices[k]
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
 (r'Mmh,','Mmmh,'),(r'Öztürk','Östürk'),(r'\bDigga\b','Digga'),(r'\bNee\b','Nee'),(r'\bne\?','ne?'),
]
def fix(t):
    t=t.replace(' | ',' ').replace('„','').replace('“','').replace('…','...')
    for a,b in FIX: t=re.sub(a,b,t)
    return t
def synth(text,voice,mp3):
    wav='/tmp/ga2_%d.wav'%os.getpid()
    with wave.open(wav,'wb') as w: V(voice).synthesize_wav(fix(text),w,syn_config=cfg)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',wav,'-ac','1','-ar','22050','-b:a','40k',mp3],check=True)
def main():
    only=set(sys.argv[1:])
    data=json.loads(subprocess.check_output(['node',ROOT+'/tools/export_json.js']))
    man=json.load(open(MAN)) if os.path.exists(MAN) else {}
    jobs=[]
    for d in data['dialogues']:
        if d['id'] in PROTECT: continue
        order={'m':['thorsten-medium','karlsson-low'],'f':['kerstin-low','ramona-low']}
        assign={}
        for k,s in d['speakers'].items():
            assign[k]=order[s['g']].pop(0) if order[s['g']] else ('thorsten-medium' if s['g']=='m' else 'kerstin-low')
        for i,l in enumerate(d['lines']): jobs.append((d['id'],i,l[1],assign[l[0]]))
    for lid,cats in data['lists'].items():
        k=0
        for c in cats:
            for it in c['items']:
                if lid=='fahrschule': v={'L':'thorsten-medium','S':'karlsson-low','P':'kerstin-low'}.get(it.get('who'),'ramona-low' if k%2 else 'kerstin-low')
                else: v=VOICES[k%4]
                jobs.append((lid,it['i'],it['de'],v)); k+=1
    if only: jobs=[j for j in jobs if j[0] in only]
    todo=[]
    for gid,i,text,v in jobs:
        key=f'{gid}/{i}'; h=hashlib.md5((text+v).encode()).hexdigest()[:10]
        mp3=f'{AUD}/{gid}/{i}.mp3'
        if os.path.exists(mp3) and man.get(key)==h: continue
        todo.append((gid,i,text,v,key,h,mp3))
    print('todo',len(todo),'of',len(jobs),flush=True)
    for n,(gid,i,text,v,key,h,mp3) in enumerate(todo):
        os.makedirs(os.path.dirname(mp3),exist_ok=True)
        synth(text,v,mp3); man[key]=h
        if n%25==0:
            json.dump(man,open(MAN,'w')); print(n,key,flush=True)
    json.dump(man,open(MAN,'w'))
    write_counts(data)
def write_counts(data):
    counts={}
    groups=[d['id'] for d in data['dialogues']]+list(data['lists'].keys())
    for g in groups:
        n=0
        while os.path.exists(f'{AUD}/{g}/{n}.mp3'): n+=1
        counts[g]=n
    open(ROOT+'/data/audio.js','w').write('/* automatisch erzeugt: Anzahl Audiodateien je Dialog/Liste (Piper TTS) – tools/gen_audio2.py */\nDA.setAudio('+json.dumps(counts)+');\n')
    print('audio.js written',len(counts),flush=True)
if __name__=='__main__': main()
