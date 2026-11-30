#!/usr/bin/env python3
"""Baut data/lexicon2.js aus content/lexicon2/*.txt (Format: Wort|Arabisch|Typ|Info).
Einträge, die schon in data/lexicon.js stehen, werden übersprungen (lexicon.js hat Vorrang)."""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = set()
for l in open(os.path.join(ROOT, 'data/lexicon.js'), encoding='utf-8'):
    p = l.split('|')
    if len(p) > 1: base.add(p[0].strip())
seen, out, skipped = set(), [], 0
for f in sorted(glob.glob(os.path.join(ROOT, 'content/lexicon2/*.txt'))):
    for l in open(f, encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        p = [x.strip() for x in l.split('|')]
        while len(p) < 4: p.append('')
        w = p[0]
        if not w or not p[1]: raise SystemExit(f'bad line in {f}: {l}')
        if w in base or w in seen: skipped += 1; continue
        seen.add(w); out.append('|'.join(p[:4]).replace('`', "'"))
js = ('/* Wörterbuch Teil 2 – automatisch erzeugt aus content/lexicon2/*.txt mit tools/build_lex2.py\n'
      '   Format: Wort | Bedeutung | Typ | Info  */\nDA.addLexiconText(`\n' + '\n'.join(out) + '\n`);\n')
open(os.path.join(ROOT, 'data/lexicon2.js'), 'w', encoding='utf-8').write(js)
print('lexicon2 entries', len(out), 'skipped', skipped)
