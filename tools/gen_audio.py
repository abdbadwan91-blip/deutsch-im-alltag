import json, wave, subprocess, os, re
from piper import PiperVoice
from piper.config import SynthesisConfig
V='voices/de_DE-%s.onnx'
voices={k:PiperVoice.load(V%k) for k in ['thorsten-medium','karlsson-low','kerstin-low','ramona-low']}
cfg=SynthesisConfig(length_scale=1.08)
FIX=[(r'9:30 Uhr','neun Uhr dreißig'),(r'16:15 Uhr','sechzehn Uhr fünfzehn'),(r'unter 110','unter eins eins null'),(r'Dr\. ','Doktor '),(r'B2-Niveau','B-zwei-Niveau'),(r'B1-Zertifikat','B-eins-Zertifikat'),(r'Mmh,','Mmmh,'),(r'Öztürk','Östürk')]
data=json.load(open('lines.json'))
root='/workspace/deutsch-app/assets/audio'
man={}
for d in data:
    order={'m':['thorsten-medium','karlsson-low'],'f':['kerstin-low','ramona-low']}
    assign={}
    for k,s in d['sp'].items():
        assign[k]=order[s['g']].pop(0) if order[s['g']] else ('thorsten-medium' if s['g']=='m' else 'kerstin-low')
    os.makedirs(f"{root}/{d['id']}",exist_ok=True)
    for i,(sp,t) in enumerate(d['lines']):
        for a,b in FIX: t=re.sub(a,b,t)
        wav=f"/tmp/a.wav"; mp3=f"{root}/{d['id']}/{i}.mp3"
        with wave.open(wav,'wb') as w: voices[assign[sp]].synthesize_wav(t,w,syn_config=cfg)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',wav,'-ac','1','-ar','22050','-b:a','40k',mp3],check=True)
    man[d['id']]=len(d['lines'])
    print(d['id'],assign,flush=True)
open('/workspace/deutsch-app/data/audio.js','w').write('/* automatisch erzeugt: Anzahl Audiodateien je Dialog (Piper TTS) */\nDA.setAudio('+json.dumps(man)+');\n')
