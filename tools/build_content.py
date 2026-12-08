#!/usr/bin/env python3
"""Kompiliert content/*.txt (kompaktes Autorenformat) zu data/*.js im Format von data/README.md.
Dialogdateien: content/med*.txt -> data/med.js usw.  Listen: content/list_*.txt -> data/list_*.js"""
import json, re, sys, glob, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, 'content'); D = os.path.join(ROOT, 'data')
MED_NOTE = ' (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)'
ISL_NOTE = ' (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)'
errors = []
def err(m): errors.append(m)
J = lambda o: json.dumps(o, ensure_ascii=False)

def parse_dialogues(path):
    out = []; d = None
    for n, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.rstrip('\n').strip()
        if not line or line.startswith('#'): continue
        where = f'{os.path.basename(path)}:{n}'
        if line.startswith('==='):
            f = [x.strip() for x in line[3:].split('|')]
            if len(f) != 5: err(f'{where} header needs 5 fields'); continue
            d = dict(id=f[0], level=int(f[1]), topic=f[2], title=f[3], title_ar=f[4], setting_ar='', warning=False,
                     speakers={}, lines=[], phrases=[], vocab=[], tip='', quiz=[], _where=where)
            out.append(d); continue
        if d is None: err(f'{where} content before header'); continue
        m = re.match(r'^([A-D]) = (.+)$', line)
        if line.startswith('@ '): d['setting_ar'] = line[2:].strip(); continue
        if m:
            f = [x.strip() for x in m.group(2).split('|')]
            if len(f) != 3 or f[2] not in ('m', 'f'): err(f'{where} speaker format'); continue
            d['speakers'][m.group(1)] = dict(name=f[0], role=f[1], g=f[2]); continue
        m = re.match(r'^([A-D])(!?): (.+)$', line)
        if m:
            parts = m.group(3).split(' || ')
            if len(parts) != 2: err(f'{where} line needs DE || AR'); continue
            de, ar = parts[0].strip(), parts[1].strip()
            if len(de.split(' | ')) != len(ar.split(' | ')): err(f'{where} {d["id"]} sentence count DE {len(de.split(" | "))} != AR {len(ar.split(" | "))}')
            l = [m.group(1), de, ar]
            if m.group(2): l.append({'off': True}); d['warning'] = True
            d['lines'].append(l); continue
        if line.startswith('p: ') or line.startswith('v: '):
            parts = line[3:].split(' = ')
            if len(parts) != 2: err(f'{where} phrase/vocab needs one " = "'); continue
            (d['phrases'] if line[0] == 'p' else d['vocab']).append([parts[0].strip(), parts[1].strip()]); continue
        if line.startswith('tip: '): d['tip'] = line[5:].strip(); continue
        if line.startswith('q: '):
            f = [x.strip() for x in line[3:].split(' || ')]
            if len(f) != 4: err(f'{where} q needs 4 fields'); continue
            opts = [o.strip() for o in f[2].split(' ;; ')]
            a = [i for i, o in enumerate(opts) if o.startswith('*')]
            if len(a) != 1: err(f'{where} q needs exactly one *'); continue
            opts = [o.lstrip('*').strip() for o in opts]
            d['quiz'].append(dict(q=f[0], qa=f[1], o=opts, a=a[0], e=f[3])); continue
        if line.startswith('t: '):
            f = [x.strip() for x in line[3:].split(' || ')]
            if len(f) != 5: err(f'{where} t needs 5 fields'); continue
            d['quiz'].append(dict(q=f[0], qa=f[1], t=1, a=[x.strip().lower() for x in f[2].split(' ;; ')], s=f[3], e=f[4])); continue
        err(f'{where} unknown line: {line[:60]}')
    return out

def emit_dialogue(d, col):
    tip = d['tip'] + (MED_NOTE if col == 'med' else ISL_NOTE if col == 'isl' else '')
    s = ['{', f'  id: {J(d["id"])}, col: {J(col)}, level: {d["level"]}, topic: {J(d["topic"])},',
         f'  title: {J(d["title"])}, title_ar: {J(d["title_ar"])},',
         f'  setting_ar: {J(d["setting_ar"])},' + (' warning: true,' if d['warning'] else ''),
         '  speakers: { ' + ', '.join(f'{k}: {{ name: {J(v["name"])}, role: {J(v["role"])}, g: {J(v["g"])} }}' for k, v in d['speakers'].items()) + ' },',
         '  lines: [']
    s.append(',\n'.join('    ' + J(l).replace('{"off": true}', '{ off: true }') for l in d['lines']))
    s += ['  ],', '  phrases: [', ',\n'.join('    ' + J(p) for p in d['phrases']), '  ],',
          '  vocab: [', ',\n'.join('    ' + J(p) for p in d['vocab']), '  ],',
          f'  tip: {J(tip)},', '  quiz: [']
    qs = []
    for q in d['quiz']:
        if q.get('t'): qs.append(f'    {{ q: {J(q["q"])}, qa: {J(q["qa"])}, t: 1, a: {J(q["a"])}, s: {J(q["s"])}, e: {J(q["e"])} }}')
        else: qs.append(f'    {{ q: {J(q["q"])}, qa: {J(q["qa"])}, o: {J(q["o"])}, a: {q["a"]}, e: {J(q["e"])} }}')
    s += [',\n'.join(qs), '  ]', '}']
    return '\n'.join(s)

