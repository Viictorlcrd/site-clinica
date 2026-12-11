# Vetoriza o símbolo (S petróleo + i lavanda) da imagem do logo: desmistura as duas cores por pixel, traça contornos
# com marching squares (interpolação subpixel), suaviza, simplifica (RDP) e converte em Bézier (Catmull-Rom).
import base64, json, math, re, sys, zlib

data = open(sys.argv[1], 'rb').read()
body = re.search(rb'6 0 obj(.*?)endobj', data, re.S).group(1)
s = body.split(b'stream', 1)[1].lstrip(b'\r\n').rsplit(b'endstream', 1)[0].strip()
if s.endswith(b'~>'): s = s[:-2]
raw = zlib.decompress(base64.a85decode(s))
W, H = 572, 578
def px(x, y):
    i = (y * W + x) * 3
    return raw[i], raw[i + 1], raw[i + 2]

X0, X1, Y0, Y1 = 192, 368, 70, 268  # recorte com folga em volta do símbolo (bbox 203-355 × 81-256)
w, h = X1 - X0, Y1 - Y0

# cores de referência: fundo local, petróleo e lavanda (médias dos pixels "puros")
def media(pred):
    acc = [0, 0, 0]; n = 0
    for y in range(Y0, Y1):
        for x in range(X0, X1):
            p = px(x, y)
            if pred(p): acc = [a + b for a, b in zip(acc, p)]; n += 1
    return [a / n for a in acc], n
B, _ = media(lambda p: sum(p) > 735)
T, nT = media(lambda p: p[0] < 20 and 60 < p[1] < 100 and p[2] > 75)
L, nL = media(lambda p: 160 < p[0] < 195 and 130 < p[1] < 160 and p[2] > 205)
print('fundo', [round(v) for v in B], 'petroleo', [round(v) for v in T], nT, 'lavanda', [round(v) for v in L], nL)

# desmistura por mínimos quadrados: p - B = a (T - B) + b (L - B)
u = [t - b for t, b in zip(T, B)]; v = [l - b for l, b in zip(L, B)]
uu = sum(a * a for a in u); vv = sum(a * a for a in v); uv = sum(a * b for a, b in zip(u, v))
det = uu * vv - uv * uv
A = [[0.0] * w for _ in range(h)]; Bm = [[0.0] * w for _ in range(h)]
for y in range(h):
    for x in range(w):
        d = [c - b for c, b in zip(px(X0 + x, Y0 + y), B)]
        du = sum(a * b for a, b in zip(d, u)); dv = sum(a * b for a, b in zip(d, v))
        a = (du * vv - dv * uv) / det; b = (dv * uu - du * uv) / det
        A[y][x] = max(0.0, min(1.0, a)); Bm[y][x] = max(0.0, min(1.0, b))

