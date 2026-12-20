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

ORD = ['', 'ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten', 'siebten', 'achten', 'neunten', 'zehnten', 'elften', 'zwölften', 'dreizehnten', 'vierzehnten', 'fünfzehnten', 'sechzehnten', 'siebzehnten', 'achtzehnten', 'neunzehnten', 'zwanzigsten', 'einundzwanzigsten', 'zweiundzwanzigsten', 'dreiundzwanzigsten', 'vierundzwanzigsten', 'fünfundzwanzigsten', 'sechsundzwanzigsten', 'siebenundzwanzigsten', 'achtundzwanzigsten', 'neunundzwanzigsten', 'dreißigsten', 'einunddreißigsten']
def post_speech(t, orig):
    """Sprechtext glätten: Ordinalzahlen, §, Bis-Striche, à, fehlender Schlusspunkt."""
    t = re.sub(r'(?<![\d,.])(\d{1,2})\. (?=[A-ZÄÖÜ])', lambda m: ORD[int(m.group(1))] + ' ' if 1 <= int(m.group(1)) <= 31 else m.group(0), t)
    t = t.replace('§', 'Paragraph').replace(' à ', ' zu ')
    t = re.sub(r'(?<=\d)–(?=\d)', ' bis ', t)
    if orig.rstrip().endswith('.') and not re.search(r'[.!?“]$', t.rstrip()): t = t.rstrip() + '.'
    return t

def spoken_abk(cats):
    """Sprechtexte für TTS: Vollform lesen (say), Abkürzungen im Beispielsatz durch die Vollform ersetzen (sx)."""
    items = [it for c in cats for it in c['items']]
    first = lambda s: re.sub(r'\s*\(.*?\)', '', s.split(' / ')[0]).strip()
    cnt = {}
    for it in items:
        for v in it['ab'].split(' / '): cnt[v.strip()] = cnt.get(v.strip(), 0) + 1
    table = {}
    for it in items:
        vs = [v.strip() for v in it['ab'].split(' / ')]; alts = [re.sub(r'\s*\(.*?\)', '', a).strip() for a in it['de'].split(' / ')]
        for vi, v in enumerate(vs):
            sp = it.get('_sp') or it.get('_say') or (alts[vi] if len(alts) == len(vs) else first(it['de']))
            if cnt[v] > 1 or v in ('€', '%', 'S-Bahn', 'U-Bahn', 'Fax') or v.startswith('-') or len(v) < 2: continue
            table[v] = sp
    for k in list(table):
        K = k[0].upper() + k[1:]
        if K not in table and k[0].islower(): table[K] = table[k]
    keys = sorted(table, key=len, reverse=True)
    pat = re.compile(r'(?<![\w.])(' + '|'.join(re.escape(k) for k in keys) + r')(?!\w)(?:\.(?= [a-zäöü]))?')
    sub = lambda m: table[m.group(1)]
    for it in items:
        ex = it.get('ex', ''); sx = it.pop('_exsay', None)
        if sx is None and ex: sx = pat.sub(sub, ex)
        base = sx if sx else ex
        if base:
            base = post_speech(base, ex)
            if base != ex: it['sx'] = base
        sd = it.pop('_say', None)
        if sd: it['sd'] = sd
        it.pop('_sp', None)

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
        if kind == 'abk':  # Abkürzung || Vollform || Arabisch || use: .. || fm: i|n|f || ex: .. || exar: .. [|| note: ..|say: ..|sp: ..|exsay: ..]
            if len(f) < 7: err(f'{where} abk item needs ab || de || ar || use || fm || ex || exar'); continue
            it = dict(ab=f[0], de=f[1], ar=f[2]); kv = {}
            for x in f[3:]:
                m = re.match(r'^(use|fm|ex|exar|note|say|sp|exsay): (.+)$', x)
                if not m: err(f'{where} bad field {x[:30]}'); continue
                kv[m.group(1)] = m.group(2)
            for k in ('use', 'fm', 'ex', 'exar'):
                if k not in kv: err(f'{where} missing {k}')
            if kv.get('fm') not in ('i', 'n', 'f'): err(f'{where} fm must be i|n|f')
            for k in ('use', 'fm', 'ex', 'exar', 'note'):
                if k in kv and kv[k] != '—': it[k] = kv[k]
            for k in ('say', 'sp', 'exsay'):
                if k in kv: it['_' + k] = kv[k]
            if '|' in it['de'] or '|' in it['ar'] or '|' in it['ab']: err(f'{where} stray pipe')
            c['items'].append(it); continue
        extra = {}
        if kind in ('umgang', 'kinder'):  # optionale Zusatzfelder: lit: / ex: / exar:
            rest = []
            for x in f:
                m = re.match(r'^(lit|ex|exar): (.+)$', x)
                if m and rest: extra[m.group(1)] = m.group(2)
                else: rest.append(x)
            f = rest
        if kind in ('fahrschule', 'islam', 'kinder'):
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
            if kind == 'umgang' and set(extra) != {'lit', 'ex', 'exar'}: err(f'{where} lit/ex/exar must come together')
            if kind == 'kinder' and set(extra) != {'ex', 'exar'}: err(f'{where} kinder needs ex and exar together')
            it.update(extra)
        if '|' in it['de'] or '|' in it['ar']: err(f'{where} stray pipe')
        c['items'].append(it)
    return cats

def main():
    allids = set(); stats = {}
    for col in ('med', 'amt', 'int', 'top', 'isl', 'req'):
        files = sorted(glob.glob(os.path.join(C, f'{col}_*.txt')))
        ds = [d for f in files for d in parse_dialogues(f)]
        for d in ds:
            if d['id'] in allids: err(f'duplicate id {d["id"]}')
            allids.add(d['id'])
        if ds:
            hdr = {'med': 'Liste A – Beim Arzt', 'amt': 'Liste B – Jobcenter, Sozialamt & Beratungsstellen', 'int': 'Liste C – Vorstellungsgespräche & Behördengespräche', 'top': 'Liste D – Die gefragtesten Alltagsgespräche', 'isl': 'Liste E – Fragen zum Islam im Alltag (Sprachübung, keine Fatwa)', 'req': 'Liste F – Gewünschte Dialoge (المحادثات التي تم طلبها)'}[col]
            open(os.path.join(D, f'{col}.js'), 'w', encoding='utf-8').write(
                f'/* {hdr}\n   automatisch erzeugt aus content/{col}_*.txt mit tools/build_content.py – bitte dort bearbeiten.\n   Format: siehe data/README.md */\nDA.addDialogues([\n' + ',\n'.join(emit_dialogue(d, col) for d in ds) + '\n]);\n')
        stats[col] = len(ds)
    for kind in ('fahrschule', 'umgang', 'islam', 'abk', 'kinder'):
        p = os.path.join(C, f'list_{kind}.txt')
        if not os.path.exists(p): continue
        cats = parse_list(p, kind)
        if kind == 'abk': spoken_abk(cats)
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