SPK = {'L': 'المدرّب', 'S': 'المتعلّم', 'P': 'الفاحص'}
def parse_list(path, kind):
    cats = []; c = None
    for n, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.rstrip('\n').strip()
        if not line or (line.startswith('#') and not line.startswith('## ')): continue
        where = f'{os.path.basename(path)}:{n}'
        if line.startswith('## '):
            f = [x.strip() for x in line[3:].split('|')]
            if len(f) < 4: err(f'{where} cat header needs id|icon|de|ar[|intro]'); continue
            c = dict(id=f[0], icon=f[1], title=f[2], title_ar=f[3], intro_ar=f[4] if len(f) > 4 else '', items=[]); cats.append(c); continue
        if c is None: err(f'{where} item before category'); continue
        f = [x.strip() for x in line.split(' || ')]
        extra = {}
        if kind == 'umgang':  # optionale Zusatzfelder: lit: / ex: / exar: (Redewendungen)
            rest = []
            for x in f:
                m = re.match(r'^(lit|ex|exar): (.+)$', x)
                if m and rest: extra[m.group(1)] = m.group(2)
                else: rest.append(x)
            f = rest
        if kind in ('fahrschule', 'islam'):
            if len(f) not in (2, 3): err(f'{where} fahrschule item needs DE || AR [|| note]'); continue
            it = dict(de=f[0], ar=f[1])
            if len(f) == 3 and f[2]: it['note'] = f[2]
            m = re.match(r'^([LSP]): (.+)$', it['de'])
            if m and kind == 'fahrschule': it['who'] = m.group(1); it['de'] = m.group(2)
        else:
            if len(f) not in (4, 5): err(f'{where} umgang item needs street || std || AR || note [|| flags]'); continue
            if len(f) == 4 and re.fullmatch(r'[rxoj](\s*,\s*[rxoj])*', f[3]): f = [f[0], f[1], f[2], '', f[3]]  # nur Flags, keine Notiz
            it = dict(de=f[0], std=f[1], ar=f[2], note=f[3])
            if len(f) == 5 and f[4]:
                for fl in f[4].split(','):
                    fl = fl.strip()
                    if fl not in ('r', 'x', 'o', 'j'): err(f'{where} bad flag {fl}')
                    it[fl] = 1
        if kind == 'umgang':
            W = 'خشن — لا تستخدمها في الدوائر أو المقابلات'
            if it.get('x') and W not in it['note']: it['note'] = (it['note'] + ' — ' if it['note'] not in ('', '—', 'خشنة') else '') + W
            O = 'للفهم فقط — لا تقلها'
            if it.get('o') and 'للفهم فقط' not in it['note']: it['note'] = (it['note'] + ' — ' if it['note'] not in ('', '—', 'خشنة') else '') + O
            if it['note'] == '—': it['note'] = ''
        if extra:
            if set(extra) != {'lit', 'ex', 'exar'}: err(f'{where} lit/ex/exar must come together')
            it.update(extra)
        if '|' in it['de'] or '|' in it['ar']: err(f'{where} stray pipe')
        c['items'].append(it)
    return cats

def main():
    allids = set(); stats = {}
    for col in ('med', 'amt', 'int', 'top', 'isl'):
        files = sorted(glob.glob(os.path.join(C, f'{col}_*.txt')))
        ds = [d for f in files for d in parse_dialogues(f)]
        for d in ds:
            if d['id'] in allids: err(f'duplicate id {d["id"]}')
            allids.add(d['id'])
        if ds:
            hdr = {'med': 'Liste A – Beim Arzt (50 Dialoge)', 'amt': 'Liste B – Jobcenter, Sozialamt & Beratungsstellen (50 Dialoge)', 'int': 'Liste C – Vorstellungsgespräche & Behördengespräche (50 Dialoge)', 'top': 'Liste D – Die gefragtesten Alltagsgespräche (50 Dialoge)', 'isl': 'Liste E – Fragen zum Islam im Alltag (Sprachübung, keine Fatwa)'}[col]
            open(os.path.join(D, f'{col}.js'), 'w', encoding='utf-8').write(
                f'/* {hdr}\n   automatisch erzeugt aus content/{col}_*.txt mit tools/build_content.py – bitte dort bearbeiten.\n   Format: siehe data/README.md */\nDA.addDialogues([\n' + ',\n'.join(emit_dialogue(d, col) for d in ds) + '\n]);\n')
        stats[col] = len(ds)
    for kind in ('fahrschule', 'umgang', 'islam'):
        p = os.path.join(C, f'list_{kind}.txt')
        if not os.path.exists(p): continue
        cats = parse_list(p, kind)
        # stabile IDs: Index in der flachen Liste
        i = 0
        for c in cats:
            for it in c['items']: it['i'] = i; i += 1
        stats[kind] = i
        open(os.path.join(D, f'list_{kind}.js'), 'w', encoding='utf-8').write(
            f'/* Liste {kind} – automatisch erzeugt aus content/list_{kind}.txt mit tools/build_content.py */\nDA.addList({J(kind)}, ' +
            json.dumps(cats, ensure_ascii=False, indent=0).replace('\n', '') .replace('{"title"', '\n{"title"').replace('{"id"', '\n{"id"').replace('{"de"', '\n {"de"') + ');\n')
    print(J(stats))
    if errors:
        print('\n'.join(errors), file=sys.stderr); sys.exit(1)
main()
