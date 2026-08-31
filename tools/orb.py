#!/usr/bin/env python3
"""
orb.py — gera a bolha de sabão do início do site.

Bolha de sabão não é esfera sólida: é uma película de alguns nanômetros
com ar dos dois lados. Quase tudo que a gente vê dela é borda e reflexo;
o miolo é transparente. Este script leva isso a sério — o alfa do centro
é baixíssimo de propósito, e o que dá presença é o anel da borda.

A cor vem de interferência de película fina, o mesmo fenômeno da bolha
real: a espessura varia pela superfície e cada espessura reforça um
comprimento de onda diferente.

    python3 tools/orb.py assets/home/orb.webp --tamanho 1400 --semente 11

Sai em WebP com alfa. Serve aos dois temas sem duplicar arquivo, e pesa
~170 KB contra 1,3 MB do mesmo desenho em PNG — diferença que importa
porque esta é a primeira imagem que a home carrega.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

# Bolha de sabão real é quase incolor: a iridescência aparece como
# lavagem pastel sobre branco, não como faixas saturadas. A amplitude
# baixa da paleta abaixo é o que segura isso.
SATURACAO = 0.90      # pastel visível. Acima de ~1.4 começa a virar neon

# Faixa de matiz permitida, em voltas (0 = vermelho, .5 = ciano, .75 = azul).
# Ciano → azul → violeta → magenta. Fora dela mora o amarelo-oliva que
# suja o miolo.
HUE_MIN, HUE_MAX = 0.42, 0.86


def rgb_para_hsv(rgb):
    mx = rgb.max(-1); mn = rgb.min(-1); d = mx - mn
    h = np.zeros_like(mx); m = d > 1e-8
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    i = m & (mx == r); h[i] = ((g - b)[i] / d[i]) % 6
    i = m & (mx == g); h[i] = ((b - r)[i] / d[i]) + 2
    i = m & (mx == b); h[i] = ((r - g)[i] / d[i]) + 4
    return h / 6.0, np.where(mx > 0, d / np.maximum(mx, 1e-8), 0), mx


def hsv_para_rgb(h, s, v):
    i = np.floor(h * 6.0); f = h * 6.0 - i
    p = v * (1 - s); q = v * (1 - f * s); t = v * (1 - (1 - f) * s)
    i = (i % 6).astype(int)
    return np.stack([np.choose(i, [v, q, p, p, t, v]),
                     np.choose(i, [t, v, v, q, p, p]),
                     np.choose(i, [p, p, t, v, v, q])], -1)


def fbm(n, escala, rng, oitavas=5):
    """Ruído fractal: sorteia grosso, interpola e soma oitavas."""
    acc = np.zeros((n, n)); amp = 1.0; total = 0.0
    for k in range(oitavas):
        lado = max(2, int(escala * (2 ** k)))
        bruto = rng.random((lado, lado))
        img = Image.fromarray((bruto * 255).astype('uint8')).resize((n, n), Image.BICUBIC)
        acc += amp * (np.asarray(img) / 255.0)
        total += amp; amp *= 0.5
    return acc / total


def deformar(campo, wx, wy, forca):
    """Domain warping: amostra o campo em coordenadas deslocadas por outro
       ruído. É o que transforma manchas redondas nas faixas marmorizadas
       que a película de sabão faz de verdade."""
    n = campo.shape[0]
    yy, xx = np.mgrid[0:n, 0:n]
    ax = np.clip(xx + ((wx * 2 - 1) * forca).astype(int), 0, n - 1)
    ay = np.clip(yy + ((wy * 2 - 1) * forca).astype(int), 0, n - 1)
    return campo[ay, ax]


def gerar(caminho, n=1400, semente=11):
    rng = np.random.default_rng(semente)

    y, x = np.mgrid[0:n, 0:n]
    c = (n - 1) / 2.0
    R = n * 0.40
    nx = (x - c) / R
    ny = (y - c) / R

    theta = np.arctan2(ny, nx)

    # Bolha de sabão não é esfera perfeita: a tensão superficial briga com
    # o ar de dentro e ela fica levemente ovalada e amassada. Três senoides
    # de frequências diferentes dão esse contorno sem virar estrela.
    deform = (1.0
              + 0.045 * np.sin(1.0 * theta + 0.4)
              + 0.038 * np.sin(2.0 * theta + 0.9)
              + 0.016 * np.sin(3.0 * theta + 2.3)
              + 0.008 * np.sin(5.0 * theta - 1.1))

    r = np.sqrt(nx ** 2 + ny ** 2) / deform
    r2 = r ** 2
    dentro = r2 <= 1.0
    nz = np.sqrt(np.clip(1.0 - r2, 0, 1))

    # Fresnel: em ângulo rasante a película reflete quase tudo. É por isso
    # que a borda da bolha é nítida e o meio é vidro.
    fresnel = np.clip((1.0 - nz) ** 2.0, 0, 1)

    # ---- espessura da película ----
    base = fbm(n, 2, rng, 3)
    wx, wy = fbm(n, 3, rng, 2), fbm(n, 3, rng, 2)
    marmore = deformar(base, wx, wy, n * 0.045)
    espessura = 0.55 + 0.70 * marmore

    # O clamp alto do nz mantém a variação de cor espalhada pela bolha
    # inteira. Baixo demais e ela se acumula na borda, criando o anel
    # psicodélico que eu tinha antes.
    fase = espessura / np.clip(nz, 0.55, 1.0)
    fase = np.asarray(Image.fromarray((np.clip(fase / 5, 0, 1) * 255).astype('uint8'))
                      .filter(ImageFilter.GaussianBlur(n / 260))) / 255.0 * 5

    t = fase * 0.78 + 0.18      # ~2 voltas: rosa, verde e azul na mesma bolha
    # Base clara e amplitude pequena: a cor oscila em torno do branco.
    cor = np.clip(np.array([0.80, 0.80, 0.82]) + SATURACAO * np.array([0.30, 0.28, 0.26]) *
                  np.cos(2 * np.pi * (t[..., None] + np.array([0.0, 0.33, 0.67]))), 0, 1)

    # ---- reflexos ----
    def especular(lx, ly, forca, dureza):
        d = np.sqrt((nx - lx) ** 2 + (ny - ly) ** 2)
        return forca * np.exp(-(d ** 2) * dureza)

    # Bolha real reflete o ambiente inteiro, não uma lâmpada só: são
    # várias manchas claras e borradas, não um ponto duro.
    brilho = (especular(-0.34, -0.42, 0.55, 9.0)
              + especular(-0.46, -0.30, 0.30, 16.0)
              + especular(0.38, 0.46, 0.26, 12.0)
              + especular(0.10, -0.62, 0.22, 26.0))
    # O reflexo é luz branca do ambiente, não a cor da película: por isso
    # ele puxa a cor para o branco em vez de somar por cima (somar deixava
    # um véu amarelado no miolo, onde a película é esverdeada).
    k = np.clip(brilho * 1.15, 0, 1)[..., None]
    cor = np.clip(cor * (1 - k) + k, 0, 1)

    # ---- faixa fria ----
    # A película, solta, passa por amarelo e verde-oliva, e é isso que
    # deixava o miolo com cara de encardido. Aqui o matiz é dobrado para
    # a faixa ciano→azul→violeta→magenta: mesma iridescência, leitura
    # limpa. A onda triangular evita a costura que o wrap de matiz cria
    # quando ele dá a volta em 1.0.
    h, sat, val = rgb_para_hsv(cor)
    h = HUE_MIN + (HUE_MAX - HUE_MIN) * (1.0 - np.abs(2.0 * h - 1.0))
    # A cor só ganha corpo perto da borda. No miolo a película fica quase
    # branca — é o que dá a leitura limpa, de vidro, em vez da nuvem
    # cinza-esverdeada que aparecia antes no centro.
    sat = sat * 1.00 * (0.48 + 0.52 * fresnel)
    val = np.clip(val * 1.06 + 0.16, 0, 1)
    cor = hsv_para_rgb(h, sat, val)
    # branco levemente azulado: é o que separa "limpo" de "cinza"
    cor = np.clip(cor * np.array([0.965, 0.990, 1.045]), 0, 1)

    # ---- borda ----
    # Fina de propósito. O anel grosso e saturado da versão anterior era
    # o que dava aparência de desenho em vez de bolha.
    anel = np.exp(-(((r - 0.975) / 0.016) ** 2))

    # ---- alfa ----
    # O miolo é quase invisível de propósito: é isso que faz parecer bolha
    # em vez de esfera de vidro. Quem dá presença é a borda.
    variacao = np.clip((marmore - marmore.mean()) * 2.2 + 0.5, 0, 1)
    alfa = (0.14
            + 0.30 * variacao * (0.45 + 0.55 * fresnel)
            + 0.50 * fresnel ** 3.0
            + 0.34 * anel
            + brilho * 1.00)
    alfa = np.clip(alfa, 0, 1)

    recorte = np.clip((1.0 - r) * (R / 2.0), 0, 1)
    alfa = np.where(dentro, alfa * recorte, 0.0)

    rgba = np.zeros((n, n, 4), dtype='uint8')
    rgba[..., :3] = (cor * 255).astype('uint8')
    rgba[..., 3] = (alfa * 255).astype('uint8')
    bolha = Image.fromarray(rgba, 'RGBA').filter(ImageFilter.GaussianBlur(n / 900))

    # halo: a luz que a bolha espalha no ambiente
    a = bolha.split()[3]
    halo = Image.merge('RGBA', (*bolha.convert('RGB').filter(ImageFilter.GaussianBlur(n / 28)).split(),
                                a.filter(ImageFilter.GaussianBlur(n / 24)).point(lambda v: int(v * 0.30))))

    final = Image.alpha_composite(halo, bolha)

    # corta a margem 100% transparente: ela não pinta nada e só pesa
    caixa = final.split()[3].getbbox()
    if caixa:
        final = final.crop(caixa)

    if caminho.lower().endswith('.webp'):
        final.save(caminho, 'WEBP', quality=90, method=6)
    else:
        final.save(caminho, optimize=True)
    print('gerado:', caminho, final.size)


if __name__ == '__main__':
    a = sys.argv[1:]
    dest = a[0] if a and not a[0].startswith('--') else 'orb.webp'
    n = int(a[a.index('--tamanho') + 1]) if '--tamanho' in a else 1400
    sem = int(a[a.index('--semente') + 1]) if '--semente' in a else 11
    gerar(dest, n, sem)
