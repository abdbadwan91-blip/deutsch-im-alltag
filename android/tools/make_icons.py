#!/usr/bin/env python3
"""Trim the owl source and write Android launcher, widget preview, and web icons."""
from __future__ import annotations
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]  # deutsch-app
SRC_IN = Path(os.environ.get("OWL_SRC") or ROOT / "icon-options" / "icon_13_owl.png")
MASTER = ROOT / "android" / "icons" / "owl.png"
RES = ROOT / "android" / "app" / "res"
ASSETS = ROOT / "assets"
PREV = Path(os.environ.get("ICON_PREVIEWS") or ROOT / "screenshots" / "apk18")

# Soft cream that sits well behind the owl and its shadow.
CREAM = (255, 246, 234, 255)  # #FFF6EA
ALPHA_THR = 50
PAD_PX = 16  # after threshold crop, keep a little of the soft shadow

def trim(im: Image.Image) -> Image.Image:
    a = im.split()[-1]
    mask = a.point(lambda p: 255 if p >= ALPHA_THR else 0)
    bbox = mask.getbbox()
    if not bbox:
        raise SystemExit("no opaque content")
    l, t, r, b = bbox
    l = max(0, l - PAD_PX)
    t = max(0, t - PAD_PX)
    r = min(im.width, r + PAD_PX)
    b = min(im.height, b + PAD_PX)
    # square crop centered on the content box
    w, h = r - l, b - t
    side = max(w, h)
    cx, cy = l + w / 2, t + h / 2
    l2 = int(round(cx - side / 2))
    t2 = int(round(cy - side / 2))
    r2, b2 = l2 + side, t2 + side
    # pad if the square hangs off the source canvas
    out = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    src = im.crop((max(0, l2), max(0, t2), min(im.width, r2), min(im.height, b2)))
    out.paste(src, (max(0, -l2), max(0, -t2)))
    # drop leftover near-zero fringe and disconnected white speckles
    px = out.load()
    w, h = out.size
    for y in range(h):
        for x in range(w):
            r_, g_, b_, a_ = px[x, y]
            if a_ < 16:
                px[x, y] = (0, 0, 0, 0)
    # keep only the largest 4-connected component (owl + soft shadow)
    from collections import deque
    vis = [[False] * w for _ in range(h)]
    best = []
    for y in range(h):
        for x in range(w):
            if vis[y][x] or px[x, y][3] < 16:
                continue
            q = deque([(x, y)])
            vis[y][x] = True
            comp = [(x, y)]
            while q:
                cx, cy = q.popleft()
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < w and 0 <= ny < h and not vis[ny][nx] and px[nx, ny][3] >= 16:
                        vis[ny][nx] = True
                        q.append((nx, ny))
                        comp.append((nx, ny))
            if len(comp) > len(best):
                best = comp
    keep = set(best)
    for y in range(h):
        for x in range(w):
            if (x, y) not in keep:
                px[x, y] = (0, 0, 0, 0)
    return out

def fit_on_canvas(owl: Image.Image, size: int, fill: float, bg=None) -> Image.Image:
    """Center the owl at `fill` of the canvas (1.0 = edge to edge)."""
    canvas = Image.new("RGBA", (size, size), bg if bg is not None else (0, 0, 0, 0))
    inner = max(1, int(round(size * fill)))
    scaled = owl.resize((inner, inner), Image.Resampling.LANCZOS)
    off = (size - inner) // 2
    canvas.alpha_composite(scaled, (off, off))
    return canvas

def circle_mask(size: int) -> Image.Image:
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    d.ellipse((0, 0, size - 1, size - 1), fill=255)
    return m

def squircle_mask(size: int, radius_frac: float = 0.22) -> Image.Image:
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    r = int(round(size * radius_frac))
    d.rounded_rectangle((0, 0, size - 1, size - 1), radius=r, fill=255)
    return m

def apply_mask(im: Image.Image, mask: Image.Image) -> Image.Image:
    out = im.copy()
    a = out.split()[-1]
    out.putalpha(Image.composite(a, Image.new("L", im.size, 0), mask))
    return out

def save_png(im: Image.Image, path: Path, optimize=True):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG", optimize=optimize)

