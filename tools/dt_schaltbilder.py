"""Eigene Schaltbilder für das Lernset Digitaltechnik.

Alle Grafiken sind hier neu gezeichnet (keine Ausschnitte aus Skript oder Übungen).
Aufruf aus dem Projektordner:  python tools/dt_schaltbilder.py [name ...]
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from schaltbild import SVG
from ct_schaltbilder import gate, wire, mux

OUT = os.path.join(os.path.dirname(__file__), '..', 'schaltbilder')
FIGS = {}


def fig(name, w, h):
    def deco(fn):
        FIGS['dt-' + name] = (w, h, fn)
        return fn
    return deco


def mos(s, x, y, p=False, label=None):
    """MOSFET senkrecht, Kanal bei x, Mitte y.
    Gibt (oben, unten, gate) als Anschlusspunkte zurück."""
    s.line((x, y - 22), (x, y + 22), sw=2.6)
    s.line((x, y - 15), (x + 22, y - 15), (x + 22, y - 40), sw=1.4)
    s.line((x, y + 15), (x + 22, y + 15), (x + 22, y + 40), sw=1.4)
    s.line((x - 9, y - 18), (x - 9, y + 18), sw=2.0)
    if p:
        s.circle(x - 14, y, 5, sw=1.4)
        s.line((x - 19, y), (x - 38, y), sw=1.4)
    else:
        s.line((x - 9, y), (x - 38, y), sw=1.4)
    if label:
        s.text(x + 34, y, label, size=14, anchor='start')
    return (x + 22, y - 40), (x + 22, y + 40), (x - 38, y)


def vdd(s, x1, x2, y, xl=None):
    s.line((x1, y), (x2, y), sw=2.2)
    s.text(xl if xl is not None else (x1 + x2) / 2, y - 16, 'V_{DD}', size=16)


@fig('cmos-inverter', 380, 330)
def _(s):
    vdd(s, 180, 260, 50, 220)
    pt, pb, pg = mos(s, 200, 90, p=True, label='pMOS')
    nt, nb, ng = mos(s, 200, 230, label='nMOS')
    wire(s, pb, nt)
    s.dot(222, 160); wire(s, (222, 160), (330, 160)); s.text(346, 160, 'Z', size=17)
    s.ground(222, 270)
    wire(s, pg, (140, 90), (140, 230), ng)
    s.dot(140, 160); wire(s, (60, 160), (140, 160)); s.text(46, 160, 'A', size=17)
    s.tex(270, 315, r'$Z=\overline{A}$', size=17)


@fig('cmos-nand', 440, 400)
def _(s):
    vdd(s, 150, 330, 50, 240)
    a_t, a_b, a_g = mos(s, 148, 90, p=True)
    b_t, b_b, b_g = mos(s, 288, 90, p=True)
    s.text(a_g[0] - 10, a_g[1], 'A', size=16, anchor='end')
    s.text(b_g[0] - 10, b_g[1], 'B', size=16, anchor='end')
    wire(s, a_b, (170, 160), (310, 160), b_b)
    s.dot(240, 160); s.dot(310, 160)
    wire(s, (310, 160), (400, 160)); s.text(414, 160, 'Z', size=17)
    na_t, na_b, na_g = mos(s, 218, 220)
    nb_t, nb_b, nb_g = mos(s, 218, 300)
    wire(s, (240, 160), na_t)
    s.text(na_g[0] - 10, na_g[1], 'A', size=16, anchor='end')
    s.text(nb_g[0] - 10, nb_g[1], 'B', size=16, anchor='end')
    s.ground(240, 340)
    s.text(330, 95, 'pMOS parallel', size=13, anchor='start')
    s.text(70, 260, 'nMOS: Reihe', size=13)
    s.tex(340, 300, r'$Z=\overline{A\cdot B}$', size=17)


@fig('cmos-nor', 440, 420)
def _(s):
    vdd(s, 200, 280, 40, 240)
    pa_t, pa_b, pa_g = mos(s, 218, 80, p=True)
    pb_t, pb_b, pb_g = mos(s, 218, 160, p=True)
    s.text(pa_g[0] - 10, pa_g[1], 'A', size=16, anchor='end')
    s.text(pb_g[0] - 10, pb_g[1], 'B', size=16, anchor='end')
    wire(s, pb_b, (240, 260))
    s.dot(240, 230); wire(s, (240, 230), (400, 230)); s.text(414, 230, 'Z', size=17)
    wire(s, (170, 260), (310, 260)); s.dot(240, 260)
    a_t, a_b, a_g = mos(s, 148, 300)
    b_t, b_b, b_g = mos(s, 288, 300)
    s.text(a_g[0] - 10, a_g[1], 'A', size=16, anchor='end')
    s.text(b_g[0] - 10, b_g[1], 'B', size=16, anchor='end')
    wire(s, (170, 340), (310, 340)); s.dot(240, 340)
    s.ground(240, 340)
    s.text(70, 120, 'pMOS: Reihe', size=13)
    s.text(395, 300, 'nMOS parallel', size=13)
    s.tex(340, 120, r'$Z=\overline{A+B}$', size=17)


@fig('volladdierer', 680, 280)
def _(s):
    x1_in, x1_out = gate(s, 'xor', 200, 70)
    a1_in, a1_out = gate(s, 'and', 200, 150)
    x2_in, x2_out = gate(s, 'xor', 410, 78.3)
    a2_in, a2_out = gate(s, 'and', 410, 180)
    o_in, o_out = gate(s, 'or', 530, 200)
    s.text(30, 40, 'a', size=17); s.text(30, 105, 'b', size=17)
    wire(s, (46, 40), (130, 40), (130, x1_in[0][1]), x1_in[0]); s.dot(95, 40)
    wire(s, (95, 40), (95, a1_in[0][1]), a1_in[0])
    wire(s, (46, 105), (165, 105), (165, x1_in[1][1]), x1_in[1]); s.dot(165, 105)
    wire(s, (165, 105), (165, a1_in[1][1]), a1_in[1])
    wire(s, x1_out, (x2_in[0][0], x1_out[1])); s.dot(310, 70)
    s.text(285, 56, 'p', size=16)
    wire(s, (310, 70), (310, a2_in[0][1]), a2_in[0])
    s.text(360, 12, 'c_i', size=17)
    wire(s, (360, 26), (360, a2_in[1][1]), a2_in[1]); s.dot(360, x2_in[1][1])
    wire(s, (360, x2_in[1][1]), x2_in[1])
    wire(s, x2_out, (630, x2_out[1])); s.text(646, x2_out[1], 's', size=17)
    wire(s, a2_out, (490, a2_out[1]), (490, o_in[0][1]), o_in[0])
    wire(s, a1_out, (270, a1_out[1]), (270, 245), (505, 245), (505, o_in[1][1]), o_in[1])
    s.text(285, 135, 'g', size=16)
    wire(s, o_out, (630, 200)); s.text(652, 200, 'c_{i+1}', size=17)
    s.text(150, 268, 'Halbaddierer (p, g)', size=13)
    s.text(470, 268, 'Black Box', size=13)


@fig('mux-baum', 520, 330)
def _(s):
    i1, o1 = mux(s, 140, 30, 130, w=40)
    i2, o2 = mux(s, 140, 160, 260, w=40)
    i3, o3 = mux(s, 330, 95, 195, w=40)
    for (ix, iy), lab in zip(i1 + i2, ('x_0', 'x_1', 'x_2', 'x_3')):
        wire(s, (70, iy), (ix, iy)); s.text(54, iy, lab, size=16)
    wire(s, o1, (270, o1[1]), (270, i3[0][1]), i3[0])
    wire(s, o2, (270, o2[1]), (270, i3[1][1]), i3[1])
    for x, ybot in ((140, 130), (140, 260)):
        wire(s, (x + 20, ybot - 7), (x + 20, ybot + 14)); s.text(x + 20, ybot + 26, 'a_0', size=15)
    wire(s, (350, 188), (350, 222)); s.text(350, 236, 'a_1', size=15)
    wire(s, o3, (450, o3[1])); s.text(464, o3[1], 'z', size=17)
    s.tex(260, 312, r'$z=a_1(\bar a_0x_2+a_0x_3)+\bar a_1(\bar a_0x_0+a_0x_1)$', size=15)


@fig('karnaugh', 420, 330)
def _(s):
    x0, y0, d = 130, 80, 60
    cols = ['00', '01', '11', '10']
    for j, c in enumerate(cols):
        s.text(x0 + j * d + d / 2, y0 - 16, c, size=16)
        s.text(x0 - 22, y0 + j * d + d / 2, c, size=16)
    s.text(x0 + 2 * d, y0 - 48, 'ab', size=17)
    s.text(x0 - 60, y0 + 2 * d, 'cd', size=17)
    s.line((x0 - 40, y0 - 40), (x0, y0), sw=1.1)
    # Feldnummer = 8a + 4b + 2c + d
    for j, ab in enumerate(cols):
        for i, cd in enumerate(cols):
            n = int(ab + cd, 2)
            s.rect(x0 + j * d, y0 + i * d, d, d, sw=1.1)
            s.text(x0 + j * d + d / 2, y0 + i * d + d / 2, f'm_{{{n}}}', size=16)
    s.text(x0 + 2 * d, y0 + 4 * d + 26, 'Gray Code: Nachbarfelder unterscheiden sich um 1 Bit', size=13)


@fig('dram-zelle', 420, 330)
def _(s):
    # Wortleitung
    s.line((40, 60), (380, 60), sw=2.0); s.text(394, 60, 'WL', size=15, anchor='start')
    # Bitleitung
    s.line((80, 30), (80, 300), sw=2.0); s.text(80, 18, 'BL', size=15)
    t, b, g = mos(s, 228, 150)
    s.line((228 - 38, 150), (180, 150), (180, 60), sw=1.4); s.dot(180, 60)
    wire(s, t, (250, 90), (80, 90)); s.dot(80, 90)
    s.capacitor(250, 190, 250, 260, 'C_S', lside=1)
    wire(s, b, (250, 190))
    s.ground(250, 260)
    s.dot(80, 210)
    wire(s, (80, 210), (130, 210))
    s.capacitor(130, 210, 130, 280, 'C_{BL}', lside=1)
    s.ground(130, 280)
    s.text(300, 120, 'Zugriffstransistor', size=13, anchor='start')


# ---------------- Standardgatter (Schaltzeichen nach DIN/IEC, Kästchen) ----------------
GATES = {
    # name: (Symbol im Kästchen, negierter Ausgang, Anzahl Eingänge, Ausgangsspalte, Gleichung)
    'and':  ('&', False, 2, '0001', r'$y=a\cdot b$'),
    'or':   (r'$\geq 1$', False, 2, '0111', r'$y=a+b$'),
    'not':  (r'$1$', True, 1, '10', r'$y=\overline{a}$'),
    'nand': ('&', True, 2, '1110', r'$y=\overline{a\cdot b}$'),
    'nor':  (r'$\geq 1$', True, 2, '1000', r'$y=\overline{a+b}$'),
    'xor':  (r'$=1$', False, 2, '0110', r'$y=a\oplus b=a\overline{b}+\overline{a}b$'),
    'xnor': (r'$=1$', True, 2, '1001', r'$y=\overline{a\oplus b}=ab+\overline{a}\,\overline{b}$'),
}


def gate_box(s, sym, neg, n):
    x0, x1, y0, y1 = 70, 150, 40, 160
    s.rect(x0, y0, x1 - x0, y1 - y0)
    s.tex((x0 + x1) / 2, 72, sym, size=22)
    ys = [100] if n == 1 else [75, 125]
    for yy, lab in zip(ys, 'ab'):
        wire(s, (25, yy), (x0, yy)); s.text(14, yy, lab, size=18)
    ox = x1
    if neg:
        s.circle(x1 + 6, 100, 6, sw=1.5); ox = x1 + 12
    wire(s, (ox, 100), (215, 100)); s.text(228, 100, 'y', size=18)


def gate_fig(key):
    sym, neg, n, col, eq = GATES[key]

    def draw(s):
        gate_box(s, sym, neg, n)
        cols = ['a', 'y'] if n == 1 else ['a', 'b', 'y']
        rows = [[format(i, f'0{n}b')[k] for k in range(n)] + [col[i]] for i in range(2 ** n)]
        x0 = 300
        for j, c in enumerate(cols):
            s.text(x0 + j * 40, 40, c, size=17)
        s.line((x0 - 20, 56), (x0 + (len(cols) - 0.5) * 40, 56), sw=1.0)
        s.line((x0 + (n - 0.5) * 40, 28), (x0 + (n - 0.5) * 40, 56 + 28 * len(rows)), sw=1.0)
        for i, r in enumerate(rows):
            for j, v in enumerate(r):
                s.text(x0 + j * 40, 76 + i * 28, v, size=17)
        s.tex(220 if len(eq) > 30 else 140, 200, eq, size=20)
    fig('gatter-' + key, 440, 230)(draw)


for _k in GATES:
    gate_fig(_k)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    only = sys.argv[1:]
    for name, (w, h, fn) in FIGS.items():
        if only and name not in only:
            continue
        s = SVG(w, h); fn(s); s.save(os.path.join(OUT, name + '.svg'))
    print(len(FIGS), 'Digitaltechnik-Schaltbilder geschrieben')
