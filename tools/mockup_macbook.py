#!/usr/bin/env python3
"""
mockup_macbook.py — encaixa o topo de uma página dentro da tela de um
MacBook desenhado em código (sem depender de asset de terceiro).

Uso:
    python3 tools/mockup_macbook.py <pagina.png> <saida.jpg> [--glow "#E8742E"] [--altura 1800]

  <pagina.png>  export da página inteira (qualquer altura)
  --altura      quantos pixels do topo da página aparecem na tela
  --glow        cor do brilho de fundo (normalmente a cor do projeto)

Gera 2400x1500 (16:10) — mesmo formato dos cards da home.
"""
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

Image.MAX_IMAGE_PIXELS = None

W, H = 2400, 1500
BG = (8, 8, 11)

def hex2rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def vgrad(size, top, bottom):
    """Degradê vertical como imagem RGB."""
    w, h = size
    t = np.linspace(0, 1, h)[:, None]
    arr = (np.array(top)[None, None, :] * (1 - t[:, :, None]) +
           np.array(bottom)[None, None, :] * t[:, :, None])
    return Image.fromarray(np.repeat(arr.astype('uint8'), w, axis=1))

def rounded_mask(size, radius):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], radius, fill=255)
    return m

def build(page_path, out_path, glow_hex='#E8742E', page_h=1800):
    accent = hex2rgb(glow_hex)

    # ---------- fundo ----------
    canvas = Image.new('RGB', (W, H), BG)

    glow = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(glow)
    d.ellipse([W // 2 - 980, 120, W // 2 + 980, 1320],
              fill=tuple(int(BG[i] + (accent[i] - BG[i]) * 0.16) for i in range(3)))
    d.ellipse([W // 2 - 560, 300, W // 2 + 560, 1120],
              fill=tuple(int(BG[i] + (accent[i] - BG[i]) * 0.26) for i in range(3)))
    canvas = Image.blend(canvas, glow.filter(ImageFilter.GaussianBlur(260)), 0.9)

    # ---------- medidas ----------
    SCR_W, SCR_H = 1760, 1100          # tela 16:10
    BEZEL, CHIN = 20, 52
    LID_W, LID_H = SCR_W + BEZEL * 2, SCR_H + BEZEL + CHIN
    LID_X, LID_Y = (W - LID_W) // 2, 128
    BASE_W, BASE_H = 1972, 36
    BASE_X, BASE_Y = (W - BASE_W) // 2, LID_Y + LID_H

    # ---------- sombra de contato ----------
    sh = Image.new('L', (W, H), 0)
    ImageDraw.Draw(sh).ellipse(
        [BASE_X - 90, BASE_Y - 8, BASE_X + BASE_W + 90, BASE_Y + 190], fill=178)
    canvas = Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), canvas,
                             sh.filter(ImageFilter.GaussianBlur(70)))

    # ---------- tampa ----------
    lid = vgrad((LID_W, LID_H), (62, 63, 70), (32, 33, 38))
    ld = ImageDraw.Draw(lid)
    ld.rounded_rectangle([1, 1, LID_W - 2, LID_H - 2], 26, outline=(96, 98, 106), width=2)
    canvas.paste(lid, (LID_X, LID_Y), rounded_mask((LID_W, LID_H), 26))

    # ---------- conteúdo da tela ----------
    page = Image.open(page_path).convert('RGB')
    view = page.crop((0, 0, page.width, min(page_h, page.height)))
    scale = SCR_W / view.width
    view = view.resize((SCR_W, int(view.height * scale)), Image.LANCZOS)
    screen = Image.new('RGB', (SCR_W, SCR_H), (13, 13, 15))
    screen.paste(view, (0, 0))

    # brilho diagonal discreto sobre a tela
    gx = np.linspace(0, 1, SCR_W)[None, :]
    gy = np.linspace(0, 1, SCR_H)[:, None]
    glare = np.clip(1.0 - (gx * 1.15 + gy * 0.85), 0, 1) ** 2 * 26
    screen = Image.fromarray(
        np.clip(np.array(screen) + glare[:, :, None], 0, 255).astype('uint8'))

    canvas.paste(screen, (LID_X + BEZEL, LID_Y + BEZEL),
                 rounded_mask((SCR_W, SCR_H), 9))

    dd = ImageDraw.Draw(canvas)
    # câmera
    cx = LID_X + LID_W // 2
    dd.ellipse([cx - 5, LID_Y + 7, cx + 5, LID_Y + 17], fill=(24, 25, 29))
    dd.ellipse([cx - 2, LID_Y + 10, cx + 2, LID_Y + 14], fill=(46, 48, 56))
    # queixo
    ty = LID_Y + BEZEL + SCR_H + CHIN // 2
    dd.text((cx - 44, ty - 7), 'MacBook Air', fill=(104, 106, 114))

    # ---------- base ----------
    base = vgrad((BASE_W, BASE_H), (128, 130, 138), (54, 55, 62))
    canvas.paste(base, (BASE_X, BASE_Y), rounded_mask((BASE_W, BASE_H), 12))
    # rebaixo do dedo
    nw = 240
    dd.rounded_rectangle([cx - nw // 2, BASE_Y, cx + nw // 2, BASE_Y + 13], 7, fill=(44, 45, 51))
    # lábio frontal
    lip = vgrad((BASE_W - 120, 12), (70, 71, 79), (30, 31, 36))
    canvas.paste(lip, (BASE_X + 60, BASE_Y + BASE_H - 2),
                 rounded_mask((BASE_W - 120, 12), 6))

    canvas.save(out_path, quality=92, optimize=True, progressive=True)
    print('gerado:', out_path, canvas.size)


if __name__ == '__main__':
    args = sys.argv[1:]
    glow, ph = '#E8742E', 1800
    if '--glow' in args:
        glow = args[args.index('--glow') + 1]
    if '--altura' in args:
        ph = int(args[args.index('--altura') + 1])
    pos = [a for a in args if not a.startswith('--')]
    pos = [a for a in pos if a not in (glow, str(ph))]
    build(pos[0], pos[1], glow, ph)