def main():
    src = Image.open(SRC_IN).convert("RGBA")
    owl = trim(src)
    MASTER.parent.mkdir(parents=True, exist_ok=True)
    save_png(owl, MASTER)
    print("master", MASTER, owl.size, "from", SRC_IN)

    # Adaptive foreground: 432px (xxxhdpi 108dp), owl inside the 66% safe zone.
    # drawable-nodpi avoids extra density scaling.
    fg = fit_on_canvas(owl, 432, 0.66, bg=None)
    save_png(fg, RES / "drawable-nodpi" / "ic_launcher_fg.png")

    # Monochrome silhouette for themed icons (Android 13+).
    sil = fg.split()[-1].point(lambda p: 255 if p >= 32 else 0)
    mono = Image.new("RGBA", fg.size, (0, 0, 0, 0))
    mono.putalpha(sil)
    save_png(mono, RES / "drawable-nodpi" / "ic_launcher_mono.png")

    # Legacy + round densities (composited on cream, tighter fill so 48px stays clear).
    dens = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    for folder, px in dens.items():
        legacy = fit_on_canvas(owl, px, 0.88, bg=CREAM)
        save_png(legacy, RES / folder / "ic_launcher.png")
        rnd = apply_mask(legacy, circle_mask(px))
        save_png(rnd, RES / folder / "ic_launcher_round.png")

    # Widget picker preview (bitmap — adaptive XML does not preview well).
    preview = fit_on_canvas(owl, 512, 0.88, bg=CREAM)
    save_png(apply_mask(preview, squircle_mask(512, 0.22)), RES / "drawable-nodpi" / "ic_launcher_preview.png")

    # Web icons
    ASSETS.mkdir(parents=True, exist_ok=True)
    fav = apply_mask(fit_on_canvas(owl, 48, 0.90, bg=CREAM), squircle_mask(48, 0.22))
    save_png(fav, ASSETS / "favicon.png")
    save_png(apply_mask(fit_on_canvas(owl, 32, 0.90, bg=CREAM), squircle_mask(32, 0.22)), ASSETS / "favicon-32.png")
    # apple-touch: full square, iOS masks it
    save_png(fit_on_canvas(owl, 180, 0.88, bg=CREAM), ASSETS / "apple-touch-icon.png")
    save_png(apply_mask(fit_on_canvas(owl, 192, 0.88, bg=CREAM), squircle_mask(192, 0.22)), ASSETS / "icon-192.png")
    save_png(apply_mask(fit_on_canvas(owl, 512, 0.88, bg=CREAM), squircle_mask(512, 0.22)), ASSETS / "icon-512.png")

    # Review previews: 48px and 192px on light and dark, adaptive (safe-zone) and legacy.
    PREV.mkdir(parents=True, exist_ok=True)
    light = (248, 248, 250, 255)
    dark = (28, 28, 32, 255)

    def tile(icon: Image.Image, bg, cell=96, pad=24) -> Image.Image:
        # place a 48px (or given) icon on a background cell
        board = Image.new("RGBA", (cell, cell), bg)
        x = (cell - icon.size[0]) // 2
        y = (cell - icon.size[1]) // 2
        board.alpha_composite(icon, (x, y))
        return board

    # 48px adaptive (what the launcher shows, squircle) and legacy
    ad48 = apply_mask(fit_on_canvas(owl, 48, 0.66, bg=CREAM), squircle_mask(48, 0.22))
    lg48 = apply_mask(fit_on_canvas(owl, 48, 0.88, bg=CREAM), squircle_mask(48, 0.22))
    ad192 = apply_mask(fit_on_canvas(owl, 192, 0.66, bg=CREAM), squircle_mask(192, 0.22))
    lg192 = apply_mask(fit_on_canvas(owl, 192, 0.88, bg=CREAM), squircle_mask(192, 0.22))

    def sheet(size_icon_pairs, bg, name):
        # 2x2 or row
        cols = len(size_icon_pairs)
        cell = 280
        board = Image.new("RGBA", (cell * cols, cell), bg)
        for i, (label, im) in enumerate(size_icon_pairs):
            # scale icon to sit in the cell
            margin = 44
            target = cell - 2 * margin
            show = im.resize((target, target), Image.Resampling.NEAREST) if im.size[0] <= 48 else im.resize((target, target), Image.Resampling.LANCZOS)
            # if original is 48, use NEAREST x4 then... actually show true 48 too in a corner?
            board.alpha_composite(show, (i * cell + margin, margin))
        save_png(board, PREV / name)
        return board

    # Combined review sheet: light and dark, 48px actual pixels (nearest-scaled for inspection) + 192
    def big_preview(bg, path, scale=8):
        # top row: 48px adaptive & legacy, pixel-enlarged; bottom: 192 adaptive & legacy
        pad = 40
        gap = 40
        col_w = 192 * 2 + pad  # room for enlarged 48*scale? scale 6 = 288
        # layout: 4 tiles
        tiles = [
            ("48 adaptive", ad48.resize((48 * scale, 48 * scale), Image.Resampling.NEAREST)),
            ("48 legacy", lg48.resize((48 * scale, 48 * scale), Image.Resampling.NEAREST)),
            ("192 adaptive", ad192),
            ("192 legacy", lg192),
        ]
        tile_s = 384
        board = Image.new("RGBA", (pad * 2 + tile_s * 2 + gap, pad * 2 + tile_s * 2 + gap + 36), bg)
        positions = [(0, 0), (1, 0), (0, 1), (1, 1)]
        for (label, im), (cx, cy) in zip(tiles, positions):
            x = pad + cx * (tile_s + gap)
            y = pad + cy * (tile_s + gap)
            # center icon in tile
            ix = x + (tile_s - im.size[0]) // 2
            iy = y + (tile_s - im.size[1]) // 2
            board.alpha_composite(im, (ix, iy))
        save_png(board, path)

    big_preview(light, PREV / "icon-preview-light.png")
    big_preview(dark, PREV / "icon-preview-dark.png")
    # also the exact 48px sprites for a true-size check
    save_png(tile(ad48, light, 80, 16), PREV / "icon-48-adaptive-light.png")
    save_png(tile(ad48, dark, 80, 16), PREV / "icon-48-adaptive-dark.png")
    save_png(tile(lg48, light, 80, 16), PREV / "icon-48-legacy-light.png")
    save_png(tile(lg48, dark, 80, 16), PREV / "icon-48-legacy-dark.png")
    print("previews written to", PREV)

if __name__ == "__main__":
    main()
