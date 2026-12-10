/* Lernset Digitaltechnik (Skript „Digitaltechnik“ Text + Folien, Zentralübung ZÜ 1–7, Tutorübung TÜ 1–5,
 * Extrablätter 1–4, Aufgabenskript). Gewichtung: Stoff, der in ZÜ/TÜ/Aufgabenskript abgefragt wird.
 * Alle **Beispiel:**-Rechnungen sind selbst gewählt (keine Musterlösungen der Übungsaufgaben).
 * Format wie in decks.js. Negation als $\\bar a$ bzw. $\\overline{a+b}$.
 */
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: 'digitaltechnik',
  name: 'Digitaltechnik',
  color: 'sage',
  description: 'Skript, Zentral- und Tutorübung Digitaltechnik: Boolesche Algebra, Normalformen, MOSFET, CMOS, Logikminimierung, Schaltnetze, Schaltwerke/FSM, Speicher.',
  cards: [
    { chapter: '1 Einführung' },
    {
      term: 'Digitales Signal',
      ask: 'Definition',
      def: '- wert- und zeitdiskret: nur endlich viele Werte (binär: 0/1), nur zu Taktzeitpunkten gültig\n- jeder Logikwert entspricht einem **Spannungsbereich**, nicht einer exakten Spannung\n- dadurch robust gegen Rauschen, Logikpegel werden in jedem Gatter **regeneriert**',
    },
    {
      term: 'Analog-Digital-Wandlung',
      ask: 'Schritte',
      def: '- **Abtastung** (zeitdiskret): Abtastrate $f_s \\ge 2 f_{max}$ (Nyquist)\n- **Quantisierung** (wertdiskret): $n$ Bit → $2^n$ Stufen\n- Stufenbreite $\\Delta = V_{ref}/2^n$\n- Quantisierungsfehler $\\pm\\Delta/2$',
      calc: '- Stufenbreite $\\Delta = V_{ref}/2^n$\n- maximaler Fehler $\\Delta/2$\n- Mindestabtastrate $f_s = 2 f_{max}$\n\n**Beispiel:** $V_{ref} = 3{,}3\\,\\text{V}$, $n = 10$: $\\Delta = 3{,}3\\,\\text{V}/1024 \\approx 3{,}2\\,\\text{mV}$, Fehler $\\le 1{,}6\\,\\text{mV}$. Signal bis $20\\,\\text{kHz}$ → $f_s \\ge 40\\,\\text{kHz}$',
    },
    {
      term: 'Moore’sches Gesetz',
      def: '- Anzahl der Transistoren pro Chip verdoppelt sich etwa alle **18–24 Monate**\n- **Produktivitätslücke:** Entwurfsproduktivität wächst nur ca. 20 %/Jahr, Komplexität ca. 55 %/Jahr',
    },
    {
      term: 'Realisierungsformen digitaler Schaltungen',
      def: '- **ASIC:** anwendungsspezifisch, nicht programmierbar, am effizientesten\n- **FPGA:** konfigurierbare Logikblöcke (CLBs) + programmierbare Verdrahtung\n- **Prozessor:** universell, per Software programmiert, am flexibelsten',
    },
    {
      term: 'RISC-Befehlsphasen',
      def: 'IF (Instruction Fetch) → ID (Decode) → OF (Operand Fetch) → EX (Execute) → WB (Write Back)',
    },

    { chapter: '2.1 Boolesche Algebra' },
    {
      term: 'Dualitätsprinzip',
      def: '- aus jedem Gesetz entsteht ein gültiges duales Gesetz durch Vertauschen von $\\cdot \\leftrightarrow +$ und $0 \\leftrightarrow 1$\n- Variablen bleiben unverändert',
      ex: 'a + 0 = a   ↔   a · 1 = a',
    },
    {
      term: 'Idempotenz',
      ask: 'Gesetz',
      def: '$a + a = a$ und $a \\cdot a = a$',
    },
    {
      term: 'Konstanz (neutrale/dominante Elemente)',
      ask: 'Gesetz',
      def: '- $a + 0 = a$, $a \\cdot 1 = a$\n- $a + 1 = 1$, $a \\cdot 0 = 0$',
    },
    {
      term: 'Komplementärgesetz',
      def: '$a + \\bar a = 1$ und $a \\cdot \\bar a = 0$; außerdem $\\bar{\\bar a} = a$',
    },
    {
      term: 'Kommutativ- und Assoziativgesetz',
      def: '- $a + b = b + a$, $ab = ba$\n- $(a + b) + c = a + (b + c)$, $(ab)c = a(bc)$',
    },
    {
      term: 'Distributivgesetz',
      def: '- $a(b + c) = ab + ac$\n- $a + bc = (a + b)(a + c)$ (gilt nur in der Booleschen Algebra!)',
    },
    {
      term: 'De Morgan’sche Regeln',
      def: '- $\\overline{a \\cdot b} = \\bar a + \\bar b$\n- $\\overline{a + b} = \\bar a \\cdot \\bar b$',
      more: '- grafischer Beweis mit Mengen (Venn-Diagramm): Fläche außerhalb von $a \\cap b$ = Vereinigung der Flächen außerhalb von $a$ und außerhalb von $b$\n- verallgemeinert: $\\overline{x_1 x_2 \\cdots x_n} = \\bar x_1 + \\cdots + \\bar x_n$\n- Merkregel: Strich teilen, Operator tauschen',
      moreLabel: 'Methode',
    },
    {
      term: 'Absorptionsgesetz',
      def: '- $a + ab = a$\n- $a(a + b) = a$',
    },
    {
      term: '$a + \\bar a b$',
      ask: 'Vereinfachung',
      def: '$a + \\bar a b = a + b$ (und dual: $a(\\bar a + b) = ab$)',
      calc: '- Distributivgesetz (zweite Form) anwenden\n- $a + \\bar a b = (a + \\bar a)(a + b) = 1 \\cdot (a + b) = a + b$\n\n**Beispiel:** $\\bar x + x y z = \\bar x + y z$',
    },
    {
      term: 'Resolutionsgesetz (allgemein)',
      def: '- $xa + \\bar x b = xa + \\bar x b + ab$\n- dual: $(x + a)(\\bar x + b) = (x + a)(\\bar x + b)(a + b)$\n- $ab$ heißt **Resolvente** (Konsensterm), sie ist redundant',
      ex: 'a·b + ā·c = a·b + ā·c + b·c',
    },
    {
      term: 'Resolutionsgesetz (speziell)',
      def: '- $xa + \\bar x a = a$\n- $(x + a)(\\bar x + a) = a$\n- Grundlage von Karnaugh und Quine-McCluskey (Nachbarterme verschmelzen)',
    },
    {
      term: 'Boolesche Ausdrücke vereinfachen',
      ask: 'Vorgehen',
      def: '- Klammern ausmultiplizieren (Distributivgesetz)\n- $x\\bar x = 0$ streichen, $x + \\bar x = 1$ nutzen\n- Absorption $a + ab = a$\n- spezielle Resolution $xa + \\bar x a = a$\n- $a + \\bar a b = a + b$\n- bei Negationen über Ausdrücken zuerst De Morgan',
      calc: '- De Morgan auf große Negationen\n- ausmultiplizieren\n- Komplement, Absorption, Resolution anwenden\n\n**Beispiel:** $(a + b)(a + \\bar b) = a + b\\bar b = a$; $\\;\\overline{\\bar a + b} + ab = a\\bar b + ab = a$',
    },
    {
      term: 'XOR / XNOR',
      ask: 'Gleichung',
      def: '- XOR: $a \\oplus b = a\\bar b + \\bar a b$ → 1 bei **ungerader** Anzahl Einsen\n- XNOR (Äquivalenz): $\\overline{a \\oplus b} = ab + \\bar a \\bar b$ → 1 bei Gleichheit\n- $a \\oplus 1 = \\bar a$, $a \\oplus 0 = a$, $a \\oplus a = 0$',
    },
    {
      term: 'Standardgatter',
      def: 'AND, OR, NOT, NAND, NOR, XOR, XNOR\n- NAND und NOR sind jeweils **funktional vollständig**: jede Funktion damit realisierbar\n- NOT aus NAND: $\\bar a = \\overline{a \\cdot a}$',
    },
    {
      term: 'Realisierung nur mit NAND',
      ask: 'Methode',
      def: '- Funktion als DNF schreiben\n- doppelt negieren: $f = \\overline{\\overline{f}}$\n- innere Negation mit De Morgan auflösen → NAND der NANDs\n- dual: KNF + De Morgan → nur NOR',
      calc: '- $f = p_1 + p_2 + \\dots$ (DNF)\n- $f = \\overline{\\bar p_1 \\cdot \\bar p_2 \\cdots}$\n- jedes $\\bar p_i$ ist ein NAND, die äußere Verknüpfung auch\n\n**Beispiel:** $f = ab + cd = \\overline{\\overline{ab} \\cdot \\overline{cd}}$ → drei 2-Input-NAND',
    },
    {
      term: 'Mehrheitsfunktion (Majority Gate)',
      def: '- Ausgang 1, wenn mindestens 2 von 3 Eingängen 1 sind\n- DNF: $x = ab + ac + bc$\n- KNF: $x = (a + b)(a + c)(b + c)$\n- $abc$ ist redundant (von $ab$ absorbiert)',
    },

    { chapter: '2.2 Boolesche Funktionen' },
    {
      term: 'Boolesche Funktion',
      ask: 'Definition',
      def: '- $f: \\{0,1\\}^n \\to \\{0,1\\}$\n- **Funktionenbündel:** $f: \\{0,1\\}^n \\to \\{0,1\\}^m$ ($m$ Ausgänge)\n- Variablenmenge $\\{x_1, \\dots, x_n\\}$, Literalmenge $\\{x_1, \\bar x_1, \\dots\\}$',
    },
    {
      term: 'Anzahl boolescher Funktionen',
      ask: 'Formel',
      def: '$2^{2^n}$ Funktionen von $n$ Variablen',
      calc: '- Wahrheitstabelle hat $2^n$ Zeilen\n- jede Zeile kann 0 oder 1 sein → $2^{(2^n)}$ Möglichkeiten\n\n**Beispiel:** $n = 3$: $2^8 = 256$ Funktionen; $n = 2$: $2^4 = 16$',
    },
    {
      term: 'Die 16 Funktionen zweier Variablen',
      def: '- Konstanten: „0“, „1“\n- Projektionen: $x$, $y$, $\\bar x$, $\\bar y$\n- AND, OR, NAND, NOR, XOR, XNOR\n- Implikationen/Inhibitionen: $x > y$ ($x\\bar y$), $y > x$ ($\\bar x y$), $x \\ge y$ ($x + \\bar y$), $x \\le y$ ($\\bar x + y$)',
    },
    {
      term: 'On-Set, Off-Set, DC-Set',
      def: '- **On-Set:** Eingangsbelegungen mit $f = 1$\n- **Off-Set:** Belegungen mit $f = 0$\n- **Don’t-Care-Set:** Belegungen mit beliebigem Wert (X)\n- mit DC-Set heißt $f$ **unvollständig spezifiziert**',
    },
    {
      term: 'Systematische Logiktabelle',
      def: '- $2^n$ Zeilen (alle Eingangsbelegungen, binär aufsteigend), $n + m$ Spalten\n- Zeilenindex $i$ = Dezimalwert der Eingänge, z. B. $[abc]_{10}$',
    },
    {
      term: 'Kofaktor',
      ask: 'Definition',
      def: '- positiver Kofaktor: $f_{x_i} = f(x_1, \\dots, x_i = 1, \\dots, x_n)$\n- negativer Kofaktor: $f_{\\bar x_i} = f(x_1, \\dots, x_i = 0, \\dots, x_n)$\n- Kofaktorbildung ist kommutativ: $(f_{x_i})_{x_j} = (f_{x_j})_{x_i}$',
    },
    {
      term: 'Abhängigkeit von einer Variablen',
      ask: 'Nachweis',
      def: '- $f$ ist **unabhängig** von $x_i$ ⇔ $f_{x_i} = f_{\\bar x_i}$\n- $f$ ist **abhängig** von $x_i$ ⇔ $f_{x_i} \\ne f_{\\bar x_i}$',
      calc: '- $x_i = 1$ einsetzen und vereinfachen → $f_{x_i}$\n- $x_i = 0$ einsetzen und vereinfachen → $f_{\\bar x_i}$\n- vergleichen: verschieden ⇒ abhängig\n\n**Beispiel:** $f = ab + \\bar a c$: $f_a = b$, $f_{\\bar a} = c$, $b \\ne c$ ⇒ $f$ hängt von $a$ ab',
    },
    {
      term: 'Substitutionsregeln',
      def: '- $x_i f = x_i f_{x_i}$\n- $\\bar x_i f = \\bar x_i f_{\\bar x_i}$\n- $x_i + f = x_i + f_{\\bar x_i}$\n- $\\bar x_i + f = \\bar x_i + f_{x_i}$',
      more: '- Beweis per Wahrheitstabelle: Fallunterscheidung $x_i = 0$ und $x_i = 1$\n- Idee: Im Produkt $x_i f$ zählt $f$ nur, wenn $x_i = 1$ → dort darf man $x_i = 1$ in $f$ einsetzen\n- in der Summe $x_i + f$ zählt $f$ nur, wenn $x_i = 0$',
      moreLabel: 'Methode',
    },
    {
      term: 'Boolesche Expansion (Shannon)',
      def: '- $f = x_i f_{x_i} + \\bar x_i f_{\\bar x_i}$\n- $f = (x_i + f_{\\bar x_i})(\\bar x_i + f_{x_i})$\n- Grundlage für MUX-Bäume',
      calc: '- beide Kofaktoren nach $x_i$ bilden\n- in $f = x_i f_{x_i} + \\bar x_i f_{\\bar x_i}$ einsetzen\n- rekursiv nach weiteren Variablen entwickeln\n\n**Beispiel:** $f = a \\oplus b$: $f_a = \\bar b$, $f_{\\bar a} = b$ → $f = a\\bar b + \\bar a b$',
      more: 'Beweis (rückwärts) mit den Substitutionsregeln:\n- $x_i f_{x_i} + \\bar x_i f_{\\bar x_i} = x_i f + \\bar x_i f = f(x_i + \\bar x_i) = f$',
      moreLabel: 'Methode',
    },
    {
      term: 'Tautologie / Kontradiktion',
      def: '- **tautologisch:** $f = 1$ für alle Belegungen\n- **kontradiktorisch:** $f = 0$ für alle Belegungen',
    },
    {
      term: 'Äquivalenz zweier Funktionen',
      ask: 'Nachweis',
      def: '- Wahrheitstabellen vergleichen, oder\n- eine in die andere umformen, oder\n- tautologischer Beweis: $f = g$ ⇔ $f + \\bar g = 1$ **und** $\\bar f + g = 1$',
      calc: '- beide in DNF bringen und vereinfachen, oder\n- $h = f + \\bar g$ bilden und zeigen $h = 1$ (z. B. per Resolution bis $y + \\bar y$ auftaucht), dann ebenso $\\bar f + g = 1$\n\n**Beispiel:** $f = (a + b)(\\bar a + b)$, $g = b$: $f = a\\bar a + ab + \\bar a b + b = b$ ⇒ $f = g$',
    },
    {
      term: 'Logikoperationen auf Bitvektoren',
      def: '- bitweise: $Z[i] = A[i] \\odot B[i]$ für alle $i$\n- als Leitungsbündel gezeichnet (Schrägstrich mit Breite $n$)',
      ex: 'A = 1100, B = 1010  →  A AND B = 1000',
    },
    {
      term: 'Kombinatorisches Schaltnetz',
      def: '- Ausgänge hängen nur von den **aktuellen** Eingängen ab\n- kein Speicher, keine Rückkopplung\n- Gegensatz: sequentielles Schaltwerk (mit Zustand)',
    },

    { chapter: '2.3 Normalformen' },
    {
      term: 'Minterm',
      ask: 'Definition',
      def: '- UND-Verknüpfung **aller** $n$ Variablen (negiert oder nicht)\n- genau für **eine** Belegung gleich 1\n- $m_i$: $i$ = Dezimalwert der Belegung, Variable negiert, wo Bit = 0',
      ex: 'a b̄ c̄ d̄  ≙ 1000 ≙ m8',
    },
    {
      term: 'Maxterm',
      ask: 'Definition',
      def: '- ODER-Verknüpfung **aller** $n$ Variablen\n- genau für **eine** Belegung gleich 0\n- $M_i$: $i$ = Dezimalwert der 0-Zeile, Variable negiert, wo Bit = **1**',
      ex: 'ā + b̄ + c + d  ≙ 1100 ≙ M12',
    },
    {
      term: 'Hauptsatz der Schaltalgebra',
      def: '- jede Boolesche Funktion lässt sich eindeutig als ODER ihrer Minterme (KDNF) bzw. als UND ihrer Maxterme (KKNF) darstellen\n- $\\overline{m_i} = M_i$',
    },
    {
      term: 'KDNF',
      ask: 'Aufstellen',
      def: 'Kanonische disjunktive Normalform: ODER aller Minterme der **1-Zeilen**',
      calc: '- alle Zeilen mit $f = 1$ suchen\n- pro Zeile einen Minterm: Bit 1 → $x$, Bit 0 → $\\bar x$\n- alle Minterme mit ODER verknüpfen\n\n**Beispiel:** 1-Zeilen 1, 3, 6 von $f(a,b,c)$: $f = \\bar a\\bar b c + \\bar a b c + a b \\bar c = m_1 + m_3 + m_6$',
    },
    {
      term: 'KKNF',
      ask: 'Aufstellen',
      def: 'Kanonische konjunktive Normalform: UND aller Maxterme der **0-Zeilen**',
      calc: '- alle Zeilen mit $f = 0$ suchen\n- pro Zeile einen Maxterm: Bit 0 → $x$, Bit 1 → $\\bar x$ (Eingänge negiert!)\n- alle Maxterme mit UND verknüpfen\n\n**Beispiel:** 0-Zeilen 2 und 5 von $f(a,b,c)$ (alle anderen 1): $f = (a + \\bar b + c)(\\bar a + b + \\bar c) = M_2 M_5$',
    },
    {
      term: 'DNF / KNF',
      def: '- **DNF:** ODER von UND-Termen (Produkttermen), nicht notwendig vollständig\n- **KNF:** UND von ODER-Termen (Summentermen)\n- kanonisch (KDNF/KKNF): jeder Term enthält alle Variablen',
    },
    {
      term: 'KDNF oder KKNF – welche ist „besser“?',
      def: '- KDNF hat so viele Terme wie **1-Zeilen**, KKNF so viele wie **0-Zeilen**\n- weniger Einsen als Nullen → KDNF kürzer\n- mehr Einsen als Nullen → KKNF kürzer\n- gleich viele → keine besser',
    },
    {
      term: 'DNF in KNF umformen',
      ask: 'Methode',
      def: '- Weg 1: über die Tabelle, Maxterme der 0-Zeilen\n- Weg 2: $\\bar f$ als DNF aufstellen (Minterme der 0-Zeilen), dann De Morgan: $f = \\overline{\\bar f}$ wird KNF',
      calc: '- $\\bar f$ = ODER der 0-Zeilen-Minterme\n- negieren mit De Morgan → UND von Maxtermen\n\n**Beispiel:** $\\bar f = \\bar a \\bar b$ ⇒ $f = \\overline{\\bar a \\bar b} = a + b$',
    },
    {
      term: 'Zweistufige Realisierung',
      def: '- **DNF:** 1. Stufe UND-Gatter (ein Gatter pro Term), 2. Stufe ein ODER\n- **KNF:** 1. Stufe ODER-Gatter, 2. Stufe ein UND\n- KDNF mit $m$ Mintermen: $m$ UND-Gatter mit $n$ Eingängen + ein ODER mit $m$ Eingängen',
    },
    {
      term: 'Fan-Out und Fan-In',
      def: '- **Fan-Out:** Anzahl der Gattereingänge, die ein Ausgang treibt → mehr Last, langsamer\n- **Fan-In:** Anzahl der Eingänge eines Gatters\n- ein Eingang wird **nie** von mehreren Ausgängen getrieben',
    },
    {
      term: 'Bereichsprüfung einer Binärzahl',
      ask: 'Vorgehen',
      def: '- Bereichsgrenzen in Binärzahlen umrechnen\n- Wahrheitstabelle: Ausgang 1 für alle Zahlen im Bereich\n- DNF oder KNF wählen (je nachdem, ob weniger 1- oder 0-Zeilen)\n- mit Karnaugh minimieren',
      calc: '- Grenzen binär schreiben\n- gemeinsame führende Bits ablesen\n\n**Beispiel:** 4-Bit-Zahl $abcd$, LED an für $Z \\ge 12$: $12 = 1100_2$ … $15 = 1111_2$ → $L = ab$; für $Z < 4$: $0000_2$ … $0011_2$ → $L = \\bar a \\bar b$',
    },

    { chapter: '3.1 MOSFET' },
    {
      term: 'n- und p-Dotierung',
      def: '- Si: 4 Valenzelektronen, Bandlücke ca. 1,14 eV\n- **n-Typ:** Donatoren (P, As, 5 Valenzelektronen) → Elektronen sind Majoritätsträger\n- **p-Typ:** Akzeptoren (B, 3 Valenzelektronen) → Löcher sind Majoritätsträger',
    },
    {
      term: 'pn-Übergang / Diode',
      def: '- Diffusion + Rekombination → Raumladungszone (RLZ) mit Feld\n- Sperrrichtung: RLZ wächst, kein Strom\n- Durchlassrichtung: Strom ab ca. 0,7 V (Si)\n- $I_D = I_S(e^{V_D/\\phi_T} - 1)$, $\\phi_T = kT/q \\approx 26\\,\\text{mV}$',
    },
    {
      term: 'Verarmung und Inversion',
      def: '- MOS-Struktur auf p-Si, positive Gate-Spannung\n- $V_{GS} < V_T$: **Verarmung**, Löcher werden verdrängt\n- $V_{GS} \\ge V_T$: **Inversion**, Elektronen sammeln sich unter dem Gate → n-Kanal\n- $V_T$ = Schwellspannung (Einsatzspannung)',
    },
    {
      term: 'Pinch-Off',
      def: '- bei $V_{DS} = V_{GS} - V_T$ schnürt der Kanal am Drain ab\n- für größere $V_{DS}$ bleibt die Spannung über dem Kanal konstant → $I_D$ konstant (**Sättigung**)\n- $I_D$ hängt dann nur noch von $V_{GS}$ ab',
    },
    {
      term: 'nMOS Arbeitsbereiche (Sah-Modell)',
      ask: 'Formeln',
      def: '- **aus:** $V_{GS} < V_{Tn}$ → $I_D = 0$\n- **linear:** $0 < V_{DS} < V_{GS} - V_{Tn}$ → $I_D = \\beta_n (V_{GS} - V_{Tn} - V_{DS}/2) V_{DS}$\n- **Sättigung:** $V_{DS} \\ge V_{GS} - V_{Tn}$ → $I_D = \\frac{\\beta_n}{2}(V_{GS} - V_{Tn})^2$',
      calc: '- prüfen: $V_{GS} > V_{Tn}$? Sonst aus\n- $V_{DS}$ mit $V_{GS} - V_{Tn}$ vergleichen → Bereich\n- passende Formel einsetzen\n\n**Beispiel:** $\\beta_n = 200\\,\\mu\\text{A/V}^2$, $V_{Tn} = 0{,}5\\,\\text{V}$, $V_{GS} = 1{,}5\\,\\text{V}$:\n- $V_{DS} = 2\\,\\text{V} > 1\\,\\text{V}$ → Sättigung: $I_D = 100 \\cdot 1^2 = 100\\,\\mu\\text{A}$\n- $V_{DS} = 0{,}4\\,\\text{V}$ → linear: $I_D = 200 \\cdot 0{,}8 \\cdot 0{,}4 = 64\\,\\mu\\text{A}$',
    },
    {
      term: 'pMOS Arbeitsbereiche (Sah-Modell)',
      ask: 'Formeln',
      def: '- $V_{GS}, V_{DS}, V_{Tp}$ negativ; Source am **höheren** Potential\n- **aus:** $V_{GS} > V_{Tp}$\n- **linear:** $V_{GS} - V_{Tp} < V_{DS} < 0$ → $I_D = -\\beta_p (V_{GS} - V_{Tp} - V_{DS}/2) V_{DS}$\n- **Sättigung:** $V_{DS} \\le V_{GS} - V_{Tp}$ → $I_D = -\\frac{\\beta_p}{2}(V_{GS} - V_{Tp})^2$',
    },
    {
      term: 'Arbeitsbereich aus gegebenem Strom bestimmen',
      ask: 'Vorgehen',
      def: '- Sättigungsstrom $I_{sat} = \\frac{\\beta}{2}(V_{GS} - V_T)^2$ berechnen\n- $I_D = I_{sat}$ → Sättigung (dann $V_{DS} \\ge V_{GS} - V_T$ beliebig)\n- $I_D < I_{sat}$ → linearer Bereich, quadratische Gleichung nach $V_{DS}$ lösen',
      calc: '- $\\beta = K\' \\cdot W/L$\n- $I_{sat}$ vergleichen\n- linear: $V_{DS}^2 - 2(V_{GS} - V_T)V_{DS} + 2I_D/\\beta = 0$, die Lösung $< V_{GS} - V_T$ nehmen\n\n**Beispiel:** $\\beta = 200\\,\\mu\\text{A/V}^2$, $V_{GS} - V_T = 1\\,\\text{V}$ → $I_{sat} = 100\\,\\mu\\text{A}$. Gegeben $I_D = 64\\,\\mu\\text{A}$ → linear: $V_{DS}^2 - 2V_{DS} + 0{,}64 = 0$ → $V_{DS} = 0{,}4\\,\\text{V}$ (1,6 V liegt außerhalb)',
    },
    {
      term: 'Steilheit β',
      ask: 'Formel',
      def: '- $\\beta = \\frac{\\mu \\varepsilon_0 \\varepsilon_{ox}}{t_{ox}} \\cdot \\frac{W}{L} = K\' \\frac{W}{L}$\n- $K\'$: Technologieparameter, $W/L$: Designparameter\n- Gate-Kapazität $C_G = \\varepsilon_0 \\varepsilon_{ox} WL/t_{ox}$',
      calc: '- $\\beta = K\' \\cdot W/L$\n\n**Beispiel:** $K\' = 100\\,\\mu\\text{A/V}^2$, $W = 0{,}5\\,\\mu\\text{m}$, $L = 0{,}25\\,\\mu\\text{m}$ → $\\beta = 200\\,\\mu\\text{A/V}^2$',
    },
    {
      term: 'MOSFET-Dimensionierung',
      def: '- immer $L = L_{min}$ (schnell und klein)\n- $W$ ist der freie Parameter: groß = schnell, aber mehr Fläche\n- $\\mu_n \\approx 1{,}5 \\dots 3{,}5 \\cdot \\mu_p$ → pMOS breiter machen\n- gleiche Ströme: $W_p/W_n = \\mu_n/\\mu_p$ (bzw. $K\'_n/K\'_p$)',
    },
    {
      term: 'nMOS / pMOS als Schalter',
      def: '- **nMOS** leitet bei Gate = 1, überträgt eine 0 gut, eine 1 nur bis $V_{DD} - V_{Tn}$ (**schwache 1**)\n- **pMOS** leitet bei Gate = 0, überträgt eine 1 gut, eine 0 nur bis $|V_{Tp}|$ (**schwache 0**)\n- Lösung: **Transmission Gate** (nMOS ∥ pMOS)',
      calc: '- nMOS sperrt, sobald $V_{GS} = V_{DD} - V_C < V_T$\n- also $V_{C,max} = V_{DD} - V_{Tn}$\n\n**Beispiel:** $V_{DD} = 2\\,\\text{V}$, $V_{Tn} = 0{,}5\\,\\text{V}$ → Kondensator lädt über den nMOS nur auf $1{,}5\\,\\text{V}$',
    },

    { chapter: '3.2 CMOS-Inverter und Verlustleistung' },
    {
      term: 'Statischer CMOS-Inverter',
      img: 'schaltbilder/dt-cmos-inverter.svg',
      ask: 'Aufbau',
      def: '- pMOS von $V_{DD}$ zum Ausgang, nMOS vom Ausgang nach GND, Gates verbunden\n- $A = 0$: pMOS leitet → $Z = 1$\n- $A = 1$: nMOS leitet → $Z = 0$\n- im Ruhezustand kein Querstrom',
    },
    {
      term: 'Warum CMOS?',
      def: '- geringe (statische) Verlustleistung\n- volle Logikpegel, unempfindlich gegen Störungen\n- nur eine Versorgungsspannung, kaskadierbar\n- einfacher Entwurf, hoch integrierbar, Herstellung gut beherrscht',
    },
    {
      term: 'Spannungsübertragungskennlinie (VTC)',
      def: '- $V_A < V_{Tn}$: nMOS aus, $V_Z = V_{DD}$\n- $V_{Tn} < V_A < V_{th}$: nMOS Sättigung, pMOS linear\n- $V_A = V_{th}$: **beide in Sättigung**, steilster Abfall\n- $V_{th} < V_A < V_{DD} - |V_{Tp}|$: nMOS linear, pMOS Sättigung\n- $V_A > V_{DD} - |V_{Tp}|$: pMOS aus, $V_Z = 0$',
    },
    {
      term: 'Gatterschwellspannung $V_{th}$',
      def: '- Eingangsspannung mit $V_{out} = V_{in} = V_{th}$\n- dort sind beide Transistoren in Sättigung\n- symmetrisch ($\\beta_n = \\beta_p$, $V_{Tn} = |V_{Tp}|$) → $V_{th} = V_{DD}/2$\n- nicht verwechseln mit $V_{Tn}$, $V_{Tp}$ der Transistoren',
    },
    {
      term: 'Logikpegel $V_{IL}$, $V_{IH}$',
      def: '- definiert an den Punkten mit Steigung $\\partial V_Z/\\partial V_A = -1$\n- $V_A < V_{IL}$: logisch 0; $V_A > V_{IH}$: logisch 1; dazwischen undefiniert\n- CMOS ist **regenerierend**: verrauschte Pegel werden wiederhergestellt',
    },
    {
      term: 'Lastkapazität $C_L$',
      def: '- Gate-Kapazitäten der nachfolgenden Stufen (Fan-Out)\n- Drain-Kapazitäten des treibenden Gatters\n- Leitungskapazitäten',
    },
    {
      term: 'Verzögerungszeit $t_p$',
      ask: 'Formel',
      def: '- Transistor als Widerstand $R_{on}$, Umladen von $C_L$ bis $V_{DD}/2$\n- $t_p = \\ln 2 \\cdot R_{on} C_L \\approx 0{,}69\\,R_{on} C_L$\n- $R_{on} \\approx \\frac{1}{\\beta (V_{DD} - |V_T|)}$',
      calc: '- $R_{on}$ aus $\\beta$ und $V_{DD} - |V_T|$\n- $t_p = 0{,}69 \\cdot R_{on} C_L$\n\n**Beispiel:** $\\beta_p = 100\\,\\mu\\text{A/V}^2$, $V_{DD} = 2\\,\\text{V}$, $|V_{Tp}| = 0{,}5\\,\\text{V}$: $R_{on} = 1/(100\\,\\mu \\cdot 1{,}5) \\approx 6{,}7\\,\\text{k}\\Omega$; mit $C_L = 10\\,\\text{fF}$: $t_{pLH} \\approx 0{,}69 \\cdot 67\\,\\text{ps} \\approx 46\\,\\text{ps}$',
    },
    {
      term: 'Anstiegs- und Abfallzeit',
      ask: 'Formel',
      def: '- gemessen zwischen 10 % und 90 % des Pegels\n- RC-Umladung: $t_r = R_{on,p} C_L \\ln 9 \\approx 2{,}2\\,R_{on,p} C_L$, ebenso $t_f$ mit $R_{on,n}$\n- also $t_r \\sim R_{on,p}$, $t_f \\sim R_{on,n}$',
      calc: '- $V(t) = V_{DD}(1 - e^{-t/RC})$ (Laden)\n- $t_{10} = RC \\ln(10/9)$, $t_{90} = RC \\ln 10$\n- $t_r = t_{90} - t_{10} = RC \\ln 9$\n\n**Beispiel:** $R_{on} = 5\\,\\text{k}\\Omega$, $C_L = 20\\,\\text{fF}$: $RC = 100\\,\\text{ps}$ → $t_r \\approx 220\\,\\text{ps}$',
    },
    {
      term: 'Einfluss der Parameter auf $t_p$',
      def: '$t_p \\sim \\frac{C_L\\, t_{ox}\\, L}{W \\mu \\varepsilon (V_{DD} - |V_T|)}$\n- steigt mit $C_L$, $t_{ox}$, $L$, $|V_T|$\n- sinkt mit $W$, $\\mu$, $\\varepsilon$, $V_{DD}$',
    },
    {
      term: 'Symmetrisches Schaltverhalten',
      def: '- Ziel: $t_{pLH} = t_{pHL}$ → $R_{on,p} = R_{on,n}$ → $\\beta_p = \\beta_n$\n- $L$ bleibt minimal, pMOS breiter: $W_p/W_n = K\'_n/K\'_p = \\mu_n/\\mu_p$',
      calc: '- $\\beta_p = \\beta_n$ ⇔ $K\'_p W_p = K\'_n W_n$\n\n**Beispiel:** $K\'_n = 120$, $K\'_p = 40\\,\\mu\\text{A/V}^2$, $W_n = 0{,}25\\,\\mu\\text{m}$ → $W_p = 3 \\cdot 0{,}25 = 0{,}75\\,\\mu\\text{m}$',
    },
    {
      term: 'Arten der CMOS-Verlustleistung',
      def: '- **dynamisch** (an Schaltflanken gebunden):\n- kapazitiv $P_{cap}$ (Umladen von $C_L$, Hauptanteil 70–90 %)\n- Kurzschluss $P_{short}$ (Querstrom VDD→GND)\n- **statisch** (parasitär): Sub-Schwellstrom, Leckstrom (Diodensperrstrom), Gate-Strom; steigt exponentiell bei kleinem $V_T$',
    },
    {
      term: 'Schalthäufigkeit $\\alpha_{01}$',
      ask: 'Definition',
      def: '- Anteil der Takte mit einem 0→1-Übergang am Ausgang\n- $P = \\alpha_{01} f_{clk} E$\n- typisch: Logik 10–20 %, I/O 40–100 %',
      calc: '- periodisch/gegeben: $\\alpha_{01}$ = Anzahl 0→1-Wechsel / Anzahl Takte\n- zufällige Eingänge: $\\alpha_{01} = P(Z=0) \\cdot P(Z=1)$\n\n**Beispiel:** 3-Input-AND mit gleichverteilten Zufallseingängen: $P(1) = 1/8$, $P(0) = 7/8$ → $\\alpha_{01} = 7/64 \\approx 0{,}11$',
    },
    {
      term: 'Kapazitive Verlustleistung',
      ask: 'Formel',
      def: '- $P_{cap} = \\alpha_{01} f_{clk} C_L V_{DD}^2$\n- pro 0→1→0-Zyklus: $E = C_L V_{DD}^2$, unabhängig von $R_{on}$\n- Laden: $\\frac12 C_L V_{DD}^2$ gespeichert, $\\frac12$ im pMOS verheizt; Entladen: gespeicherte Hälfte im nMOS',
      calc: '- $\\alpha_{01}$ bestimmen\n- $P_{cap} = \\alpha_{01} f C_L V_{DD}^2$\n\n**Beispiel:** $\\alpha_{01} = 0{,}1$, $f = 1\\,\\text{GHz}$, $C_L = 10\\,\\text{fF}$, $V_{DD} = 1\\,\\text{V}$ → $P_{cap} = 0{,}1 \\cdot 10^9 \\cdot 10^{-14} = 1\\,\\mu\\text{W}$',
    },
    {
      term: 'Kurzschluss-Verlustleistung',
      ask: 'Formel',
      def: '- Querstrom, solange $V_{Tn} < V_A < V_{DD} - |V_{Tp}|$ (beide leiten)\n- $P_{short} = \\alpha_{01} f_{clk} \\beta_n \\tau (V_{DD} - 2V_{Tn})^3$ ($\\tau$ = Flankendauer)\n- steilere Flanken und größeres $V_T$ → kleiner',
    },
    {
      term: 'Einfluss von $V_{DD}$ und $V_T$',
      def: '- $V_{DD}$ höher → schneller ($t_p \\sim 1/V_{DD}$), aber $P_{dyn} \\sim V_{DD}^2$\n- $V_T$ kleiner → schneller, aber statische Verluste steigen exponentiell\n- $P_{dyn}$ unabhängig von $V_T$\n- Optimum: $V_{DD}$ und $V_T$ gemeinsam skalieren ($V_{DD} - V_T$ = konst.)',
    },

    { chapter: '3.3 CMOS-Gatterentwurf und Zeitverhalten' },
    {
      term: 'Generischer Entwurf statischer CMOS-Gatter',
      ask: 'Regeln',
      def: '- **Pull-Down-Netz** aus nMOS (nach GND) realisiert $\\bar Z$\n- **Pull-Up-Netz** aus pMOS (nach $V_{DD}$) ist dual dazu\n- nMOS: UND = Reihe, ODER = parallel\n- pMOS: UND = parallel, ODER = Reihe\n- Gatter sind immer **invertierend**',
      calc: '- Funktion als $Z = \\overline{g}$ schreiben\n- $g$ ins nMOS-Netz: UND → Reihe, ODER → parallel\n- pMOS-Netz dual: Reihe ↔ parallel tauschen\n\n**Beispiel:** $Z = \\overline{a(b + c)}$: nMOS $a$ in Reihe zu ($b \\parallel c$); pMOS $a$ parallel zu ($b$ in Reihe mit $c$) – 6 Transistoren',
    },
    {
      term: 'CMOS-NAND',
      ask: 'Aufbau',
      img: 'schaltbilder/dt-cmos-nand.svg',
      def: '- $Z = \\overline{A \\cdot B}$\n- nMOS **in Reihe** (nur wenn A und B = 1 → Z = 0)\n- pMOS **parallel**\n- 4 Transistoren bei 2 Eingängen',
    },
    {
      term: 'CMOS-NOR',
      ask: 'Aufbau',
      img: 'schaltbilder/dt-cmos-nor.svg',
      def: '- $Z = \\overline{A + B}$\n- nMOS **parallel**\n- pMOS **in Reihe** (nur wenn A und B = 0 → Z = 1)\n- 4 Transistoren bei 2 Eingängen\n- AND/OR = NAND/NOR + Inverter (6 Transistoren)',
    },
    {
      term: 'Warum pMOS oben, nMOS unten?',
      def: '- nMOS überträgt eine 0 gut, eine 1 nur schwach ($V_{DD} - V_{Tn}$) → gehört nach GND\n- pMOS überträgt eine 1 gut, eine 0 nur schwach ($|V_{Tp}|$) → gehört nach $V_{DD}$\n- so entstehen volle Logikpegel',
    },
    {
      term: 'Kosten von UND/ODER bei symmetrischem Schalten',
      def: '- $k$ Transistoren in **Reihe** → $k$-facher Widerstand → $k$-fach breiter machen\n- pMOS zusätzlich ca. $\\mu_n/\\mu_p \\approx 3$ breiter\n- **NOR** (pMOS in Reihe) ist am teuersten, **NAND** (nMOS in Reihe) günstiger\n- daher: NAND-Strukturen bevorzugen',
      calc: '- Referenz: Inverter mit $W_n = 1$, $W_p = 3$\n- Reihe aus $k$ Transistoren: jeder $k$-mal so breit\n\n**Beispiel:** 3-Input-NAND: nMOS $3 \\times 3$, pMOS $3 \\times 3$ → Summe 18; 3-Input-NOR: nMOS $3 \\times 1$, pMOS $3 \\times 9$ → Summe 30',
    },
    {
      term: 'Verzögerungszeit $t_p$ (Logik-Zeitverhalten)',
      def: '- Zeit zwischen 50 %-Pegel des Eingangs und 50 %-Pegel des Ausgangs\n- immer zwischen einem Eingang und einem Ausgang definiert\n- $t_{pHL}$, $t_{pLH}$ je nach Ausgangsflanke',
    },
    {
      term: 'Laufzeit eines Pfads',
      ask: 'Vorgehen',
      def: '- Summe der Gatterverzögerungen entlang des Pfads\n- **längster Pfad** (kritischer Pfad) → bestimmt $t_{logic,max}$\n- **kürzester Pfad** → $t_{logic,min}$ (für Hold-Bedingung)',
      calc: '- alle Pfade Eingang → Ausgang aufzählen\n- Gatterzeiten addieren, Maximum/Minimum nehmen\n\n**Beispiel:** $t_{AND} = t_{OR} = 1\\,\\text{ns}$, $t_{XOR} = 2\\,\\text{ns}$; Pfad XOR → AND → OR: $4\\,\\text{ns}$, Pfad nur OR: $1\\,\\text{ns}$',
    },

    { chapter: '4.1 Logikminimierung' },
    {
      term: 'Implikant',
      ask: 'Definition',
      def: '- Produktterm $c$ mit $c = 1 \\Rightarrow f = 1$\n- überdeckt nur Einsen (und evtl. Don’t Cares)\n- im Karnaugh-Diagramm: jedes Päckchen aus Einsen',
    },
    {
      term: 'Freie und gebundene Variablen',
      def: '- **gebunden:** kommt im Implikanten vor (negiert oder nicht)\n- **frei:** kommt nicht vor\n- $k$ freie Variablen → Implikant überdeckt $2^k$ Minterme',
      ex: 'f(a,b,c,d), Implikant a·c̄  →  gebunden: a, c; frei: b, d → überdeckt 4 Minterme',
    },
    {
      term: 'Primimplikant',
      ask: 'Definition',
      def: '- Implikant, der durch Weglassen eines Literals kein Implikant mehr wäre\n- im Karnaugh-Diagramm: **maximal großes** Einsen-Päckchen\n- DMF besteht nur aus Primimplikanten',
    },
    {
      term: 'Kernprimimplikant',
      ask: 'Definition',
      def: '- Primimplikant, der als **einziger** einen bestimmten Minterm überdeckt\n- muss in jeder Minimalform enthalten sein',
    },
    {
      term: 'Implikat / Primimplikat',
      ask: 'Definition',
      def: '- **Implikat:** Summenterm $C$ mit $C = 0 \\Rightarrow f = 0$ (Päckchen aus Nullen)\n- **Primimplikat:** maximal großes Nullen-Päckchen\n- Variable in der Summe negiert, wo sie im Päckchen 1 ist',
    },
    {
      term: 'DMF / KMF',
      def: '- **DMF** (disjunktive Minimalform): ODER von möglichst wenigen Primimplikanten, die alle Einsen überdecken\n- **KMF** (konjunktive Minimalform): UND von möglichst wenigen Primimplikaten, die alle Nullen überdecken\n- nicht immer eindeutig',
    },
    {
      term: 'Index-Schreibweise $m_i$ / $M_i$',
      def: '- $f = \\sum m(\\dots)$: Liste der 1-Zeilen\n- $f = \\prod M(\\dots)$: Liste der 0-Zeilen\n- Index = Dezimalwert der Belegung $[abcd]_{10}$, $a$ = MSB',
      ex: 'f = m0 + m8 + m9  =  Σm(0, 8, 9)',
    },
    {
      term: 'Karnaugh-Diagramm',
      img: 'schaltbilder/dt-karnaugh.svg',
      ask: 'Aufbau',
      def: '- Tabelle mit Gray-codierten Zeilen/Spalten: 00, 01, 11, 10\n- benachbarte Felder unterscheiden sich in genau einem Bit\n- Ränder sind benachbart (Torus)\n- sinnvoll bis 4 Variablen',
      more: 'Feldnummern im 4-Variablen-KV ($ab$ Spalten, $cd$ Zeilen):\n- Zeile $cd = 00$: 0, 4, 12, 8\n- Zeile $cd = 01$: 1, 5, 13, 9\n- Zeile $cd = 11$: 3, 7, 15, 11\n- Zeile $cd = 10$: 2, 6, 14, 10',
      moreLabel: 'Feldnummern',
    },
    {
      term: 'Minimierung mit Karnaugh',
      ask: 'Vorgehen',
      def: '- Einsen eintragen\n- Päckchen aus $2^k$ benachbarten Einsen bilden (rechteckig, auch über Ränder)\n- $2^k$-Päckchen eliminiert $k$ Variablen\n- möglichst große und möglichst wenige Päckchen, alle Einsen überdecken',
      calc: '- Einsen eintragen, größte Päckchen suchen\n- Kernprimimplikanten zuerst\n- je Päckchen: Variablen, die sich ändern, fallen weg\n\n**Beispiel:** $f = \\sum m(0, 2, 5, 7, 8, 10)$: vier Ecken $\\{0, 2, 8, 10\\}$ → $\\bar b \\bar d$; $\\{5, 7\\}$ → $\\bar a b d$ ⇒ DMF $f = \\bar b \\bar d + \\bar a b d$',
    },
    {
      term: 'KMF mit Karnaugh',
      ask: 'Vorgehen',
      def: '- Päckchen aus **Nullen** bilden\n- je Päckchen einen Summenterm: Variable, die 0 ist → $x$, die 1 ist → $\\bar x$\n- Summenterme mit UND verknüpfen',
      calc: '- Nullen-Päckchen suchen\n- konstante Variablen ablesen und invertiert in die Summe\n\n**Beispiel:** Nullen bei $\\{4, 5, 6, 7\\}$ ($a = 0$, $b = 1$) und $\\{12, 13\\}$ ($a = b = 1$, $c = 0$) → KMF $(a + \\bar b)(\\bar a + \\bar b + c)$',
    },
    {
      term: 'Don’t Cares in der Minimierung',
      def: '- X darf als 1 oder 0 gewählt werden\n- nur mitnehmen, wenn das Päckchen dadurch größer wird\n- müssen nicht überdeckt werden\n- Beispiel: unmögliche Eingangsbelegungen (z. B. $g = p = 1$ beim Volladdierer)',
    },
    {
      term: 'Quine-McCluskey-Verfahren',
      ask: 'Vorgehen',
      def: '- Funktion als KDNF (Minterme)\n- Minterme nach Anzahl positiver Literale (Einsen) gruppieren\n- Terme benachbarter Gruppen, die sich in **einem** Bit unterscheiden, verschmelzen (spezielle Resolution), mit „–“ markieren\n- wiederholen; nicht verschmolzene Terme = **Primimplikanten**\n- Überdeckungstabelle → DMF',
      calc: '- Gruppen nach Einsenanzahl\n- paarweise verschmelzen, Verwendete abhaken\n- übrige Terme sind Primimplikanten\n\n**Beispiel:** $f(a,b,c) = \\sum m(0, 1, 3, 7)$\n- Gruppen: $000$ | $001$ | $011$ | $111$\n- verschmelzen: $00{-}$ ($\\bar a\\bar b$), $0{-}1$ ($\\bar a c$), ${-}11$ ($bc$)\n- Überdeckung: $m_0$ nur durch $\\bar a\\bar b$, $m_7$ nur durch $bc$ (Kern) → DMF $f = \\bar a \\bar b + bc$',
    },
    {
      term: 'DNF in KDNF erweitern',
      ask: 'Methode',
      def: '- fehlende Variable $x$ durch Multiplikation mit $(x + \\bar x) = 1$ ergänzen\n- ausmultiplizieren → Minterme\n- nötig für Quine-McCluskey',
      calc: '- je Term fehlende Variablen ergänzen\n\n**Beispiel:** $f(a,b,c) = ab + \\bar c$ → $ab(c + \\bar c) + \\bar c(a + \\bar a)(b + \\bar b) = m_7 + m_6 + m_6 + m_4 + m_2 + m_0$ → $\\sum m(0, 2, 4, 6, 7)$',
    },
    {
      term: 'Überdeckungstabelle',
      ask: 'Vorgehen',
      def: '- Zeilen: Primimplikanten $p_i$, Spalten: Minterme\n- Spalte mit nur einem Kreuz → **Kernprimimplikant** wählen, seine Minterme streichen\n- **Zeilendominanz:** Zeile, deren Kreuze in einer anderen enthalten sind, streichen\n- **Spaltendominanz:** Spalte, die eine andere Spalte enthält, streichen\n- Kosten $L(p_i)$ = Anzahl Literale, bei Wahl günstigere nehmen',
    },
    {
      term: 'Resolventenmethode / Schichtenalgorithmus',
      ask: 'Vorgehen',
      def: '- braucht **keine** KDNF, beliebige DNF reicht (allgemeine Resolution)\n- Schicht 0: Terme der DNF\n- paarweise Resolventen bilden ($xa + \\bar x b$ → $ab$) → nächste Schicht\n- Absorption prüfen ($a + ab = a$), absorbierte Terme streichen\n- wiederholen, bis keine neuen Resolventen → übrige Terme = Primimplikanten',
      calc: '- Schicht 0 hinschreiben\n- Paare mit genau einer komplementären Variablen resolvieren\n- absorbieren, nächste Schicht\n\n**Beispiel:** $f = ab + \\bar a c + \\bar b c$\n- Schicht 1: $(ab, \\bar a c) \\to bc$, $(ab, \\bar b c) \\to ac$\n- Schicht 2: $(bc, \\bar b c) \\to c$\n- $c$ absorbiert $\\bar a c, \\bar b c, ac, bc$ → Primimplikanten $ab$, $c$ ⇒ $f = ab + c$',
    },
    {
      term: 'Grafische vs. algorithmische Minimierung',
      def: '- **Karnaugh:** Lösung durch Hinsehen, keine paarweisen Vergleiche (weniger Rechenfehler); nur bis ca. 4 Variablen, ungeeignet für EDA, Gray-Code ungewohnt\n- **Quine-McCluskey / Resolvente:** systematisch, programmierbar (EDA), aber viele Vergleiche',
    },

    { chapter: '4.2 Kombinatorische Schaltnetze' },
    {
      term: 'Multiplexer (2:1)',
      img: 'schaltbilder/ct-multiplexer.svg',
      ask: 'Gleichung',
      def: '- wählt über Select $S$ einen Dateneingang aus\n- $Z = \\bar S A + S B$\n- $S = 0$ → $A$, $S = 1$ → $B$',
    },
    {
      term: 'N:1-Multiplexer',
      ask: 'Gleichung',
      def: '- $\\lceil \\log_2 N \\rceil$ Adressbits\n- DNF: ODER über alle Eingänge $x_i$ UND Minterm $m_i$ der Adresse\n- 4:1: $Z = \\bar a_1 \\bar a_0 x_0 + \\bar a_1 a_0 x_1 + a_1 \\bar a_0 x_2 + a_1 a_0 x_3$',
    },
    {
      term: 'MUX-Baum über Boolesche Expansion',
      img: 'schaltbilder/dt-mux-baum.svg',
      ask: 'Vorgehen',
      def: '- MUX-DNF nach dem MSB der Adresse entwickeln: $z = a_k z_{a_k} + \\bar a_k z_{\\bar a_k}$\n- jeder Kofaktor ist ein kleinerer MUX\n- rekursiv weiter → Baum aus 2:1-MUX\n- $N:1$ vollständig entwickelt: $N - 1$ MUX in $\\log_2 N$ Stufen',
      calc: '- nach $a_k$ entwickeln: Terme mit $a_k$ → oberer Kofaktor, mit $\\bar a_k$ → unterer\n- $a_k$ aus den Termen streichen\n\n**Beispiel:** 4:1-MUX nach $a_1$: $z = a_1(\\bar a_0 x_2 + a_0 x_3) + \\bar a_1(\\bar a_0 x_0 + a_0 x_1)$ → zwei 2:1-MUX (Select $a_0$) + ein 2:1-MUX (Select $a_1$)',
    },
    {
      term: 'Kosten eines MUX',
      ask: 'Formel',
      def: '- $N:1$-MUX als DNF: $N$ Terme aus $\\log_2 N$ Adressbits + 1 Datenbit\n- Kosten = Literale + Terme: $K_N = N(\\log_2 N + 2)$\n- $K_2 = 6$, $K_4 = 16$, $K_8 = 40$',
      calc: '- Teil-MUX der Variante zählen\n- Kosten addieren\n\n**Beispiel:** 16:1 aus vier 4:1 + einem 4:1: $5 \\cdot 16 = 80$; einstufig: $K_{16} = 16 \\cdot 6 = 96$',
    },
    {
      term: 'Multiplexen von Bitvektoren',
      def: '- zwei $n$-Bit-Vektoren $x$, $y$ → **1** Adressbit\n- $n$ parallele 2:1-MUX mit gemeinsamem Select: $z_i = \\bar a x_i + a y_i$',
    },
    {
      term: 'Halbaddierer',
      ask: 'Gleichungen',
      def: '- addiert zwei Bits $a$, $b$\n- Summe $s = a \\oplus b$\n- Übertrag $c = ab$\n- Laufzeiten: $t_S = t_{XOR}$, $t_C = t_{AND}$',
    },
    {
      term: 'Volladdierer',
      img: 'schaltbilder/dt-volladdierer.svg',
      ask: 'Gleichungen',
      def: '- addiert $a$, $b$ und Übertrag $c_i$\n- **Propagate** $p = a \\oplus b$, **Generate** $g = ab$\n- $s = p \\oplus c_i = a \\oplus b \\oplus c_i$\n- $c_{i+1} = g + p\\,c_i$\n- Aufbau: Halbaddierer ($p$, $g$) + Black Box (XOR, AND, OR)',
      more: '- Black Box hat Eingänge $c_i, g, p$; $g = p = 1$ tritt nie auf → Don’t Care\n- Karnaugh mit Don’t Cares liefert $c_{i+1} = g + p c_i$\n- äquivalent: $c_{i+1} = ab + c_i(a \\oplus b)$ = Mehrheitsfunktion von $a, b, c_i$',
      moreLabel: 'Herleitung',
    },
    {
      term: 'Laufzeiten des Volladdierers',
      ask: 'Formeln',
      def: '- $t_{SVA}$ ($a,b \\to s$): $t_{XOR} + t_{XOR}$\n- $t_{CS}$ ($c_i \\to s$): $t_{XOR}$\n- $t_{CC}$ ($c_i \\to c_{i+1}$): $t_{AND} + t_{OR}$\n- $t_{abc}$ ($a,b \\to c_{i+1}$): über $g$ ($t_{AND} + t_{OR}$) oder über $p$ ($t_{XOR} + t_{AND} + t_{OR}$)',
      calc: '- Pfade im Gatterschaltbild verfolgen und Gatterzeiten addieren\n\n**Beispiel:** $t_{AND} = t_{OR} = 2\\,\\text{ns}$, $t_{XOR} = 3\\,\\text{ns}$: $t_{SVA} = 6\\,\\text{ns}$, $t_{CS} = 3\\,\\text{ns}$, $t_{CC} = 4\\,\\text{ns}$, $t_{abc} = 4\\,\\text{ns}$ (über $g$) bzw. $7\\,\\text{ns}$ (über $p$)',
    },
    {
      term: 'Ripple-Carry-Addierer',
      def: '- $N$ Volladdierer in Kette, Übertrag läuft von Stufe zu Stufe\n- einfach, aber langsam: Laufzeit wächst linear mit $N$\n- Carry-Kette wird unterbrochen, wo $p_i = 0$ (dann $c_{i+1} = g_i$)',
    },
    {
      term: 'Längster Pfad im Ripple-Carry-Addierer',
      ask: 'Formel',
      def: '- $t_{max} = t_{abc} + (N - 2)\\,t_{CC} + \\max(t_{CC}, t_{CS})$\n- Bedingungen: Stufe 0 erzeugt den Übertrag, alle mittleren Stufen leiten weiter ($p_i = 1$, $a_i \\ne b_i$), Übertrag wechselt tatsächlich den Pegel',
      calc: '- erste Stufe: $t_{abc}$\n- $N - 2$ mittlere Stufen: je $t_{CC}$\n- letzte Stufe: $\\max(t_{CC}, t_{CS})$\n\n**Beispiel:** $N = 8$, $t_{abc} = 3\\tau$, $t_{CC} = t_{CS} = 2\\tau$ → $t_{max} = 3\\tau + 6 \\cdot 2\\tau + 2\\tau = 17\\tau$',
    },
    {
      term: 'Gültigkeit des Additionsergebnisses',
      ask: 'Vorgehen',
      def: '- $p_i = a_i \\oplus b_i$ und $g_i = a_i b_i$ pro Stelle bestimmen\n- Kette nur über Stellen mit $p_i = 1$ verfolgen\n- an Stellen mit $p_i = 0$ ist $c_{i+1} = g_i$ schon nach $t_{abc}$ stabil',
      calc: '- $p$, $g$ tabellieren\n- längste zusammenhängende Kette mit $p_i = 1$ suchen\n\n**Beispiel:** $a = 0110$, $b = 0010$: $p = 0100$, $g = 0010$ → $g_1$ erzeugt Übertrag, Stelle 2 leitet weiter ($p_2 = 1$), Stelle 3 hat $p_3 = 0$ → Kette über 2 Stufen',
    },
    {
      term: 'Subtrahierer',
      def: '- $A - B = A + \\bar B + 1$ (Zweierkomplement)\n- $B$ über XOR mit Steuersignal invertieren, $c_{in} = 1$\n- ein Addierer für Addition und Subtraktion',
    },
    {
      term: 'Komparatoren',
      def: '- $A = B$: alle Bits gleich → NOR über alle $a_i \\oplus b_i$\n- $A \\ne B$: ODER über alle $a_i \\oplus b_i$\n- $A \\ge B$: invertiertes Vorzeichen-MSB von $A - B$',
    },
    {
      term: 'Logarithmischer Barrel Shifter',
      def: '- $m$ Stufen von 2:1-MUX, Stufe $i$ schiebt um $2^i$ oder nicht\n- maximale Verschiebung $2^m - 1$\n- Verzögerung unabhängig von der Schiebeweite',
      ex: 'Schieben um 5 = 101₂ → Stufe 0 (×1) und Stufe 2 (×4) aktiv',
    },
    {
      term: 'Parität',
      def: '- Paritätsbit = XOR aller Datenbits\n- gerade Parität: Anzahl Einsen inkl. Paritätsbit gerade\n- erkennt 1-Bit-Fehler, korrigiert sie nicht',
      ex: '1011 0010 → XOR = 0 (vier Einsen)',
    },

    { chapter: '4.3 Sequentielle Schaltwerke' },
    {
      term: 'Sequentielles Schaltwerk',
      def: '- Ausgang hängt von Eingängen **und** gespeichertem Zustand ab\n- Speicherelemente (Register) + kombinatorische Logik + Rückkopplung\n- synchron: Zustand ändert sich nur mit der Taktflanke',
    },
    {
      term: 'SR-Latch',
      img: 'schaltbilder/ct-rs-flipflop.svg',
      def: '- zwei rückgekoppelte NOR (bzw. NAND) Gatter\n- NOR: $S = 1$ setzt, $R = 1$ setzt zurück, $S = R = 0$ hält; $S = R = 1$ verboten\n- NAND-Variante: aktiv-low ($\\bar S = \\bar R = 0$ verboten)',
    },
    {
      term: 'Enable-Latch (D-Latch)',
      def: '- **pegelgesteuert**: solange $EN = 1$ ist das Latch transparent ($Q = D$)\n- bei $EN = 0$ wird der letzte Wert gehalten',
    },
    {
      term: 'D-Flip-Flop',
      def: '- **flankengesteuert**: übernimmt $D$ nur bei der (steigenden) Taktflanke\n- aus zwei Latches (Primary/Secondary) mit invertiertem Takt\n- Kenngrößen: $t_{setup}$, $t_{hold}$, $t_{c2q}$',
    },
    {
      term: 'Setup-, Hold- und Clock-to-Q-Zeit',
      def: '- $t_{setup}$: $D$ muss **vor** der Flanke so lange stabil sein\n- $t_{hold}$: $D$ muss **nach** der Flanke so lange stabil bleiben\n- $t_{c2q}$: Verzögerung von der Flanke bis $Q$ gültig\n- Verletzung → undefinierter (metastabiler) Ausgang',
    },
    {
      term: 'Setup-Bedingung',
      ask: 'Formel',
      def: '$T_{clk} \\ge t_{c2q} + t_{logic,max} + t_{setup}$\n- längster Pfad bestimmt die maximale Taktfrequenz $f_{max} = 1/T_{clk,min}$',
      calc: '- längsten Pfad zwischen zwei Registern suchen\n- $T_{min} = t_{c2q} + t_{logic,max} + t_{setup}$, $f_{max} = 1/T_{min}$\n\n**Beispiel:** $t_{c2q} = 1\\,\\text{ns}$, $t_{logic,max} = 6\\,\\text{ns}$, $t_{setup} = 1\\,\\text{ns}$ → $T_{min} = 8\\,\\text{ns}$, $f_{max} = 125\\,\\text{MHz}$',
    },
    {
      term: 'Hold-Bedingung',
      ask: 'Formel',
      def: '$t_{c2q} + t_{logic,min} \\ge t_{hold}$ (des empfangenden Registers)\n- unabhängig vom Takt → durch langsameren Takt **nicht** behebbar\n- Abhilfe: kürzeste Pfade verlängern (Dummy-Gatter, Puffer)',
      calc: '- kürzesten Pfad suchen\n- $t_{c2q} + t_{logic,min} \\ge t_{hold}$ prüfen\n\n**Beispiel:** $t_{c2q} = 0{,}5\\,\\text{ns}$, $t_{logic,min} = 1\\,\\text{ns}$, $t_{hold} = 2\\,\\text{ns}$ → $1{,}5 < 2$ verletzt → mindestens $0{,}5\\,\\text{ns}$ Verzögerung (z. B. zwei Inverter) einfügen',
    },
    {
      term: 'Zulässiger Bereich einer Verzögerung zwischen zwei FF',
      ask: 'Vorgehen',
      def: '- Setup liefert Obergrenze: $\\tau \\le T_{clk} - t_{c2q} - t_{setup}$\n- Hold liefert Untergrenze: $\\tau \\ge t_{hold} - t_{c2q}$',
      calc: '- beide Bedingungen nach $\\tau$ umstellen\n\n**Beispiel:** $f = 100\\,\\text{MHz}$ ($T = 10\\,\\text{ns}$), $t_{c2q} = 1\\,\\text{ns}$, $t_{setup} = 1\\,\\text{ns}$, $t_{hold} = 1{,}5\\,\\text{ns}$ → $0{,}5\\,\\text{ns} \\le \\tau \\le 8\\,\\text{ns}$',
    },
    {
      term: 'Latenz und Durchsatz',
      def: '- **Latenz:** Zeit vom Eingang bis zum Ergebnis (Anzahl Takte $\\cdot T_{clk}$)\n- **Durchsatz:** Ergebnisse pro Zeit (bei 1 Ergebnis/Takt: $f_{clk}$)',
    },
    {
      term: 'Pipelining (Fließbandverarbeitung)',
      def: '- lange Logik durch Register in $k$ Stufen teilen\n- Takt bis ca. $k$-mal schneller → Durchsatz bis $k$-fach\n- Latenz gleich oder etwas größer (Registerzeiten)\n- Fläche: nur zusätzliche Register\n- Stufen möglichst gleich lang, Hold-Zeiten beachten',
      calc: '- längsten Pfad möglichst mittig teilen\n- $T = t_{c2q} + t_{stufe,max} + t_{setup}$\n\n**Beispiel:** Logik $12\\,\\text{ns}$, $t_{c2q} + t_{setup} = 2\\,\\text{ns}$: ohne Pipeline $T = 14\\,\\text{ns}$; zwei Stufen à $6\\,\\text{ns}$: $T = 8\\,\\text{ns}$, Latenz $16\\,\\text{ns}$, Durchsatz $125$ statt $71$ Mio./s',
    },
    {
      term: 'Parallele Verarbeitungseinheiten',
      def: '- $k$ Kopien der Logik, Eingänge abwechselnd verteilt (Demux/MUX)\n- Durchsatz bis $k$-fach, Latenz unverändert\n- Fläche mehr als $k$-fach (zusätzliche Verteil-/Sammellogik)\n- Takt der Einheiten unverändert',
    },
    {
      term: 'Endlicher Automat (FSM)',
      ask: 'Definition',
      def: '6-Tupel $(I, O, S, R, f, g)$\n- $I$: Eingaben, $O$: Ausgaben, $S$: Zustände, $R$: Anfangszustand\n- $f$: Zustandsübergangsfunktion $S\' = f(I, S)$\n- $g$: Ausgabefunktion',
    },
    {
      term: 'Moore- vs. Mealy-Automat',
      def: '- **Moore:** $Z = g(S)$, Ausgang hängt nur vom Zustand ab → synchron, einen Takt später\n- **Mealy:** $Z = g(A, S)$, Ausgang hängt auch direkt vom Eingang ab → reagiert sofort, meist weniger Zustände, aber Eingangsstörungen schlagen auf den Ausgang durch',
    },
    {
      term: 'Entwurf einer FSM',
      ask: 'Vorgehen',
      def: '- Zustandsdiagramm zeichnen (Zustände + Übergänge mit Eingaben)\n- Zustände codieren: $\\lceil \\log_2 |S| \\rceil$ Flip-Flops\n- Zustandsübergangstabelle $S, A \\to S\', Z$\n- $f$ und $g$ minimieren (Karnaugh, unbenutzte Codes = Don’t Care)\n- Gatterschaltbild mit Registern',
      calc: '- Zustände festlegen\n- Codierung wählen, Tabelle, minimieren\n\n**Beispiel (Moore, erkennt „11“):** $S_0$ (keine 1), $S_1$ (eine 1), $S_2$ (11 erkannt, $Z = 1$); Codierung $S_0 = 00$, $S_1 = 01$, $S_2 = 10$; bei $A = 0$ immer nach $S_0$\n- $s_1\' = A(s_1 + s_0)$, $s_0\' = A \\bar s_1 \\bar s_0$, $Z = s_1$',
    },
    {
      term: 'Sequenzerkennung als Mealy-Automat',
      def: '- Ausgang direkt aus letztem Zustand + aktuellem Eingang\n- braucht einen Zustand weniger als Moore\n- Ergebnis kommt einen Takt früher (noch im selben Takt wie das letzte Bit)',
      calc: '- Zustände = bisher erkannter Präfix (ohne „ganz erkannt“-Zustand)\n\n**Beispiel (erkennt „11“):** $S_0$, $S_1$ (letztes Bit war 1), ein Flip-Flop $s$: $s\' = A$, $Z = A \\cdot s$',
    },
    {
      term: 'Block Parity',
      def: '- Block aus z. B. 8 Datenworten\n- Parität je Zeile (Wort) und je Spalte (Bitposition)\n- 1-Bit-Fehler: Zeilen- und Spaltenparität zeigen auf das Bit → **korrigierbar**',
    },
    {
      term: 'Daten- und Kontrollpfad',
      def: '- **Datenpfad:** verarbeitet die Daten (Register, ALU, MUX)\n- **Kontrollpfad:** FSM, steuert den Datenpfad über Steuersignale\n- Trennung erleichtert Entwurf und Verifikation',
    },
    {
      term: 'Register und Schieberegister',
      def: '- **Register:** $n$ D-Flip-Flops mit gemeinsamem Takt, speichert ein $n$-Bit-Wort\n- **Schieberegister:** FF in Kette, schiebt pro Takt eine Stelle → seriell ↔ parallel wandeln',
    },

    { chapter: '5 Speicher' },
    {
      term: 'Speicherarten',
      def: '- **ROM:** nur lesen, nicht flüchtig\n- **Flash/EEPROM:** elektrisch löschbar, nicht flüchtig\n- **RAM:** schreib-/lesbar, flüchtig: SRAM, DRAM\n- **nicht wahlfrei:** FIFO, LIFO (Stack), CAM, Schieberegister',
    },
    {
      term: 'Kenngrößen von Speichern',
      def: '- **Kapazität** (Bit), Organisation $N \\times w$ (Worte × Wortbreite)\n- **Latenz:** Zeit von Anfrage bis Daten\n- **Zykluszeit:** Mindestabstand zweier Zugriffe\n- **Bandbreite:** Daten pro Zeit\n- synchron (mit Takt) oder asynchron',
    },
    {
      term: 'Adressleitungen',
      ask: 'Formel',
      def: '- $N$ Worte → $L = \\lceil \\log_2 N \\rceil$ Adressleitungen\n- Array-Aufbau: Zeilendecoder (Wortleitungen) + Spaltendecoder/MUX (Bitleitungen)',
      calc: '- Anzahl Worte bestimmen\n- $L = \\log_2 N$\n\n**Beispiel:** $4\\,\\text{M} \\times 8$: $N = 4 \\cdot 2^{20} = 2^{22}$ → 22 Adressleitungen',
    },
    {
      term: 'Speicherbausteine kombinieren',
      ask: 'Vorgehen',
      def: '- **Wortbreite** des Prozessors / Breite eines Bausteins → Bausteine nebeneinander (parallel)\n- **Kapazität** / Kapazität einer Bausteinreihe → Anzahl Reihen\n- Adressleitungen aus der Anzahl Worte',
      calc: '- Bausteine pro Wort $= w_{CPU}/w_{Chip}$\n- Gesamtzahl $=$ Gesamtkapazität / Chipkapazität\n\n**Beispiel:** 32-Bit-Prozessor, Bausteine $4\\,\\text{M} \\times 4$ (16 Mbit): mindestens $32/4 = 8$ Bausteine → $4\\,\\text{M} \\times 32 = 16\\,\\text{MByte}$, 22 Adressleitungen',
    },
    {
      term: 'Zeilen- und Spaltenadressierung (DRAM)',
      def: '- Adresse wird in Zeilen- und Spaltenadresse geteilt, zeitlich nacheinander über dieselben Pins (Multiplexing, RAS/CAS)\n- sinnvoll: möglichst quadratisches Feld, z. B. 22 Bit → 11 + 11\n- **Burst:** $2^K$ aufeinanderfolgende Worte aus einer geöffneten Zeile',
    },
    {
      term: '1T-DRAM-Zelle',
      img: 'schaltbilder/dt-dram-zelle.svg',
      def: '- 1 Transistor + 1 Kondensator $C_S$, Ladung speichert das Bit\n- Wortleitung öffnet den Transistor, Bitleitung liest/schreibt\n- Lesen ist **zerstörend** → Leseverstärker schreibt zurück\n- Leckströme → regelmäßiger **Refresh** nötig\n- sehr hohe Dichte',
    },
    {
      term: 'DRAM-Lesesignal',
      ask: 'Formel',
      def: '- Bitleitung auf $V_{DD}/2$ vorgeladen, dann Ladungsausgleich mit $C_S$\n- $\\Delta V = \\pm \\frac{V_{DD}}{2} \\cdot \\frac{C_S}{C_S + C_{BL}}$\n- $C_{BL} \\gg C_S$ → kleiner Hub, Leseverstärker nötig',
      calc: '- Ladungserhaltung: $C_S V_S + C_{BL} V_{DD}/2 = (C_S + C_{BL}) V_{end}$\n- sicher lesbar, wenn $\\Delta V \\ge \\Delta V_{min} + V_{\\text{stör}}$\n- umgestellt: $C_{BL}/C_S \\le \\frac{V_{DD}}{2(\\Delta V_{min} + V_{\\text{stör}})} - 1$\n\n**Beispiel:** $V_{DD} = 3\\,\\text{V}$, $\\Delta V_{min} = 40\\,\\text{mV}$, $V_{\\text{stör}} = 110\\,\\text{mV}$: $C_{BL}/C_S \\le 1{,}5/0{,}15 - 1 = 9$',
    },
    {
      term: 'Leseverstärker',
      def: '- zwei rückgekoppelte Inverter (wie ein Latch) zwischen $BL$ und $\\overline{BL}$\n- Phasen: Ausgleich (beide auf $V_{DD}/2$) → Wortleitung aktiv → Pull-Down → Pull-Up\n- verstärkt $V_{DD}/2 \\pm \\Delta V$ auf volle Pegel und frischt die Zelle auf\n- Verstärker in der Feldmitte → halbe Bitleitungskapazität',
    },
    {
      term: '6T-SRAM-Zelle',
      def: '- zwei rückgekoppelte Inverter (4 Transistoren) + 2 Zugriffstransistoren\n- statisch: kein Refresh, Lesen nicht zerstörend\n- schnell, aber groß → Cache',
    },
    {
      term: 'Flash-Zelle',
      def: '- MOSFET mit zusätzlichem **Floating Gate**\n- Ladung auf dem Floating Gate verschiebt $V_T$ → speichert das Bit\n- Programmieren: heiße Elektronen; Löschen: Fowler-Nordheim-Tunneln\n- nicht flüchtig',
    },
    {
      term: 'Speicherhierarchie',
      def: 'Register → Cache (SRAM) → Hauptspeicher (DRAM) → Festplatte/SSD\n- nach unten: größer, billiger pro Bit, langsamer',
    },
  ],
});