def blur(f):  # gaussiano 3×3 leve, tira o serrilhado do realce da imagem
    k = [[1, 2, 1], [2, 4, 2], [1, 2, 1]]
    g = [[0.0] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            s = n = 0
            for j in range(-1, 2):
                for i in range(-1, 2):
                    yy, xx = y + j, x + i
                    if 0 <= yy < h and 0 <= xx < w:
                        s += f[yy][xx] * k[j + 1][i + 1]; n += k[j + 1][i + 1]
            g[y][x] = s / n
    return g

def contornos(f, t=0.5):
    for x in range(w): f[0][x] = f[h - 1][x] = 0
    for y in range(h): f[y][0] = f[y][w - 1] = 0
    pts = {}
    def ponto(e):
        if e in pts: return pts[e]
        k, x, y = e
        if k == 'h': a, b = f[y][x], f[y][x + 1]; q = (t - a) / (b - a); p = (x + q, y)
        else: a, b = f[y][x], f[y + 1][x]; q = (t - a) / (b - a); p = (x, y + q)
        pts[e] = p; return p
    adj = {}
    def liga(e1, e2):
        adj.setdefault(e1, []).append(e2); adj.setdefault(e2, []).append(e1)
    for y in range(h - 1):
        for x in range(w - 1):
            tl, tr, br, bl = f[y][x] >= t, f[y][x + 1] >= t, f[y + 1][x + 1] >= t, f[y + 1][x] >= t
            top, right, bottom, left = ('h', x, y), ('v', x + 1, y), ('h', x, y + 1), ('v', x, y)
            cr = [e for e, c in ((top, tl != tr), (right, tr != br), (bottom, br != bl), (left, bl != tl)) if c]
            if len(cr) == 2: liga(*cr)
            elif len(cr) == 4:
                centro = (f[y][x] + f[y][x + 1] + f[y + 1][x + 1] + f[y + 1][x]) / 4 >= t
                if centro == tl: liga(top, right); liga(bottom, left)
                else: liga(left, top); liga(right, bottom)
    loops, visto = [], set()
    for e0 in adj:
        if e0 in visto: continue
        loop = [e0]; visto.add(e0); prev, cur = None, e0
        while True:
            nx = [n for n in adj[cur] if n != prev]
            if not nx: break
            n = nx[0]
            if n == e0: break
            if n in visto: break
            loop.append(n); visto.add(n); prev, cur = cur, n
        loops.append([ponto(e) for e in loop])
    return loops

def area(l): return sum(l[i][0] * l[(i + 1) % len(l)][1] - l[(i + 1) % len(l)][0] * l[i][1] for i in range(len(l))) / 2

def suaviza(l, it=2):
    for _ in range(it):
        n = len(l); l = [((l[i - 1][0] + 2 * l[i][0] + l[(i + 1) % n][0]) / 4, (l[i - 1][1] + 2 * l[i][1] + l[(i + 1) % n][1]) / 4) for i in range(n)]
    return l

def rdp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1; dn = math.hypot(dx, dy) or 1e-9
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / dn
        if d > dmax: dmax, idx = d, i
    if dmax > eps: return rdp(pts[:idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]

def fecha_rdp(l, eps):
    # divide o laço no ponto mais distante do primeiro para simplificar como duas polilinhas
    far = max(range(len(l)), key=lambda i: (l[i][0] - l[0][0]) ** 2 + (l[i][1] - l[0][1]) ** 2)
    a = rdp(l[:far + 1], eps); b = rdp(l[far:] + [l[0]], eps)
    return a[:-1] + b[:-1]

# coordenadas finais: viewBox 0 0 64 64, símbolo centrado com 2 de folga
bx0, bx1, by0, by1 = 203 - X0, 356 - X0, 81 - Y0, 257 - Y0
esc = 60 / max(bx1 - bx0, by1 - by0)
ox = (64 - (bx1 - bx0) * esc) / 2 - bx0 * esc; oy = (64 - (by1 - by0) * esc) / 2 - by0 * esc
def P(p): return (p[0] * esc + ox, p[1] * esc + oy)
fmt = lambda v: f'{v:.2f}'.rstrip('0').rstrip('.')

def caminho(l):
    l = [P(p) for p in l]; n = len(l)
    d = f'M{fmt(l[0][0])} {fmt(l[0][1])}'
    for i in range(n):
        p0, p1, p2, p3 = l[i - 1], l[i], l[(i + 1) % n], l[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f'C{fmt(c1[0])} {fmt(c1[1])} {fmt(c2[0])} {fmt(c2[1])} {fmt(p2[0])} {fmt(p2[1])}'
    return d + 'Z'

saida = {'cores': {'petroleo': '#%02x%02x%02x' % tuple(round(c) for c in T), 'lavanda': '#%02x%02x%02x' % tuple(round(c) for c in L)}}
for nome, campo in (('s', A), ('i', Bm)):
    loops = [l for l in contornos(blur(campo)) if abs(area(l)) > 25]
    loops.sort(key=lambda l: -abs(area(l)))
    print(nome, [(round(abs(area(l))), len(l)) for l in loops])
    saida[nome] = []
    for l in loops:
        if area(l) < 0: l = l[::-1]
        sl = fecha_rdp(suaviza(l), 0.3)
        cy = sum(p[1] for p in l) / len(l)
        saida[nome].append({'d': caminho(sl), 'area': abs(area(l)), 'cy': cy, 'pontos': len(sl)})
json.dump(saida, open(sys.argv[2], 'w'), indent=1)
print({k: [(x['pontos'], round(x['cy'])) for x in v] for k, v in saida.items() if k != 'cores'}, saida['cores'])
