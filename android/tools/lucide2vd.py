#!/usr/bin/env python3
"""Lucide-SVG (ISC) → Android VectorDrawable (Strich-Icons)."""
import re, sys, os, xml.etree.ElementTree as ET
SRC = '/workspace/deutsch-tools/package/icons'; OUT = os.path.join(os.path.dirname(__file__), '..', 'app', 'res', 'drawable')
def f(v): return float(v)
def circ(cx, cy, r): return f'M{cx-r},{cy}a{r},{r} 0 1,0 {2*r},0a{r},{r} 0 1,0 {-2*r},0'
def rect(x, y, w, h, rx):
    if not rx: return f'M{x},{y}h{w}v{h}h{-w}z'
    return (f'M{x+rx},{y}h{w-2*rx}a{rx},{rx} 0 0 1 {rx},{rx}v{h-2*rx}a{rx},{rx} 0 0 1 {-rx},{rx}'
            f'h{-(w-2*rx)}a{rx},{rx} 0 0 1 {-rx},{-rx}v{-(h-2*rx)}a{rx},{rx} 0 0 1 {rx},{-rx}z')
for name in sys.argv[1:]:
    root = ET.parse(f'{SRC}/{name}.svg').getroot(); ds = []
    for el in root.iter():
        t = el.tag.split('}')[-1]; a = el.attrib
        if t == 'path': ds.append(a['d'])
        elif t == 'circle': ds.append(circ(f(a['cx']), f(a['cy']), f(a['r'])))
        elif t == 'line': ds.append(f"M{a['x1']},{a['y1']}L{a['x2']},{a['y2']}")
        elif t in ('polyline', 'polygon'):
            pts = re.split(r'[\s,]+', a['points'].strip()); p = 'M' + ' L'.join(f'{pts[i]},{pts[i+1]}' for i in range(0, len(pts), 2)); ds.append(p + ('z' if t == 'polygon' else ''))
        elif t == 'rect': ds.append(rect(f(a.get('x', 0)), f(a.get('y', 0)), f(a['width']), f(a['height']), f(a.get('rx', 0))))
    paths = '\n'.join(f'  <path android:pathData="{d}" android:strokeColor="#FFFFFFFF" android:strokeWidth="2" android:strokeLineCap="round" android:strokeLineJoin="round" android:fillColor="#00000000"/>' for d in ds)
    xml = f'<?xml version="1.0" encoding="utf-8"?>\n<!-- Lucide icon "{name}" (ISC License, lucide.dev) -->\n<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24" android:autoMirrored="false">\n{paths}\n</vector>\n'
    open(os.path.join(OUT, 'ic_' + name.replace('-', '_') + '.xml'), 'w').write(xml)
print('ok', len(sys.argv) - 1)
