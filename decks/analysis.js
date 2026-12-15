/* Lernset Analysis 1 (Skript Kapitel 1 Grundlagen, 2 Folgen und Reihen, 3 Funktionengrenzwerte und Stetigkeit, 4 Folgen und Reihen in C, Potenzreihen, 5 Differentialrechnung in R).
 * Format wie in decks.js: def (Stichpunkte pro Ding), more, calc (Rechenweg), img.
 */
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: 'analysis-1',
  name: 'Analysis1',
  color: 'rose',
  description: 'Kapitel 1–5: Mengen, Induktion, Zahlbereiche, Ungleichungen, Supremum, Summen, Binomialformel, Trigonometrie, komplexe Zahlen, Folgen, Grenzwerte, Reihen, Funktionsgrenzwerte, Stetigkeit, Folgen und Reihen in ℂ, komplexe Exponentialfunktion, Potenzreihen, Ableitung, Extremstellen, Mittelwertsatz, Monotonie, Krümmung, Umkehrfunktionen, Logarithmus, L’Hospital.',
  cards: [
    { chapter: '1.1 Mengen' },
    {
      term: 'Menge',
      def: 'Zusammenfassung bestimmter, wohlunterschiedener Objekte (Elemente).\n- $b \\in A$: $b$ ist Element von $A$\n- $g \\notin A$: $g$ ist kein Element von $A$',
    },
    {
      term: 'Leere Menge',
      def: '$\\emptyset$: die Menge, die kein Element enthält.',
    },
    {
      term: 'Teilmenge',
      def: '$B \\subset A$, wenn jedes Element von $B$ auch in $A$ liegt: $a \\in B \\Rightarrow a \\in A$.',
    },
    {
      term: 'Gleichheit von Mengen',
      def: '$A = B$, wenn $A \\subset B$ **und** $B \\subset A$.\n- die Reihenfolge der Elemente spielt keine Rolle',
      calc: 'Mengengleichheit beweisen:\n1. „$\\subset$“: beliebiges $x \\in A$ nehmen und $x \\in B$ folgern\n2. „$\\supset$“: beliebiges $x \\in B$ nehmen und $x \\in A$ folgern\n3. beide Inklusionen zusammen ergeben $A = B$',
    },
    {
      term: 'Mengenoperationen',
      def: '- **Durchschnitt** $$A \\cap B = \\{x \\mid x \\in A \\text{ und } x \\in B\\}$$\n- **Vereinigung** $$A \\cup B = \\{x \\mid x \\in A \\text{ oder } x \\in B\\}$$\n- **Komplement** $$A \\setminus B = \\{x \\mid x \\in A \\text{ und } x \\notin B\\}$$',
    },

    {
      term: 'Mengenoperationen',
      img: 'schaltbilder/an-mengenoperationen.svg',
      def: 'Durchschnitt, Vereinigung und Komplement als Mengendiagramm.',
    },

    {
      term: 'Rechenregeln für Mengen',
      def: '- **leere Menge:** $\\emptyset \\subset A$ für jede Menge $A$\n- **assoziativ:** $$(A \\cap B) \\cap C = A \\cap (B \\cap C),$$ ebenso für $\\cup$\n- **distributiv:** $$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$$\n- **distributiv:** $$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$$\n- **De Morgan:** $$A \\setminus (B \\cup C) = (A \\setminus B) \\cap (A \\setminus C)$$',
    },
    {
      term: 'Element vs. Teilmenge (Potenzmenge)',
      def: 'Potenzmenge $\\mathcal{P}(A) = \\{M \\mid M \\subset A\\}$ – die Menge aller Teilmengen.\n- $a \\in A$, aber $\\{a\\} \\subset A$ und $\\{a\\} \\in \\mathcal{P}(A)$\n- $a \\notin \\mathcal{P}(A)$ (ein Element ist keine Teilmenge)\n- $\\emptyset \\in \\mathcal{P}(A)$ und $\\emptyset \\subset \\mathcal{P}(A)$\n- $A \\in \\mathcal{P}(A)$',
    },

    { chapter: '1.2 Natürliche Zahlen und Induktion' },
    {
      term: 'Axiom',
      def: 'Unmittelbar einleuchtendes Prinzip, das nicht bewiesen wird. Alle anderen Aussagen einer Theorie werden darauf zurückgeführt.',
    },
    {
      term: 'Peano-Axiome',
      def: '- es gibt ein erstes Element $1 \\in \\mathbb{N}$\n- jedes $n$ hat genau einen Nachfolger $n + 1$\n- jede Zahl ist Nachfolger höchstens einer Zahl\n- 1 ist kein Nachfolger\n- Induktionsaxiom: $M \\subset \\mathbb{N}$ mit $1 \\in M$ und $n \\in M \\Rightarrow n + 1 \\in M$ ist ganz $\\mathbb{N}$',
    },
    {
      term: 'Rekursive Definition',
      def: 'Man definiert etwas für $n = 1$ und führt den Fall $n + 1$ auf $n$ zurück.\n\nBeispiel Fakultät: $1! = 1$, $$\\;(n + 1)! = n! \\cdot (n + 1)$$',
    },
    {
      term: 'Vollständige Induktion',
      def: 'Beweisverfahren für Aussagen über alle natürlichen Zahlen, beruht auf dem Induktionsaxiom.',
      calc: '- **Induktionsanfang:** Aussage für $n = 1$ (bzw. $n = 0$) prüfen\n- **Induktionsannahme:** Aussage gilt für ein $n$\n- **Induktionsschritt:** linke Seite für $n + 1$ hinschreiben, auf den Fall $n$ zurückführen, Annahme einsetzen, umformen bis zur rechten Seite für $n + 1$',
    },
    {
      term: 'Gaußsche Summenformel',
      def: '**In Worten:** Die Summe der ersten $n$ natürlichen Zahlen ist $n$ mal $(n + 1)$, geteilt durch 2.\n\n**Formal:** $$\\sum_{i=1}^{n} i = 1 + 2 + \\dots + n = \\frac{n(n + 1)}{2}$$ für alle $n \\in \\mathbb{N}$',
      calc: '1. Summe auf die Form $\\sum_{k=1}^{n} k$ bringen (Konstanten ausklammern, Startindex über Differenz)\n2. $\\frac{n(n + 1)}{2}$ einsetzen\n\n$$\\begin{aligned}\\sum_{k=11}^{20} k &= \\sum_{k=1}^{20} k - \\sum_{k=1}^{10} k\\\\ &= 210 - 55\\\\ &= 155\\end{aligned}$$',
    },
    {
      term: 'Geometrische Summenformel',
      def: '**In Worten:** Die Summe der Potenzen $q^0, q^1, \\dots, q^n$ ist für $q \\neq 1$ gleich $1 - q^{n+1}$ geteilt durch $1 - q$; für $q = 1$ ist sie $n + 1$.\n\n**Formal:** $$\\sum_{i=0}^{n} q^i = \\begin{cases} \\dfrac{1 - q^{n+1}}{1 - q}, & q \\neq 1 \\\\[4pt] n + 1, & q = 1 \\end{cases}$$',
      calc: '1. Startindex auf 0 bringen (Faktor ausklammern)\n2. $q$ und die Anzahl der Glieder ablesen\n3. $\\frac{1 - q^{n+1}}{1 - q}$ einsetzen\n\n- $\\sum_{k=0}^{5} 2^k = \\frac{1 - 2^6}{1 - 2} = 63$\n- $$\\begin{aligned}\\sum_{k=2}^{4} 3^k &= 3^2 \\sum_{k=0}^{2} 3^k\\\\ &= 9 \\cdot \\frac{1 - 27}{1 - 3}\\\\ &= 117\\end{aligned}$$',
    },
    {
      term: 'Ordnung auf ℕ',
      def: '- $m < n$, wenn es ein $k \\in \\mathbb{N}$ mit $n = m + k$ gibt\n- $m \\le n$, wenn $m < n$ oder $m = n$\n- Transitivität: $n \\le m$ und $m \\le k \\Rightarrow n \\le k$',
    },
    {
      term: 'ℕ₀',
      def: '$\\mathbb{N}_0 = \\{0\\} \\cup \\mathbb{N} = \\{0, 1, 2, \\ldots\\}$; Induktion beginnt dann bei $n = 0$.',
    },

    {
      term: 'Nützliche Summenformeln',
      def: '- $\\sum_{i=1}^{n} (2i - 1) = n^2$ (Summe der ersten $n$ ungeraden Zahlen)\n- $\\sum_{k=1}^{n} k \\cdot k! = (n + 1)! - 1$\n- $\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$\n- Fibonacci: $\\sum_{i=1}^{n} F_i^2 = F_n F_{n+1}$',
    },
    {
      term: 'Anzahl der Anordnungen',
      def: '$n$ verschiedene Elemente lassen sich auf $n! = 1 \\cdot 2 \\cdots n$ Arten anordnen.',
    },
    {
      term: 'Teilbarkeit per Induktion',
      def: 'Beweis, dass ein Ausdruck $A(n)$ für alle $n$ durch $m$ teilbar ist, z. B. $4^{2n+1} + 3^{n+2}$ durch 13.',
      calc: '- **Anfang:** $A(1)$ ausrechnen und durch $m$ teilen\n- **Schritt:** $A(n + 1)$ so umformen, dass $A(n)$ auftaucht: $$A(n + 1) = c \\cdot A(n) + (\\text{Rest})$$\n- zeigen, dass der Rest ein Vielfaches von $m$ ist\n- $A(n)$ teilbar (Annahme) + Rest teilbar → $A(n + 1)$ teilbar\n\n$4^{2n+3} + 3^{n+3} = 16 \\cdot (4^{2n+1} + 3^{n+2}) - 13 \\cdot 3^{n+2}$',
    },
    {
      term: 'Induktion bei zweistufiger Rekursion',
      def: 'Für Folgen wie $$x_n = -3x_{n-1} - 2x_{n-2}$$ hängt jedes Glied von **zwei** Vorgängern ab.',
      calc: '- **Anfang:** Formel für $n = 0$ **und** $n = 1$ prüfen\n- **Annahme:** Formel gilt für $n - 1$ und $n$\n- **Schritt:** $x_{n+1}$ per Rekursion durch $x_n$, $x_{n-1}$ ausdrücken, beide Formeln einsetzen, vereinfachen',
    },
    {
      term: 'Typischer Induktionsfehler',
      def: 'Der Induktionsschritt muss für **jedes** $n$ funktionieren – auch für den kleinsten.\n- Beispiel „alle Tiere sind Elefanten“: von $n = 1$ auf $n = 2$ überlappen „die ersten $n$“ und „die letzten $n$“ Tiere nicht\n- daher bricht die Kette schon bei $1 \\to 2$',
    },

    { chapter: '1.3–1.4 Ganze und rationale Zahlen' },
    {
      term: 'Ganze Zahlen',
      def: '$\\mathbb{Z} = \\mathbb{N}_0 \\cup \\{-n \\mid n \\in \\mathbb{N}\\}$.\n- Motivation: $a + x = b$ soll immer lösbar sein\n- Lösung $x = b - a$',
    },
    {
      term: 'Rationale Zahlen',
      def: '$\\mathbb{Q} = \\{\\frac{m}{n} \\mid m \\in \\mathbb{Z}, n \\in \\mathbb{N}\\}$, wobei $$\\frac{m_1}{n_1} = \\frac{m_2}{n_2} \\Leftrightarrow m_1 n_2 = m_2 n_1$$\n- Motivation: $a \\cdot x = b$ für $a \\neq 0$ lösbar\n- Darstellung $\\frac{m}{n}$ ist nicht eindeutig',
    },
    {
      term: 'Dezimaldarstellung rationaler Zahlen',
      def: '**In Worten:** Eine reelle Zahl ist genau dann rational, wenn ihre Dezimaldarstellung abbricht oder periodisch wird.\n\n**Formal:** $$x \\in \\mathbb{Q} \\;\\Leftrightarrow\\; x = \\pm\\, z{,}d_1 \\ldots d_k\\,\\overline{p_1 \\ldots p_\\ell}$$ (abbrechend = Periode $\\overline{0}$)\n- $\\frac{9}{8} = 1{,}125$\n- $\\frac{12}{33} = 0{,}\\overline{36}$',
      calc: 'Periodische Dezimalzahl in Bruch umwandeln:\n1. Vorperiode abspalten: $$0{,}25\\overline{54} = 0{,}25 + \\frac{1}{100} \\cdot 0{,}\\overline{54}$$\n2. Periode: $0{,}\\overline{b_1 \\ldots b_k} = \\frac{b_1 \\ldots b_k}{99 \\ldots 9}$ ($k$ Neunen)\n3. zusammenfassen und kürzen\n\n$0{,}\\overline{21} = \\frac{21}{99} = \\frac{7}{33}$',
    },
    {
      term: '√2 ist irrational',
      def: '**In Worten:** Die Wurzel aus 2 lässt sich nicht als Bruch zweier ganzer Zahlen schreiben.\n\n**Formal:** $$\\sqrt{2} \\notin \\mathbb{Q}$$ d. h. es gibt kein $m \\in \\mathbb{Z}$, $n \\in \\mathbb{N}$ mit $\\sqrt{2} = \\frac{m}{n}$.\n- Beweis per Widerspruch: Annahme $\\sqrt2 = \\frac{m}{n}$ mit teilerfremden $m, n$ → $m$ und $n$ sind beide gerade',
      calc: 'Widerspruchsbeweis:\n1. annehmen: $\\sqrt{2} = \\frac{m}{n}$ mit $m, n$ teilerfremd\n2. quadrieren: $m^2 = 2n^2$ → $m^2$ gerade → $m$ gerade, $m = 2p$\n3. einsetzen: $4p^2 = 2n^2$ → $n^2 = 2p^2$ → $n$ gerade\n4. $m$ und $n$ beide gerade → Widerspruch zur Teilerfremdheit',
    },
    {
      term: 'Widerspruchsbeweis',
      def: '- annehmen, das Gegenteil der Aussage gilt\n- daraus eine Aussage folgern, die sicher falsch ist\n- also stimmt die ursprüngliche Aussage',
    },

    {
      term: 'Irrationalität von Wurzeln',
      def: '**In Worten:** Die Wurzel aus einer Primzahl ist nie rational.\n\n**Formal:** $$p \\text{ Primzahl} \\;\\Rightarrow\\; \\sqrt{p} \\notin \\mathbb{Q}$$\n- z. B. $\\sqrt{7} \\notin \\mathbb{Q}$\n- Beweis wie bei $\\sqrt{2}$: aus $m^2 = p\\,n^2$ folgt $p \\mid m$, dann $p \\mid n$ → Widerspruch zur Teilerfremdheit',
    },
    {
      term: 'Summen rationaler und irrationaler Zahlen',
      def: '**In Worten:** Rational plus rational ist rational. Rational plus irrational ist immer irrational. Zwei irrationale Zahlen können eine rationale Summe haben.\n\n**Formal:**\n- $a, b \\in \\mathbb{Q} \\Rightarrow a + b \\in \\mathbb{Q}$\n- $a \\in \\mathbb{Q},\\ b \\in \\mathbb{R} \\setminus \\mathbb{Q} \\Rightarrow a + b \\in \\mathbb{R} \\setminus \\mathbb{Q}$ (Widerspruchsbeweis)\n- $a, b \\in \\mathbb{R} \\setminus \\mathbb{Q} \\not\\Rightarrow a + b \\notin \\mathbb{Q}$: $\\sqrt{2} + (-\\sqrt{2}) = 0$',
    },
    {
      term: 'Irrationalität über Primfaktoren',
      def: 'Gleichungen wie $10^x = 7$ haben keine rationale Lösung.\n- Annahme $x = \\frac{p}{q}$ → $10^p = 7^q$\n- links Primfaktoren 2 und 5, rechts nur 7 → Widerspruch (eindeutige Primfaktorzerlegung)',
    },

    { chapter: '1.5 Reelle Zahlen' },
    {
      term: 'Reelle Zahlen',
      def: 'Alle (auch nicht periodischen) Dezimalzahlen: $\\mathbb{R}$. Zahlengerade ohne Lücken (Vollständigkeitsaxiom).\n- irrationale Zahlen: $\\mathbb{R} \\setminus \\mathbb{Q}$',
    },
    {
      term: 'n-te Wurzel',
      def: 'Für $a \\ge 0$: $\\sqrt[n]{a}$ ist die eindeutige Lösung $x \\ge 0$ von $x^n = a$.\n- für ungerades $n$ und $a < 0$: $\\sqrt[n]{a} = -\\sqrt[n]{-a}$',
    },
    {
      term: 'Betrag',
      def: '$$|a| = \\sqrt{a^2} = \\begin{cases} a, & a \\ge 0 \\\\ -a, & a < 0 \\end{cases}$$\n- $|a - b|$ = Abstand von $a$ und $b$\n- $|ab| = |a|\\,|b|$\n- Dreiecksungleichung: $|a + b| \\le |a| + |b|$',
    },
    {
      term: 'Regeln für Ungleichungen',
      def: '- genau eins: $x < y$, $x = y$ oder $y < x$\n- Transitivität: $x < y$, $y < z \\Rightarrow x < z$\n- $x < y \\Rightarrow x + z < y + z$\n- $x < y$, $z > 0 \\Rightarrow xz < yz$ (bei $z < 0$ dreht sich das Zeichen um!)',
    },
    {
      term: 'Intervalle',
      def: '- **abgeschlossen** $[a, b]$: $a \\le x \\le b$\n- **offen** $(a, b)$: $a < x < b$\n- **halboffen** $[a, b)$, $(a, b]$\n- **unbeschränkt** $[a, +\\infty)$, $(-\\infty, a)$, …',
    },
    {
      term: 'Lineare Ungleichung',
      def: 'Ungleichung wie $3x - 7 \\le x + 2$.',
      calc: '1. auf beiden Seiten dasselbe addieren, bis $x$ allein steht\n2. durch den Faktor vor $x$ teilen (negativ → Zeichen umdrehen)\n3. Lösungsmenge als Intervall angeben\n\n$3x - 7 \\le x + 2 \\Leftrightarrow 2x \\le 9 \\Leftrightarrow x \\le 4{,}5$ → $(-\\infty, 4{,}5]$',
    },
    {
      term: 'Quadratische Ungleichung',
      def: 'Ungleichung wie $x^2 - 4x + 3 > 0$.',
      calc: '1. Nullstellen bestimmen, in Linearfaktoren zerlegen: $(x - 1)(x - 3) > 0$\n2. Produkt > 0 ⇔ beide Faktoren positiv **oder** beide negativ\n3. Fälle auswerten: $x > 3$ oder $x < 1$\n4. Lösungsmenge $(-\\infty, 1) \\cup (3, \\infty)$',
    },
    {
      term: 'Bruchungleichung',
      def: 'Ungleichung mit $x$ im Nenner, z. B. $\\frac{1}{x} \\le \\frac{1}{x + 2}$. Nicht einfach mit dem Nenner multiplizieren (Vorzeichen unbekannt)!',
      calc: '1. alles auf eine Seite bringen\n2. auf den Hauptnenner bringen\n3. Vorzeichen von Zähler und Nenner untersuchen (Nenner $\\neq 0$!)\n4. wie quadratische Ungleichung lösen\n\nBeispiel: $$\\frac{2}{x(x + 2)} \\le 0 \\Leftrightarrow x(x + 2) < 0$$ → $(-2, 0)$',
    },
    {
      term: 'Betragsungleichung',
      def: 'Ungleichung mit Beträgen, z. B. $$|x - 1| + \\frac{1}{|x - 1|} \\le |x + 1|$$',
      calc: '1. Definitionslücken ausschließen\n2. mit positiven Beträgen multiplizieren (erlaubt, da $> 0$)\n3. Fallunterscheidung: Ausdruck im Betrag $\\ge 0$ bzw. $< 0$\n4. jeden Fall lösen, mit seiner Bedingung schneiden\n5. Lösungsmengen der Fälle vereinigen',
    },
    {
      term: 'Beschränkte Menge',
      def: '- **nach oben beschränkt:** es gibt $b$ mit $x \\le b$ für alle $x \\in M$ ($b$: obere Schranke)\n- **nach unten beschränkt:** es gibt $a$ mit $x \\ge a$ für alle $x \\in M$ ($a$: untere Schranke)\n- **beschränkt:** beides',
    },
    {
      term: 'Supremum und Maximum',
      def: '- **Supremum** $\\sup M$: kleinste obere Schranke (existiert für jede nach oben beschränkte Menge)\n- **Maximum:** $\\max M = \\sup M$, falls $\\sup M \\in M$',
    },
    {
      term: 'Infimum und Minimum',
      def: '- **Infimum** $\\inf M$: größte untere Schranke\n- **Minimum:** $\\min M = \\inf M$, falls $\\inf M \\in M$',
      calc: 'Sup/Inf bestimmen:\n1. Kandidaten raten (Intervallgrenzen, Grenzwerte)\n2. prüfen, dass es eine Schranke ist\n3. zeigen, dass keine kleinere obere (größere untere) Schranke existiert, z. B. per Widerspruch\n4. liegt der Wert in $M$ → auch Max bzw. Min\n\n$M = \\{\\frac{1}{n}\\}$: $\\max = \\sup = 1$, $\\inf = 0$, kein Minimum',
    },

    {
      term: 'Umgekehrte Dreiecksungleichung',
      def: '**In Worten:** Der Abstand der Beträge zweier Zahlen ist höchstens so groß wie der Abstand der Zahlen selbst.\n\n**Formal:** $$\\big||x| - |y|\\big| \\le |x - y| \\quad \\text{für alle } x, y \\in \\mathbb{R}$$\n- falsch ist dagegen $|x - y| \\le |x| - |y|$\n- und im Allgemeinen $|x - y| \\neq \\big||x| - |y|\\big|$',
    },
    {
      term: 'Quadrat-Trick für Ungleichungen',
      def: 'Viele Ungleichungen folgen aus $(a - b)^2 \\ge 0$:\n- $a^2 + b^2 \\ge 2ab$\n- $(a + b)^2 \\ge 4ab$, also $\\frac{a + b}{2} \\ge \\sqrt{ab}$ für $a, b \\ge 0$\n- Gleichheit genau für $a = b$\n\nBeispiel Widerstände: $R_h = R_1 + R_2 \\ge 4 R_p$.',
    },
    {
      term: 'Gleichung mit mehreren Beträgen',
      def: 'Gleichung wie $$|x + 1| + |5x - 2| = 6$$',
      calc: '1. Nullstellen aller Betragsinhalte bestimmen ($x = -1$, $x = \\frac25$)\n2. Zahlengerade in Bereiche zwischen diesen Stellen teilen\n3. in jedem Bereich die Beträge ohne Betrag (mit passendem Vorzeichen) schreiben\n4. Gleichung lösen, Lösung nur behalten, wenn sie im Bereich liegt',
    },

    { chapter: '1.6 Summen, Produkte, Binomialformel' },
    {
      term: 'Summen- und Produktzeichen',
      def: '- $\\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \\dots + a_n$\n- $\\prod_{k=m}^{n} a_k = a_m \\cdot a_{m+1} \\cdots a_n$\n\n$k$ heißt laufender Index.',
    },
    {
      term: 'Rechenregeln für Summen',
      def: '- **linear:** $$\\sum (c a_k + d b_k) = c \\sum a_k + d \\sum b_k$$\n- **Indexumbenennung:** $\\sum_k a_k = \\sum_i a_i$\n- **Indexverschiebung:** $\\sum_{k=m}^{n} a_k = \\sum_{i=0}^{n-m} a_{m+i}$\n- **Produkt:** $$\\left(\\sum a_k\\right)\\left(\\sum b_j\\right) = \\sum_k \\sum_j a_k b_j$$',
    },
    {
      term: 'Spezielle Summen und Produkte',
      def: '- $\\sum_{k=1}^{n} c = nc$, $\\;\\prod_{k=1}^{n} c = c^n$\n- $\\prod_{k=1}^{n} k = n!$, $\\;0! = 1$\n- $\\prod_{k=0}^{n} q^k = q^{n(n+1)/2}$',
    },
    {
      term: 'Binomialkoeffizient',
      def: '$$\\binom{n}{k} = \\frac{n!}{k!\\,(n - k)!}$$\n- Symmetrie: $\\binom{n}{k} = \\binom{n}{n - k}$\n- Rekursion: $\\binom{n+1}{k} = \\binom{n}{k} + \\binom{n}{k-1}$, $\\;\\binom{n}{0} = \\binom{n}{n} = 1$',
      calc: '- **direkt:** $\\frac{n!}{k!(n-k)!}$ – gemeinsame Faktoren vorher kürzen\n- **Pascalsches Dreieck:** Ränder 1, jede Zahl = Summe der beiden darüber; Zeile $n$, Position $k$\n\n$\\binom{4}{2} = \\frac{4 \\cdot 3}{2 \\cdot 1} = 6$',
    },
    {
      term: 'Binomische Formel',
      def: '**In Worten:** Multipliziert man $(a + b)^n$ aus, erhält man alle Produkte $a^k b^{n-k}$, jeweils mit dem Binomialkoeffizienten $\\binom{n}{k}$ als Vorfaktor.\n\n**Formal:** $$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k} \\quad \\text{für } n \\in \\mathbb{N}_0$$ $n + 1$ Summanden, Exponentensumme jeweils $n$.',
      calc: '1. Zeile $n$ des Pascalschen Dreiecks als Koeffizienten aufschreiben\n2. Exponent von $a$ steigt von 0 bis $n$, von $b$ fällt er von $n$ bis 0\n3. Summanden addieren\n\n$(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4$',
    },

    { chapter: '1.7 Trigonometrische Funktionen' },
    {
      term: 'Bogenmaß',
      def: 'Winkel als Bogenlänge auf dem Einheitskreis; voller Kreis $= 2\\pi$.',
      calc: 'Grad → Bogenmaß: $x = \\frac{\\pi}{180} \\alpha$\n\nBogenmaß → Grad: $\\alpha = \\frac{180}{\\pi} x$\n\n$90° = \\frac{\\pi}{2}$, $60° = \\frac{\\pi}{3}$',
    },
    {
      term: 'Sinus und Kosinus',
      def: 'Der Punkt auf dem Einheitskreis zur Bogenlänge $x$ hat die Koordinaten $(\\cos x, \\sin x)$.\n- $-1 \\le \\sin x, \\cos x \\le 1$\n- $\\cos$ gerade, $\\sin$ ungerade\n- $\\cos^2 x + \\sin^2 x = 1$\n- $2\\pi$-periodisch',
    },
    {
      term: 'Wichtige Sinus-/Kosinuswerte',
      def: '- $x = 0$: $\\cos = 1$, $\\sin = 0$\n- $x = \\frac{\\pi}{6}$: $\\cos = \\frac{\\sqrt{3}}{2}$, $\\sin = \\frac{1}{2}$\n- $x = \\frac{\\pi}{4}$: $\\cos = \\sin = \\frac{\\sqrt{2}}{2}$\n- $x = \\frac{\\pi}{3}$: $\\cos = \\frac{1}{2}$, $\\sin = \\frac{\\sqrt{3}}{2}$\n- $x = \\frac{\\pi}{2}$: $\\cos = 0$, $\\sin = 1$',
    },
    {
      term: 'Nullstellen von Sinus und Kosinus',
      def: '- $\\sin x = 0 \\Leftrightarrow x = \\pi k$, $k \\in \\mathbb{Z}$\n- $\\cos x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + \\pi k$, $k \\in \\mathbb{Z}$',
    },
    {
      term: 'Additionstheorem',
      def: '**In Worten:** Kosinus und Sinus einer Winkelsumme lassen sich durch Sinus und Kosinus der einzelnen Winkel ausdrücken.\n\n**Formal:** Für alle $x, y \\in \\mathbb{R}$:\n- $\\cos(x + y) = \\cos x \\cos y - \\sin x \\sin y$\n- $\\sin(x + y) = \\sin x \\cos y + \\cos x \\sin y$\n\nFolgt z. B.: $\\sin(x + \\frac{\\pi}{2}) = \\cos x$.',
      calc: '1. Winkel als Summe/Differenz bekannter Winkel schreiben\n2. Additionstheorem einsetzen\n3. bekannte Werte einsetzen\n\n$$\\begin{aligned}\\cos\\frac{5\\pi}{12} &= \\cos\\left(\\frac{\\pi}{4} + \\frac{\\pi}{6}\\right)\\\\ &= \\frac{\\sqrt2}{2}\\cdot\\frac{\\sqrt3}{2} - \\frac{\\sqrt2}{2}\\cdot\\frac12\\\\ &= \\frac{\\sqrt6 - \\sqrt2}{4}\\end{aligned}$$',
    },
    {
      term: 'Tangens und Kotangens',
      def: '- $\\tan x = \\frac{\\sin x}{\\cos x}$ für $x \\neq \\frac{\\pi}{2} + \\pi k$\n- $\\cot x = \\frac{\\cos x}{\\sin x}$ für $x \\neq \\pi k$\n\nBeide ungerade und $\\pi$-periodisch.',
    },
    {
      term: 'Arcussinus und Arcuscosinus',
      def: '- $\\arcsin: [-1, 1] \\to [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\;y = \\arcsin x \\Leftrightarrow \\sin y = x$\n- $\\arccos: [-1, 1] \\to [0, \\pi]$, $\\;y = \\arccos x \\Leftrightarrow \\cos y = x$',
    },
    {
      term: 'Trigonometrische Gleichung',
      def: 'Gleichung wie $\\sin x = a$ oder $\\cos x = a$ mit $|a| \\le 1$ – unendlich viele Lösungen wegen der Periodizität.',
      calc: '- **$\\sin x = a$:** $x = \\arcsin a + 2\\pi k$ und $$x = \\pi - \\arcsin a + 2\\pi k$$\n- **$\\cos x = a$:** $x = \\pm\\arccos a + 2\\pi k$\n\n$\\sin x = \\frac12$: $x = \\frac{\\pi}{6} + 2\\pi k$ oder $x = \\frac{5\\pi}{6} + 2\\pi k$',
    },

    {
      term: 'Sinus und Kosinus',
      img: 'schaltbilder/an-einheitskreis.svg',
      def: 'Einheitskreis: der Punkt zur Bogenlänge $x$ hat die Koordinaten $(\\cos x, \\sin x)$.',
    },

    {
      term: 'Doppelwinkel und Potenzreduktion',
      def: '- $\\sin(2x) = 2\\sin x \\cos x$\n- $$\\begin{aligned}\\cos(2x) &= \\cos^2 x - \\sin^2 x\\\\ &= \\cos^4 x - \\sin^4 x\\end{aligned}$$\n- $\\sin^2 x = \\frac{1 - \\cos(2x)}{2}$\n- $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$',
    },
    {
      term: 'Produkt in Summe (Sinus/Kosinus)',
      def: '$$\\sin x \\cos y = \\tfrac{1}{2}\\sin(x - y) + \\tfrac{1}{2}\\sin(x + y)$$',
    },
    {
      term: 'Additionstheorem Tangens',
      def: '- $\\tan(x + y) = \\frac{\\tan x + \\tan y}{1 - \\tan x \\tan y}$\n- $\\tan x + \\tan y = \\frac{\\sin(x + y)}{\\cos x \\cos y}$',
    },
    {
      term: 'Halbwinkelformeln mit Tangens',
      def: 'Mit $t = \\tan\\frac{x}{2}$ (für $x \\in (-\\pi, \\pi)$):\n- $\\cos x = \\frac{1 - t^2}{1 + t^2}$\n- $\\sin x = \\frac{2t}{1 + t^2}$',
    },
    {
      term: 'Verkettung mit Arcusfunktionen',
      def: '- $\\cos(\\arcsin x) = \\sqrt{1 - x^2}$ für $x \\in [-1, 1]$\n- $\\sin(\\arctan x) = \\frac{x}{\\sqrt{1 + x^2}}$ für $x \\in \\mathbb{R}$\n\nIdee: $\\sin^2 + \\cos^2 = 1$ und das Vorzeichen über den Wertebereich der Arcusfunktion festlegen.',
    },
    {
      term: 'Trigonometrische Gleichung per Substitution',
      def: 'Gleichung wie $5\\sin x - 2\\cos^2 x = 1$.',
      calc: '1. mit $\\cos^2 x = 1 - \\sin^2 x$ alles durch **eine** Funktion ausdrücken\n2. substituieren $s = \\sin x$ → quadratische Gleichung $2s^2 + 5s - 3 = 0$\n3. nur Lösungen mit $|s| \\le 1$ behalten ($s = \\frac12$)\n4. zurück: $x = \\arcsin s + 2\\pi k$ und $$x = \\pi - \\arcsin s + 2\\pi k$$',
    },
    {
      term: 'Trigonometrische Ungleichung',
      def: 'Ungleichung wie $\\sin(2x) \\le \\sqrt{3}\\sin x$.',
      calc: '1. Doppelwinkel einsetzen: $$2\\sin x\\cos x - \\sqrt3 \\sin x \\le 0$$\n2. ausklammern: $$\\sin x\\,(2\\cos x - \\sqrt3) \\le 0$$\n3. Vorzeichen beider Faktoren auf einer Periode $[0, 2\\pi)$ untersuchen\n4. Lösungsintervalle mit $+ 2\\pi k$ periodisch fortsetzen',
    },

    { chapter: '1.8 Komplexe Zahlen' },
    {
      term: 'Komplexe Zahlen',
      def: '$\\mathbb{C} = \\{a + bi \\mid a, b \\in \\mathbb{R}\\}$ mit der imaginären Einheit $i$, $i^2 = -1$.\n- Motivation: $x^2 + 1 = 0$ hat keine reelle Lösung\n- $\\mathbb{R} \\subset \\mathbb{C}$\n- keine Ordnung $<$ möglich',
    },
    {
      term: 'Rechnen mit komplexen Zahlen',
      def: '- **Addition:** $$(a + bi) + (c + di) = (a + c) + (b + d)i$$\n- **Multiplikation:** $$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$',
      calc: 'Multiplizieren: ausmultiplizieren wie Klammern, $i^2 = -1$ einsetzen, Real- und Imaginärteil sammeln.\n\n$$\\begin{aligned}(1 + 2i)(3 - i) &= 3 - i + 6i - 2i^2\\\\ &= 5 + 5i\\end{aligned}$$',
    },
    {
      term: 'Realteil, Imaginärteil, Konjugation, Betrag',
      def: 'Für $z = a + bi$:\n- $\\text{Re}(z) = a$\n- $\\text{Im}(z) = b$\n- $\\bar z = a - bi$\n- $|z| = \\sqrt{a^2 + b^2}$, $\\;z \\bar z = |z|^2$',
      calc: '$z = 3 - 4i$:\n1. $\\text{Re}(z) = 3$\n2. $\\text{Im}(z) = -4$ (reell, ohne $i$!)\n3. $\\bar z = 3 + 4i$\n4. $|z| = \\sqrt{9 + 16} = 5$, $\\;z\\bar z = 25 = |z|^2$',
    },
    {
      term: 'Division komplexer Zahlen',
      def: '$$\\frac{z}{w} = \\frac{z \\bar w}{|w|^2} = \\frac{ac + bd}{c^2 + d^2} + \\frac{bc - ad}{c^2 + d^2}\\,i$$',
      calc: '1. Zähler und Nenner mit $\\bar w$ (konjugierter Nenner) erweitern\n2. Nenner wird reell: $w \\bar w = c^2 + d^2$\n3. Zähler ausmultiplizieren\n4. in Real- und Imaginärteil aufteilen',
    },
    {
      term: 'Fundamentalsatz der Algebra',
      def: '**In Worten:** Jedes nicht konstante Polynom hat in $\\mathbb{C}$ eine Nullstelle. Daher zerfällt ein Polynom vom Grad $n$ in $n$ Linearfaktoren.\n\n**Formal:** Für $p(z) = \\sum_{k=0}^{n} a_k z^k$ mit $n \\ge 1$, $a_n \\neq 0$: $$\\begin{aligned}\\exists\\, z_0 \\in \\mathbb{C}: p(z_0) &= 0, \\qquad p(z)\\\\ &= a_n \\prod_{k=1}^{n}(z - z_k)\\end{aligned}$$\n- $l$-fache Nullstelle: kommt $l$-mal unter den $z_k$ vor',
    },
    {
      term: 'Quadratische Gleichung',
      def: '$ax^2 + bx + c = 0$ hat in $\\mathbb{C}$ immer zwei (evtl. gleiche) Lösungen; Diskriminante $D = b^2 - 4ac$.',
      calc: '1. $D = b^2 - 4ac$ berechnen\n2. $D > 0$: $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$ (zwei reelle)\n3. $D = 0$: $x = -\\frac{b}{2a}$ (eine reelle)\n4. $D < 0$: $x_{1,2} = \\frac{-b \\pm i\\sqrt{-D}}{2a}$ (zwei komplex konjugierte)',
    },
    {
      term: 'Polardarstellung',
      def: '$z = r(\\cos\\varphi + i\\sin\\varphi) = r e^{i\\varphi}$\n- $r = |z|$: Betrag\n- $\\varphi = \\arg z \\in (-\\pi, \\pi]$: Argument (Winkel zur positiven reellen Achse)',
      calc: '- **kartesisch → polar:** $r = \\sqrt{x^2 + y^2}$; $\\varphi = \\arccos\\frac{x}{r}$ für $y \\ge 0$, $\\varphi = -\\arccos\\frac{x}{r}$ für $y < 0$\n- **polar → kartesisch:** $x = r\\cos\\varphi$, $y = r\\sin\\varphi$\n\n$1 + i = \\sqrt{2}\\,e^{i\\pi/4}$',
    },
    {
      term: 'Multiplikation in Polardarstellung',
      def: '- Beträge multiplizieren\n- Argumente addieren\n\n$z w = |z||w|\\,e^{i(\\varphi + \\psi)}$; $\\;\\frac{1}{z} = \\frac{1}{r} e^{-i\\varphi}$',
      calc: '1. beide Zahlen in Polardarstellung bringen\n2. Beträge multiplizieren (dividieren), Winkel addieren (subtrahieren)\n3. Winkel ggf. in $(-\\pi, \\pi]$ zurückholen\n\n$z = 2e^{i\\pi/6}$, $w = 3e^{i\\pi/3}$: $zw = 6e^{i\\pi/2} = 6i$, $\\;\\frac{z}{w} = \\frac23 e^{-i\\pi/6}$',
    },
    {
      term: 'Potenz einer komplexen Zahl',
      def: '**In Worten:** Eine komplexe Zahl in Polardarstellung potenziert man, indem man den Betrag potenziert und das Argument mit $n$ multipliziert (Formel von de Moivre).\n\n**Formal:** $$\\begin{aligned} &\\big(r(\\cos\\varphi + i\\sin\\varphi)\\big)^n \\\\ &= r^n\\big(\\cos(n\\varphi) + i\\sin(n\\varphi)\\big) \\end{aligned}$$ für alle $n \\in \\mathbb{N}$',
      calc: '1. in Polardarstellung umwandeln ($r$, $\\varphi$)\n2. $r^n$ berechnen und $n\\varphi$ bilden\n3. $\\cos(n\\varphi)$ und $\\sin(n\\varphi)$ auswerten\n\n$$\\begin{aligned}(1 + i)^{12} &= (\\sqrt{2})^{12}(\\cos 3\\pi + i\\sin 3\\pi)\\\\ &= -64\\end{aligned}$$',
    },

    {
      term: 'Polardarstellung',
      img: 'schaltbilder/an-polardarstellung.svg',
      def: '$z = x + iy$ mit Betrag $r = |z|$ und Argument $\\varphi$.',
    },

    {
      term: 'Einheitswurzeln',
      def: 'Die Lösungen von $z^n = 1$ in $\\mathbb{C}$: $$z_k = e^{2\\pi i k/n}, \\quad k = 0, 1, \\ldots, n - 1$$\n- liegen als regelmäßiges $n$-Eck auf dem Einheitskreis\n- ihre Summe ist 0 (für $n \\ge 2$), z. B. Drehstrom: $1 + e^{2\\pi i/3} + e^{4\\pi i/3} = 0$',
      calc: '1. $z_k = e^{2\\pi i k/n}$ für $k = 0, \\ldots, n - 1$ aufschreiben\n2. mit $\\cos$ und $\\sin$ in kartesische Form bringen\n3. liegen als regelmäßiges $n$-Eck auf dem Einheitskreis; Summe $= 0$ (für $n \\ge 2$)\n\n- $n = 4$: $1, i, -1, -i$\n- $n = 3$: $1$, $-\\frac12 + \\frac{\\sqrt3}{2}i$, $-\\frac12 - \\frac{\\sqrt3}{2}i$',
    },
    {
      term: 'Komplexe Gleichung mit Re und Im',
      def: 'Gleichung wie $$\\text{Re}(iz) + i\\,\\text{Im}(z) = \\bar z + 2i$$',
      calc: '1. $z = x + iy$ einsetzen\n2. beide Seiten in der Form $a + bi$ schreiben\n3. Realteile gleichsetzen und Imaginärteile gleichsetzen → zwei reelle Gleichungen\n4. nach $x$ und $y$ lösen',
    },
    {
      term: 'Komplexe Bruchgleichung',
      def: 'Gleichung mit $z$ im Nenner, z. B. mit Nenner $z^2 - (1 + i)z + i$.',
      calc: '1. Nenner faktorisieren: $$z^2 - (1 + i)z + i = (z - 1)(z - i)$$\n2. Definitionslücken notieren ($z \\neq 1$, $z \\neq i$)\n3. mit dem Hauptnenner multiplizieren\n4. entstehende Gleichung lösen, Lücken ausschließen',
    },
    {
      term: 'Betrag eines Quotienten',
      def: '$$\\left|\\frac{z}{w}\\right| = \\frac{|z|}{|w|}, \\qquad |z w| = |z|\\,|w|$$ Spart bei Ungleichungen wie $\\left|\\frac{a + 3i}{i - 1}\\right| > 1$ das Ausrechnen des Bruchs.',
      calc: '1. Beträge von Zähler und Nenner einzeln berechnen\n2. teilen – ohne vorher komplex zu dividieren\n\n$\\left|\\frac{3 + 4i}{1 - i}\\right| = \\frac{|3 + 4i|}{|1 - i|} = \\frac{5}{\\sqrt2}$',
    },

    { chapter: '2.1 Folgen und Grenzwert' },
    {
      term: 'Zahlenfolge',
      def: 'Abbildung $\\mathbb{N}_0 \\to \\mathbb{R}$, $n \\mapsto a_n$.\n- **explizit:** $a_n = f(n)$, z. B. $a_n = n^2$\n- **rekursiv:** $a_{n+1}$ aus Vorgängern, z. B. $a_0 = 1$, $a_{n+1} = a_n + 4$',
    },
    {
      term: 'Beschränkte Folge',
      def: 'Es gibt $K$ mit $|a_n| \\le K$ für alle $n$.\n- arithmetische Folge $a_{n+1} = a_n + d$: beschränkt nur für $d = 0$\n- geometrische Folge $a_{n+1} = q a_n$: beschränkt für $|q| \\le 1$',
    },
    {
      term: 'ε-Umgebung',
      def: 'Intervall $(a - \\varepsilon, a + \\varepsilon)$ um $a$ mit $\\varepsilon > 0$.',
    },
    {
      term: 'Grenzwert einer Folge',
      def: '$\\lim_{n\\to\\infty} a_n = a$, wenn es zu jedem $\\varepsilon > 0$ ein $N_\\varepsilon$ gibt mit $|a_n - a| < \\varepsilon$ für alle $n > N_\\varepsilon$ – ab einem Index liegen alle Glieder in jeder $\\varepsilon$-Umgebung.',
      calc: 'Grenzwert mit der Definition nachweisen:\n1. $\\varepsilon > 0$ beliebig vorgeben\n2. $|a_n - a| < \\varepsilon$ nach $n$ auflösen\n3. $N_\\varepsilon$ so wählen, dass es für $n > N_\\varepsilon$ gilt\n\n$a_n = \\frac{2}{n}$: $N_\\varepsilon > \\frac{2}{\\varepsilon}$ → $|a_n| < \\varepsilon$',
    },
    {
      term: 'Nullfolge',
      def: 'Folge mit Grenzwert 0.',
    },
    {
      term: 'Divergenz',
      def: '- **Konvergenz gegen $+\\infty$:** zu jedem $K \\in \\mathbb{R}$ gibt es $N_K$ mit $a_n > K$ für alle $n > N_K$ (analog $-\\infty$), z. B. $n^2$, $2^n$\n- **divergent:** die Folge besitzt keinen Grenzwert, z. B. $(-1)^n$\n- $\\pm\\infty$ sind keine Zahlen: solche Folgen sind unbeschränkt; unbeschränkte Folgen müssen aber nicht gegen $\\pm\\infty$ gehen',
    },
    {
      term: 'Eindeutigkeit und Beschränktheit',
      def: '**In Worten:** Eine konvergente Folge hat genau einen Grenzwert und ist beschränkt. Eine beschränkte Folge muss aber nicht konvergieren.\n\n**Formal:**\n- $a_n \\to a$ und $a_n \\to b$ $\\Rightarrow$ $a = b$\n- $(a_n)$ konvergent $\\Rightarrow$ $\\exists K\\ \\forall n: |a_n| \\le K$\n- Umkehrung falsch: $(-1)^n$ ist beschränkt, aber divergent',
    },

    {
      term: 'Grenzwert einer Folge',
      img: 'schaltbilder/an-epsilon-umgebung.svg',
      def: 'Ab dem Index $N_\\varepsilon$ liegen alle Folgenglieder im Streifen $(a - \\varepsilon, a + \\varepsilon)$.',
    },

    // Kriterien für Konvergenz, Divergenz und Grenzwert – Vorderseite: Name, Rückseite: Aussage + Anwendung
    {
      term: 'ε-N-Kriterium (Nachweis per Definition)',
      use: 'Grenzwert beweisen (wenn er schon vermutet ist)',
      def: '**In Worten:** Eine Folge konvergiert gegen $a$, wenn für jede noch so kleine Toleranz $\\varepsilon$ ab einem Index alle Glieder näher als $\\varepsilon$ an $a$ liegen.\n\n**Formal:** $$a_n \\to a \\;:\\Leftrightarrow\\; \\forall \\varepsilon > 0\\ \\exists N_\\varepsilon\\ \\forall n > N_\\varepsilon: |a_n - a| < \\varepsilon$$',
      calc: '**Anwendung:** nur, wenn der Grenzwert $a$ schon vermutet wird.\n1. $|a_n - a|$ vereinfachen bzw. nach oben abschätzen\n2. $< \\varepsilon$ nach $n$ auflösen → $N_\\varepsilon$ angeben\n\n$a_n = \\frac{n+1}{n}$: $|a_n - 1| = \\frac1n < \\varepsilon$ für $n > \\frac{1}{\\varepsilon}$ → $a_n \\to 1$',
    },
    {
      term: 'Grenzwertsätze (Rechenregeln) anwenden',
      use: 'Grenzwert berechnen',
      def: '**In Worten:** Summe, Differenz, Produkt, Quotient, Betrag und Wurzel konvergenter Folgen konvergieren gegen die entsprechende Verknüpfung der Grenzwerte (beim Quotienten muss der Grenzwert des Nenners $\\neq 0$ sein).\n\n**Formal:** Aus $a_n \\to a$ und $b_n \\to b$ folgt\n- $a_n \\pm b_n \\to a \\pm b$, $\\;a_n b_n \\to ab$\n- $\\frac{a_n}{b_n} \\to \\frac{a}{b}$, falls $b \\neq 0$\n- $|a_n| \\to |a|$, $\\;\\sqrt{a_n} \\to \\sqrt{a}$, falls $a_n \\ge 0$',
      calc: '**Anwendung:**\n1. Folge in bekannte Bausteine zerlegen: $\\frac1n \\to 0$, $q^n \\to 0$ ($|q| < 1$), $\\sqrt[n]{n} \\to 1$\n2. bei Brüchen die höchste Potenz im Nenner ausklammern\n3. Voraussetzung: **beide** Teilfolgen konvergieren; bei $\\infty - \\infty$, $0 \\cdot \\infty$, $\\frac{\\infty}{\\infty}$ erst umformen\n\n$\\frac{2n^2 + 1}{n^2 - n} = \\frac{2 + 1/n^2}{1 - 1/n} \\to 2$',
    },
    {
      term: 'Sandwich-Kriterium (Einschließungskriterium)',
      use: 'Grenzwert bestimmen durch Einschließen',
      def: '**In Worten:** Liegt eine Folge ab einem Index zwischen zwei Folgen mit demselben Grenzwert, hat sie auch diesen Grenzwert.\n\n**Formal:** $$\\begin{aligned} &a_n \\le c_n \\le b_n \\ (n \\ge N),\\ a_n, b_n \\to L \\\\ \\Rightarrow\\ &c_n \\to L \\end{aligned}$$',
      calc: '**Anwendung:** wenn $c_n$ zu kompliziert für die Grenzwertsätze ist (Wurzeln, $\\sin$, Summen).\n1. $c_n$ nach unten und oben durch einfachere Folgen abschätzen\n2. beide Schranken müssen **denselben** Grenzwert haben\n\n$c_n = \\sqrt[n]{2^n + 3^n}$: $$3 \\le c_n \\le \\sqrt[n]{2 \\cdot 3^n} = 3\\sqrt[n]{2} \\to 3$$ → $c_n \\to 3$',
    },
    {
      term: 'Vergleich mit einer Nullfolge',
      use: 'Grenzwert beweisen durch Abschätzen des Abstands',
      def: '**In Worten:** Ist der Abstand zu $a$ ab einem Index höchstens ein festes Vielfaches einer Nullfolge, konvergiert die Folge gegen $a$.\n\n**Formal:** $$\\begin{aligned} &|a_n - a| \\le C\\, b_n \\ (n \\ge N),\\ b_n \\to 0 \\\\ \\Rightarrow\\ &a_n \\to a \\end{aligned}$$ mit einer Konstanten $C > 0$.',
      calc: '**Anwendung:** einseitige Form des Sandwich-Kriteriums – nur der Abstand zum vermuteten Grenzwert muss nach oben abgeschätzt werden.\n\n$\\left|\\frac{n}{n+1} - 1\\right| = \\frac{1}{n+1} \\le \\frac1n \\to 0$ → $\\frac{n}{n+1} \\to 1$',
    },
    {
      term: 'Beschränkt mal Nullfolge (Kriterium)',
      use: 'Nullfolge zeigen (Faktor $\\sin n$, $(-1)^n$ …)',
      def: '**In Worten:** Das Produkt einer beschränkten Folge mit einer Nullfolge ist eine Nullfolge.\n\n**Formal:** $$|a_n| \\le K \\ \\forall n,\\quad b_n \\to 0 \\;\\Rightarrow\\; a_n b_n \\to 0$$ denn $|a_n b_n| \\le K\\,|b_n|$.',
      calc: '**Anwendung:** bei Faktoren wie $\\sin(n)$, $\\cos(n)$, $(-1)^n$, die selbst nicht konvergieren.\n\n$\\frac{\\sin n}{n} = \\sin n \\cdot \\frac1n \\to 0$',
    },
    {
      term: 'Bestimmte Divergenz durch Minorante',
      use: 'Divergenz gegen $\\pm\\infty$ zeigen',
      def: '**In Worten:** Liegt eine Folge ab einem Index oberhalb einer Folge, die gegen $+\\infty$ strebt, strebt sie selbst gegen $+\\infty$ (analog für $-\\infty$ mit $\\le$).\n\n**Formal:** $$\\begin{aligned} &a_n \\ge b_n \\ (n \\ge N),\\ b_n \\to +\\infty \\\\ \\Rightarrow\\ &a_n \\to +\\infty \\end{aligned}$$',
      calc: '**Anwendung:** $a_n$ nach unten durch eine einfachere, unbeschränkt wachsende Folge abschätzen (oft mit Bernoulli).\n\n$\\frac{n^2 + 1}{n} \\ge n \\to +\\infty$',
    },
    {
      term: 'Bernoulli-Abschätzung',
      use: 'Potenzen abschätzen (für Sandwich oder Minorante)',
      def: '**In Worten:** Die Potenz $(1 + x)^n$ ist mindestens so groß wie $1 + nx$, sofern $x \\ge -1$.\n\n**Formal:** $$(1 + x)^n \\ge 1 + nx \\quad \\text{für alle } x \\ge -1,\\ n \\in \\mathbb{N}$$',
      calc: '**Anwendung:** Potenzen $(1 + x)^n$ nach unten durch einen in $n$ linearen Ausdruck abschätzen – dann Minorante oder Sandwich.\n1. $q^n \\to \\infty$ für $q > 1$: $q = 1 + h$, $q^n \\ge 1 + nh \\to \\infty$\n2. $\\sqrt[n]{\\alpha} \\to 1$ für $\\alpha > 1$: $\\sqrt[n]{\\alpha} = 1 + h_n$ mit $h_n \\ge 0$, dann $\\alpha \\ge 1 + n h_n$, also $0 \\le h_n \\le \\frac{\\alpha - 1}{n} \\to 0$',
    },
    {
      term: 'Differenzen- und Quotiententest',
      use: 'Monotonie zeigen',
      def: '**In Worten:** Eine Folge ist monoton steigend, wenn jedes Glied mindestens so groß ist wie sein Vorgänger. Das prüft man über die Differenz oder, bei positiven Gliedern, über den Quotienten aufeinanderfolgender Glieder (fallend analog).\n\n**Formal:** $(a_n)$ monoton steigend\n- $\\Leftrightarrow$ $a_{n+1} - a_n \\ge 0$ für alle $n$\n- $\\Leftrightarrow$ $\\frac{a_{n+1}}{a_n} \\ge 1$ für alle $n$ (falls alle $a_n > 0$)',
      calc: '**Anwendung:**\n- **Differenz:** $a_{n+1} - a_n \\ge 0$ → steigend, $\\le 0$ → fallend\n- **Quotient** (nur bei $a_n > 0$): $\\frac{a_{n+1}}{a_n} \\ge 1$ → steigend, $\\le 1$ → fallend – lohnt sich bei Fakultäten und Potenzen\n- **rekursiv** $a_{n+1} = f(a_n)$ mit monoton steigendem $f$: aus $a_1 \\ge a_0$ folgt per Induktion $a_{n+1} \\ge a_n$\n\n$a_n = \\frac{2^n}{n!}$: $\\frac{a_{n+1}}{a_n} = \\frac{2}{n+1} \\le 1$ für $n \\ge 1$ → fallend ab $n = 1$',
    },
    {
      term: 'Monotoniekriterium anwenden',
      use: 'Konvergenz zeigen, ohne den Grenzwert zu kennen',
      def: '**In Worten:** Eine monotone und beschränkte Folge konvergiert (steigend: gegen das Supremum). Eine monotone, unbeschränkte Folge strebt gegen $\\pm\\infty$.\n\n**Formal:**\n- $(a_n)$ monoton steigend, $a_n \\le K \\ \\forall n$ $\\Rightarrow$ $a_n \\to \\sup_n a_n$\n- $(a_n)$ monoton fallend, $a_n \\ge K \\ \\forall n$ $\\Rightarrow$ $a_n \\to \\inf_n a_n$\n- $(a_n)$ monoton steigend und unbeschränkt $\\Rightarrow$ $a_n \\to +\\infty$',
      calc: '**Anwendung:** wenn der Grenzwert unbekannt ist (rekursive Folgen, Summen).\n1. Monotonie: $a_{n+1} - a_n$ oder $\\frac{a_{n+1}}{a_n}$ untersuchen\n2. Schranke angeben, oft per Induktion\n3. liefert nur Konvergenz, nicht den Wert\n\n$a_n = \\sum_{k=1}^{n} \\frac{1}{k^2}$: steigend, $$a_n \\le 1 + \\sum_{k=2}^{n} \\frac{1}{k(k-1)} = 2 - \\frac1n < 2$$ → konvergent',
    },
    {
      term: 'Fixpunktmethode (rekursive Folgen)',
      use: 'Grenzwert rekursiver Folgen berechnen',
      def: '**In Worten:** Konvergiert eine rekursive Folge $a_{n+1} = f(a_n)$ mit stetigem $f$, so ist ihr Grenzwert ein Fixpunkt von $f$.\n\n**Formal:** $$\\begin{aligned} &a_{n+1} = f(a_n),\\ f \\text{ stetig},\\ a_n \\to a \\\\ \\Rightarrow\\ &f(a) = a \\end{aligned}$$',
      calc: '**Anwendung:**\n- **zuerst** Konvergenz zeigen (meist Monotoniekriterium)\n- dann $a_n$ und $a_{n+1}$ durch $a$ ersetzen und $a = f(a)$ lösen\n- unpassende Lösungen ausschließen (Vorzeichen, Schranken)\n\n$a_0 = 0$, $a_{n+1} = \\sqrt{2 + a_n}$: steigend, $a_n < 2$ → konvergent; $a = \\sqrt{2 + a}$ → $a^2 - a - 2 = 0$ → $a = 2$ (da $a \\ge 0$)',
    },
    {
      term: 'Quotientenkriterium für Folgen',
      use: 'Nullfolge oder Divergenz zeigen',
      def: '**In Worten:** Ist der Betrag des Quotienten aufeinanderfolgender Glieder im Grenzwert kleiner als 1, ist die Folge eine Nullfolge; ist er größer als 1, wächst ihr Betrag über alle Grenzen.\n\n**Formal:** Für $a_n \\neq 0$ und $q = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$:\n- $q < 1 \\Rightarrow a_n \\to 0$\n- $q > 1 \\Rightarrow |a_n| \\to \\infty$, also divergent\n- $q = 1$: keine Aussage ($\\frac1n$, $1$, $n$)',
      calc: '**Anwendung:** bei Fakultäten und Potenzen $q^n$, $n^n$.\n\n$a_n = \\frac{n!}{n^n}$: $$\\frac{a_{n+1}}{a_n} = \\frac{1}{(1 + 1/n)^n} \\to \\frac1e < 1$$ → $a_n \\to 0$',
    },
    {
      term: 'Cauchy-Kriterium anwenden',
      use: 'Konvergenz oder Divergenz zeigen, ohne Grenzwert',
      def: '**In Worten:** Eine Folge konvergiert genau dann, wenn ihre Glieder ab einem Index beliebig nahe beieinander liegen.\n\n**Formal:** $$\\begin{aligned} &(a_n) \\text{ konvergent} \\\\ \\Leftrightarrow\\ &\\forall \\varepsilon > 0\\ \\exists N_\\varepsilon\\ \\forall m, n > N_\\varepsilon: \\\\ &|a_m - a_n| < \\varepsilon \\end{aligned}$$',
      calc: '**Anwendung:** Konvergenz ohne Kenntnis des Grenzwerts.\n- **Konvergenz:** z. B. $|a_{n+1} - a_n| \\le C q^n$ mit $0 < q < 1$ → mit geometrischer Summe ist $(a_n)$ Cauchy-Folge\n- **Divergenz:** Indizes $m, n$ beliebig groß finden mit $|a_m - a_n| \\ge c > 0$\n- Achtung: $|a_{n+1} - a_n| \\to 0$ allein reicht **nicht** ($\\sqrt n$)\n\n$s_n = \\sum_{k=1}^{n} \\frac1k$: $s_{2n} - s_n \\ge n \\cdot \\frac{1}{2n} = \\frac12$ → divergent',
    },
    {
      term: 'Teilfolgen-Kriterium',
      use: 'Divergenz zeigen',
      def: '**In Worten:** Konvergiert eine Folge gegen $a$, konvergiert auch jede ihrer Teilfolgen gegen $a$.\n\n**Formal:** $$a_n \\to a \\;\\Rightarrow\\; a_{n_k} \\to a \\ \\text{ für jede Teilfolge } (a_{n_k})$$',
      calc: '**Anwendung (Divergenz):** zwei Teilfolgen mit verschiedenen Grenzwerten finden, oder eine divergente Teilfolge.\n1. typisch: gerade und ungerade Indizes $a_{2n}$, $a_{2n+1}$\n2. umgekehrt: $a_{2n} \\to a$ **und** $a_{2n+1} \\to a$ ⇒ $a_n \\to a$\n\n$a_n = (-1)^n \\frac{n}{n+1}$: $a_{2n} \\to 1$, $a_{2n+1} \\to -1$ → divergent',
    },
    {
      term: 'Unbeschränkt ⇒ divergent',
      use: 'Divergenz zeigen',
      def: '**In Worten:** Jede konvergente Folge ist beschränkt. Umgekehrt gelesen: Eine unbeschränkte Folge hat keinen endlichen Grenzwert.\n\n**Formal:**\n- $(a_n)$ konvergent $\\Rightarrow$ $\\exists K\\ \\forall n: |a_n| \\le K$\n- Kontraposition: $(a_n)$ unbeschränkt $\\Rightarrow$ $(a_n)$ divergent',
      calc: '**Anwendung:** schneller Divergenztest – zeigen, dass $|a_n|$ jede Schranke überschreitet.\n- Umkehrung gilt **nicht**: $(-1)^n$ ist beschränkt und divergent\n\n$a_n = (-1)^n n$: $|a_n| = n$ unbeschränkt → divergent (auch nicht gegen $\\pm\\infty$)',
    },
    {
      term: 'Konvergenz einer Folge prüfen',
      use: 'Übersicht: welches Kriterium wofür',
      def: 'Übersicht, welches Kriterium wann passt.',
      calc: '- **Bausteine erkennbar?** → Grenzwertsätze (höchste Potenz ausklammern, $\\infty - \\infty$ mit Gegenklammer)\n- **$\\sin$, $\\cos$, $(-1)^n$ als Faktor?** → beschränkt mal Nullfolge\n- **Wurzeln, Summen, schwer zu rechnen?** → Sandwich-Kriterium\n- **Fakultäten, $q^n$, $n^n$?** → Quotientenkriterium für Folgen\n- **rekursiv oder Grenzwert unbekannt?** → Monotoniekriterium (Monotonie mit Differenzen-/Quotiententest), dann Fixpunkt\n- **Divergenz vermutet?** → unbeschränkt, zwei Teilfolgen, Minorante gegen $\\infty$\n- **Grenzwert vermutet, Beweis verlangt?** → ε-N-Kriterium',
    },

    { chapter: '2.2 Grenzwertbestimmung' },
    {
      term: 'Geometrische Folge',
      def: '**In Worten:** Die Potenzen $q^n$ gehen gegen 0, wenn $|q| < 1$. Für $q = 1$ bleiben sie 1, für $q > 1$ wachsen sie über alle Grenzen, für $q \\le -1$ divergieren sie.\n\n**Formal:** $$\\lim_{n\\to\\infty} q^n = \\begin{cases} 0, & |q| < 1 \\\\ 1, & q = 1 \\\\ +\\infty, & q > 1 \\end{cases}$$ Für $q \\le -1$ ist $(q^n)$ divergent.',
    },
    {
      term: 'Grenzwertsätze',
      use: 'Grenzwert berechnen',
      def: '**In Worten:** Grenzwerte vertragen sich mit den Rechenarten: Der Grenzwert einer Summe, eines Produkts, eines Quotienten (Nenner-Grenzwert $\\neq 0$), einer Wurzel oder eines Betrags ist die entsprechende Verknüpfung der Grenzwerte.\n\n**Formal:** Für $a_n \\to a$, $b_n \\to b$:\n- $a_n + b_n \\to a + b$\n- $a_n b_n \\to ab$\n- $\\frac{a_n}{b_n} \\to \\frac{a}{b}$ (falls $b \\neq 0$)\n- $\\sqrt{a_n} \\to \\sqrt{a}$ (falls $a_n \\ge 0$)\n- $|a_n| \\to |a|$',
    },
    {
      term: 'Grenzwert gebrochen-rationaler Folgen',
      def: 'Folge wie $b_n = \\frac{3n^2 + 7n + 8}{5n^2 - 8n + 1}$.',
      calc: '1. höchste Potenz von $n$ im Nenner suchen\n2. Zähler und Nenner durch diese Potenz teilen\n3. Terme wie $\\frac{7}{n}$, $\\frac{8}{n^2}$ gehen gegen 0\n4. Grenzwertsätze anwenden\n\n$b_n = \\frac{3 + 7/n + 8/n^2}{5 - 8/n + 1/n^2} \\to \\frac{3}{5}$',
    },
    {
      term: 'Wurzeldifferenz-Folge',
      def: 'Folge wie $$c_n = \\sqrt{n^2 + 3n + 3} - n$$ (Typ „$\\infty - \\infty$“).',
      calc: '1. mit der „Gegenklammer“ $\\sqrt{\\ldots} + n$ erweitern (3. binomische Formel)\n2. Zähler vereinfacht sich: $3n + 3$\n3. durch $n$ kürzen\n4. Grenzwert ablesen: $c_n \\to \\frac{3}{2}$',
    },
    {
      term: 'Grenzwert und Ungleichungen',
      def: '**In Worten:** Ungleichungen zwischen den Gliedern zweier konvergenter Folgen bleiben für die Grenzwerte erhalten – strikte Ungleichungen aber nur als $\\le$.\n\n**Formal:** Für konvergente $(a_n)$, $(b_n)$:\n- $a_n \\le b_n \\ (n \\ge N) \\Rightarrow \\lim a_n \\le \\lim b_n$\n- $a_n < b_n \\not\\Rightarrow \\lim a_n < \\lim b_n$, z. B. $0 < \\frac1n$, beide Grenzwerte 0',
    },
    {
      term: 'Sandwich-Theorem',
      use: 'Grenzwert bestimmen durch Einschließen',
      def: '**In Worten:** Liegt eine Folge ab einem Index zwischen zwei Folgen mit demselben Grenzwert, hat sie auch diesen Grenzwert.\n\n**Formal:** $$\\begin{aligned} &a_n \\le c_n \\le b_n \\ (n \\ge N),\\ a_n, b_n \\to b \\\\ \\Rightarrow\\ &c_n \\to b \\end{aligned}$$',
      calc: '1. $c_n$ nach unten und oben durch einfachere Folgen abschätzen\n2. prüfen, dass beide Schranken denselben Grenzwert haben\n3. dann hat $c_n$ diesen Grenzwert\n\n$0 \\le \\frac{n}{2^n} \\le \\frac{1}{n}$ (für $n \\ge 4$) → $\\frac{n}{2^n} \\to 0$',
    },
    {
      term: 'Wichtige Grenzwerte',
      def: '- $\\frac{n^r}{q^n} \\to 0$ für $q > 1$ (Potenz wächst schneller)\n- $\\sqrt[n]{n} \\to 1$\n- $\\left(1 + \\frac{1}{n}\\right)^n \\to e$\n- $\\left(1 + \\frac{x}{n}\\right)^n \\to e^x$',
    },
    {
      term: 'Monotone Folge',
      use: 'Monotonie zeigen (Berechnung)',
      def: '- **monoton steigend:** $a_{n+1} \\ge a_n$\n- **monoton fallend:** $a_{n+1} \\le a_n$\n- **streng:** mit $>$ bzw. $<$',
      calc: '1. Differenz $a_{n+1} - a_n$ bilden: immer $> 0$ → streng steigend, $< 0$ → streng fallend\n2. oder bei positiven Gliedern den Quotienten $\\frac{a_{n+1}}{a_n}$: $\\ge 1$ → steigend, $\\le 1$ → fallend',
    },
    {
      term: 'Monotoniekriterium',
      use: 'Konvergenz zeigen, ohne den Grenzwert zu kennen',
      def: '**In Worten:** Jede beschränkte und monotone Folge ist konvergent.\n\n**Formal:** $$\\begin{aligned} &(a_n) \\text{ monoton},\\ \\exists K\\ \\forall n: |a_n| \\le K \\\\ \\Rightarrow\\ &(a_n) \\text{ konvergent} \\end{aligned}$$',
    },
    {
      term: 'Grenzwert rekursiver Folgen',
      use: 'Grenzwert rekursiver Folgen berechnen',
      def: '**In Worten:** Konvergiert eine Folge $a_{n+1} = f(a_n)$ mit stetigem $f$, kommen als Grenzwert nur Fixpunkte von $f$ in Frage. Die Konvergenz selbst muss extra gezeigt werden!\n\n**Formal:** $$\\begin{aligned} &a_{n+1} = f(a_n),\\ f \\text{ stetig},\\ a_n \\to a \\\\ \\Rightarrow\\ &f(a) = a \\end{aligned}$$',
      calc: '1. Beschränktheit zeigen (oft per Induktion)\n2. Monotonie zeigen ($a_{n+1} - a_n$)\n3. → konvergent (Monotoniekriterium)\n4. in der Rekursion $a_n, a_{n+1}$ durch $a$ ersetzen, Fixpunktgleichung lösen\n5. unpassende Lösungen ausschließen (z. B. Vorzeichen)\n\n$a_{n+1} = \\frac12 a_n + \\frac{1}{a_n}$: $a = \\frac{a}{2} + \\frac{1}{a}$ → $a^2 = 2$ → $a = \\sqrt2$ (da $a_n > 0$)',
    },
    {
      term: 'Eulersche Zahl',
      def: '$$e = \\lim_{n\\to\\infty}\\left(1 + \\frac{1}{n}\\right)^n = \\sum_{n=0}^{\\infty}\\frac{1}{n!} \\approx 2{,}71828$$',
    },
    {
      term: 'Exponentialfunktion',
      def: '$$e^x = \\exp(x) = \\lim_{n\\to\\infty}\\left(1 + \\frac{x}{n}\\right)^n = \\sum_{n=0}^{\\infty}\\frac{x^n}{n!}$$ Es gilt $e^{x+y} = e^x e^y$.',
    },
    {
      term: 'Bernoulli-Ungleichung',
      use: 'Potenzen nach unten abschätzen',
      def: '**In Worten:** Die Potenz $(1 + a)^n$ ist mindestens so groß wie $1 + na$, sofern $a \\ge -1$.\n\n**Formal:** $$(1 + a)^n \\ge 1 + na \\quad \\text{für alle } n \\in \\mathbb{N},\\ a \\ge -1$$',
    },
    {
      term: 'Cauchy-Kriterium (Folgen)',
      use: 'Konvergenz zeigen, ohne Grenzwert',
      def: '**In Worten:** Eine Folge konvergiert genau dann, wenn ihre Glieder ab einem Index beliebig nahe beieinander liegen.\n\n**Formal:** $$\\begin{aligned} &(a_n) \\text{ konvergent} \\\\ \\Leftrightarrow\\ &\\forall \\varepsilon > 0\\ \\exists N_\\varepsilon\\ \\forall m, n > N_\\varepsilon: \\\\ &|a_m - a_n| < \\varepsilon \\end{aligned}$$',
    },
    {
      term: 'Teilfolge',
      def: 'Folge $(a_{n_k})$ mit streng steigenden Indizes $n_1 < n_2 < \\dots$ – entsteht durch Weglassen von Gliedern.',
    },
    {
      term: 'Häufungspunkt',
      use: 'Divergenz zeigen über Teilfolgen (Berechnung)',
      def: 'Grenzwert einer konvergenten Teilfolge.\n- $(-1)^n$ hat die Häufungspunkte $1$ und $-1$\n- eine konvergente Folge hat genau einen',
      calc: 'Divergenz über Teilfolgen zeigen:\n1. zwei Teilfolgen wählen (z. B. gerade / ungerade Indizes)\n2. jeweils den Grenzwert bestimmen\n3. verschieden → die Folge divergiert (konvergent ⇔ alle Teilfolgen haben denselben Grenzwert)',
    },
    {
      term: 'Satz von Bolzano-Weierstraß',
      use: 'konvergente Teilfolge sichern',
      def: '**In Worten:** Jede beschränkte Folge hat mindestens eine konvergente Teilfolge.\n\n**Formal:** $$\\begin{aligned} &\\exists K\\ \\forall n: |a_n| \\le K \\\\ \\Rightarrow\\ &\\exists \\text{ Teilfolge } (a_{n_k}),\\ a \\in \\mathbb{R}: \\\\ &a_{n_k} \\to a \\end{aligned}$$',
    },

    {
      term: 'Unbestimmter Ausdruck ∞ − ∞',
      def: 'Aus $c_n \\to +\\infty$ und $d_n \\to -\\infty$ folgt **nichts** über $c_n + d_n$:\n- $c_n = 2n$, $d_n = -n$ → $+\\infty$\n- $c_n = n$, $d_n = -2n$ → $-\\infty$\n- $c_n = n + e$, $d_n = -n$ → $e$',
    },
    {
      term: 'Endlich viele Folgenglieder ändern',
      def: '**In Worten:** Ändert man endlich viele Glieder einer konvergenten Folge, bleibt sie konvergent mit **demselben** Grenzwert.\n\n**Formal:** $$\\begin{aligned} &a_n \\to a,\\ b_n = a_n \\text{ für } n \\ge N \\\\ \\Rightarrow\\ &b_n \\to a \\end{aligned}$$',
    },
    {
      term: 'Teleskopprodukt',
      def: 'Produkt wie $\\prod_{k=2}^{n}\\left(1 - \\frac{1}{k^2}\\right)$.',
      calc: '1. Faktor zerlegen: $1 - \\frac{1}{k^2} = \\frac{(k - 1)(k + 1)}{k \\cdot k}$\n2. Produkt ausschreiben – fast alle Faktoren kürzen sich\n3. übrig bleibt $\\frac{n + 1}{2n} \\to \\frac12$',
    },
    {
      term: 'n-te Wurzel einer Konstanten',
      def: '**In Worten:** Die $n$-te Wurzel einer festen positiven Zahl geht für $n \\to \\infty$ gegen 1.\n\n**Formal:** $$\\lim_{n\\to\\infty} \\sqrt[n]{\\alpha} = 1 \\quad \\text{für jedes } \\alpha > 0$$ Beweis mit Bernoulli-Ungleichung und Sandwich-Theorem.',
    },
    {
      term: 'Nullfolge und Kehrwert',
      def: '**In Worten:** Eine monoton fallende Folge positiver Zahlen ist genau dann eine Nullfolge, wenn die Folge ihrer Kehrwerte unbeschränkt ist.\n\n**Formal:** Für $x_n > 0$, $(x_n)$ monoton fallend: $$x_n \\to 0 \\;\\Leftrightarrow\\; \\left(\\tfrac{1}{x_n}\\right) \\text{ ist unbeschränkt}$$',
    },
    {
      term: 'Beschränkt mal Nullfolge',
      def: '**In Worten:** Beschränkte Folge mal Nullfolge ergibt eine Nullfolge. Beschränkt mal konvergent muss dagegen nicht konvergieren.\n\n**Formal:**\n- $|a_n| \\le K \\ \\forall n$, $b_n \\to 0$ $\\Rightarrow$ $a_n b_n \\to 0$\n- $(a_n)$ beschränkt, $(b_n)$ konvergent $\\not\\Rightarrow$ $(a_n b_n)$ konvergent: $(-1)^n \\cdot 1$',
    },

    { chapter: '2.3 Unendliche Reihen' },
    {
      term: 'Unendliche Reihe',
      def: '$\\sum_{n=1}^{\\infty} a_n = \\lim_{n\\to\\infty} s_n$ mit Partialsummen $s_n = \\sum_{k=1}^{n} a_k$.\n- konvergent, wenn $(s_n)$ gegen eine Zahl konvergiert\n- sonst divergent (auch bei $s_n \\to \\pm\\infty$)',
    },
    {
      term: 'Geometrische Reihe',
      def: '**In Worten:** Die Reihe der Potenzen $q^n$ konvergiert genau für $|q| < 1$, und zwar gegen $\\frac{1}{1 - q}$.\n\n**Formal:** $$\\sum_{n=0}^{\\infty} q^n = \\frac{1}{1 - q} \\quad \\text{für } |q| < 1$$ Für $|q| \\ge 1$ divergent.',
      calc: '1. Reihe auf die Form $\\sum c\\,q^n$ bringen, Startindex beachten\n2. $|q| < 1$ prüfen\n3. Wert: erstes Glied $\\cdot \\frac{1}{1 - q}$\n\n$\\sum_{n=1}^{\\infty} \\left(\\frac12\\right)^n = \\frac12 \\cdot \\frac{1}{1 - \\frac12} = 1$',
    },
    {
      term: 'Harmonische Reihe',
      def: '**In Worten:** Die Summe der Kehrwerte aller natürlichen Zahlen ist unendlich – obwohl die Summanden gegen 0 gehen.\n\n**Formal:** $$\\sum_{n=1}^{\\infty} \\frac{1}{n} = +\\infty, \\quad \\text{obwohl } \\frac{1}{n} \\to 0$$',
      calc: 'Divergenz durch Gruppieren:\n1. $\\frac13 + \\frac14 \\ge 2 \\cdot \\frac14 = \\frac12$\n2. $\\frac15 + \\dots + \\frac18 \\ge 4 \\cdot \\frac18 = \\frac12$\n3. allgemein: $2^{k-1}$ Glieder ab $\\frac{1}{2^{k-1} + 1}$, jedes $\\ge \\frac{1}{2^k}$ → Block $\\ge \\frac12$\n4. $s_{2^k} \\ge 1 + \\frac{k}{2} \\to \\infty$ → divergent',
    },
    {
      term: 'Reihe 1/n^α',
      def: '**In Worten:** Die Reihe der Kehrwerte von $n^\\alpha$ konvergiert genau dann, wenn der Exponent größer als 1 ist.\n\n**Formal:** $$\\sum_{n=1}^{\\infty} \\frac{1}{n^\\alpha} \\text{ konvergent} \\;\\Leftrightarrow\\; \\alpha > 1$$ Quotienten- und Wurzelkriterium liefern hier keine Aussage.',
    },
    {
      term: 'Rechenregeln für Reihen',
      def: '**In Worten:** Konvergente Reihen darf man gliedweise addieren, subtrahieren und mit einer Konstanten multiplizieren.\n\n**Formal:** Für konvergente $\\sum a_n$, $\\sum b_n$ und $c \\in \\mathbb{R}$:\n- $\\sum (a_n \\pm b_n) = \\sum a_n \\pm \\sum b_n$\n- $\\sum c\\,a_n = c \\sum a_n$',
      calc: '1. Reihe in Summe bekannter konvergenter Reihen zerlegen\n2. Konstanten herausziehen\n3. Werte einzeln berechnen und addieren\n\n$$\\begin{aligned}\\sum_{n=0}^{\\infty}\\left(\\frac{2}{2^n} + \\frac{3}{3^n}\\right) &= 2 \\cdot \\frac{1}{1 - \\frac12} + 3 \\cdot \\frac{1}{1 - \\frac13}\\\\ &= 4 + 4{,}5\\\\ &= 8{,}5\\end{aligned}$$',
    },
    {
      term: 'Cauchy-Kriterium (Reihen)',
      use: 'Konvergenz zeigen, ohne Reihenwert',
      def: '**In Worten:** Eine Reihe konvergiert genau dann, wenn jeder Abschnitt der Reihe ab einem genügend großen Index eine beliebig kleine Summe hat.\n\n**Formal:** $$\\begin{aligned} &\\textstyle\\sum a_n \\text{ konvergent} \\\\ \\Leftrightarrow\\ &\\forall \\varepsilon > 0\\ \\exists N_\\varepsilon\\ \\forall n > m > N_\\varepsilon: \\\\ &\\Big|\\sum_{k=m+1}^{n} a_k\\Big| < \\varepsilon \\end{aligned}$$',
    },
    {
      term: 'Notwendige Bedingung (Nullfolge)',
      use: 'Divergenz zeigen ($a_n \\not\\to 0$)',
      def: '**In Worten:** Wenn eine Reihe konvergiert, bilden ihre Summanden eine Nullfolge.\n\n**Formal:** $$\\sum a_n \\text{ konvergent} \\;\\Rightarrow\\; a_n \\to 0$$\n- nur notwendig, nicht hinreichend (harmonische Reihe)\n- Umkehrung als Test: ist $(a_n)$ **keine** Nullfolge → Reihe divergiert',
      calc: '1. Grenzwert der Summanden $a_n$ bestimmen\n2. $a_n \\not\\to 0$ → Reihe divergent\n3. $a_n \\to 0$ → **keine** Aussage, anderes Kriterium nötig\n\n- $\\sum \\frac{n}{n + 1}$: $a_n \\to 1 \\neq 0$ → divergent\n- $\\sum \\frac1n$: $a_n \\to 0$, trotzdem divergent',
    },
    {
      term: 'Absolute Konvergenz',
      def: '**In Worten:** Eine Reihe heißt absolut konvergent, wenn die Reihe der Beträge konvergiert. Jede absolut konvergente Reihe ist auch konvergent.\n\n**Formal:** $$\\begin{aligned} &\\textstyle\\sum |a_n| \\text{ konvergent} \\\\ \\Rightarrow\\ &\\textstyle\\sum a_n \\text{ konvergent} \\end{aligned}$$\n- nicht umgekehrt: alternierende harmonische Reihe $\\sum \\frac{(-1)^n}{n}$',
    },
    {
      term: 'Leibniz-Kriterium',
      use: 'Konvergenz alternierender Reihen zeigen',
      def: '**In Worten:** Eine alternierende Reihe, deren Beträge eine monoton fallende Nullfolge bilden, konvergiert.\n\n**Formal:** $$\\begin{aligned} &a_n \\ge 0,\\ a_n \\to 0,\\ (a_n) \\text{ monoton fallend} \\\\ \\Rightarrow\\ &\\textstyle\\sum (-1)^n a_n \\text{ konvergent} \\end{aligned}$$',
      calc: '1. prüfen: Reihe ist alternierend $(-1)^n a_n$\n2. $a_n \\ge 0$\n3. $a_n \\to 0$\n4. $a_n$ monoton fallend\n5. alle erfüllt → konvergent',
    },
    {
      term: 'Majorantenkriterium',
      use: 'Konvergenz (Majorante) oder Divergenz (Minorante) zeigen',
      def: '**In Worten:** Lässt sich eine Reihe gliedweise durch eine konvergente Reihe nach oben abschätzen, konvergiert sie absolut. Liegt eine divergente Reihe darunter, divergiert die obere.\n\n**Formal:** Gilt $|a_n| \\le b_n$ ab einem Index:\n- $\\sum b_n$ konvergent $\\Rightarrow$ $\\sum a_n$ absolut konvergent (Majorante)\n- $\\sum |a_n|$ divergent $\\Rightarrow$ $\\sum b_n$ divergent (Minorante)',
      calc: '- vermuten: konvergent oder divergent?\n- **Konvergenz:** $|a_n| \\le b_n$ mit bekannter konvergenter Reihe, z. B. $\\frac{1}{n^2}$ oder geometrisch\n- **Divergenz:** $a_n \\ge b_n \\ge 0$ mit divergenter Reihe, z. B. $\\frac{c}{n}$\n- dabei Zähler nach oben, Nenner nach unten abschätzen (bzw. umgekehrt)\n\n$\\left|\\frac{\\sin(3n + 2)}{3n^2 + 2n + 8}\\right| \\le \\frac{1}{3n^2}$ → konvergent',
    },
    {
      term: 'Vergleichskriterium (Grenzwertform)',
      use: 'Konvergenz oder Divergenz durch Vergleich mit $\\sum \\frac{1}{n^\\alpha}$',
      def: '**In Worten:** Verhalten sich die Glieder zweier positiver Reihen im Grenzwert proportional zueinander, haben beide Reihen dasselbe Konvergenzverhalten.\n\n**Formal:** Für $a_n \\ge 0$, $b_n > 0$ (ab einem Index) und $c = \\lim_{n\\to\\infty} \\frac{a_n}{b_n}$:\n- $0 < c < \\infty$ $\\Rightarrow$ $\\sum a_n$ und $\\sum b_n$ sind **beide** konvergent oder **beide** divergent\n- $c = 0$: $\\sum b_n$ konvergent $\\Rightarrow$ $\\sum a_n$ konvergent\n- $c = \\infty$: $\\sum b_n$ divergent $\\Rightarrow$ $\\sum a_n$ divergent\n\nErspart die Ungleichungen des Majorantenkriteriums: es genügt ein Grenzwert.',
      calc: '1. nur die höchsten Potenzen in Zähler und Nenner betrachten → Vergleichsreihe $b_n = \\frac{1}{n^\\alpha}$ (oder geometrisch) wählen\n2. $\\frac{a_n}{b_n}$ bilden und den Grenzwert $c$ bestimmen\n3. ist $0 < c < \\infty$: $\\sum a_n$ verhält sich wie $\\sum b_n$ (bei $\\frac{1}{n^\\alpha}$: konvergent für $\\alpha > 1$)\n\n$\\sum \\frac{n + 1}{n^3 + 2}$ mit $b_n = \\frac{1}{n^2}$: $\\frac{a_n}{b_n} = \\frac{n^3 + n^2}{n^3 + 2} \\to 1$ → konvergent\n\n$\\sum \\frac{n + 1}{n^2 + 3}$ mit $b_n = \\frac1n$: $\\frac{a_n}{b_n} = \\frac{n^2 + n}{n^2 + 3} \\to 1$ → divergent',
    },
    {
      term: 'Quotientenkriterium',
      use: 'absolute Konvergenz oder Divergenz zeigen (Fakultäten, $q^n$)',
      def: '**In Worten:** Ist der Betrag des Quotienten aufeinanderfolgender Glieder im Grenzwert kleiner als 1, konvergiert die Reihe absolut; ist er größer als 1, divergiert sie.\n\n**Formal:** Mit $\\rho = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$:\n- $\\rho < 1$ $\\Rightarrow$ $\\sum a_n$ absolut konvergent\n- $\\rho > 1$ $\\Rightarrow$ $\\sum a_n$ divergent\n- $\\rho = 1$: keine Aussage',
      calc: '1. $\\frac{a_{n+1}}{a_n}$ aufstellen\n2. Doppelbrüche auflösen, kürzen (Fakultäten, Potenzen!)\n3. Grenzwert $\\rho$ bestimmen und mit 1 vergleichen\n\n$\\sum \\frac{n^2}{3^n}$: $\\frac{1}{3}(1 + \\frac1n)^2 \\to \\frac13 < 1$ → konvergent',
    },
    {
      term: 'Wurzelkriterium',
      use: 'absolute Konvergenz oder Divergenz zeigen ($n$-te Potenzen)',
      def: '**In Worten:** Ist die $n$-te Wurzel aus $|a_n|$ im Grenzwert kleiner als 1, konvergiert die Reihe absolut; ist sie größer als 1, divergiert sie.\n\n**Formal:** Mit $\\mu = \\lim_{n\\to\\infty} \\sqrt[n]{|a_n|}$:\n- $\\mu < 1$ $\\Rightarrow$ $\\sum a_n$ absolut konvergent\n- $\\mu > 1$ $\\Rightarrow$ $\\sum a_n$ divergent\n- $\\mu = 1$: keine Aussage',
      calc: '1. $\\sqrt[n]{|a_n|}$ bilden – lohnt sich, wenn $a_n$ eine $n$-te Potenz enthält\n2. Grenzwert $\\mu$ bestimmen und mit 1 vergleichen\n\n$\\sum \\left(1 - \\frac2n\\right)^{n^2}$: $\\left(1 - \\frac2n\\right)^n \\to e^{-2} < 1$ → konvergent',
    },
    {
      term: 'Konvergenz einer Reihe prüfen',
      use: 'Übersicht: welches Kriterium wofür',
      def: 'Übersicht, welches Kriterium wann passt.',
      calc: '- **Nullfolge?** $a_n \\not\\to 0$ → divergent\n- **bekannte Reihe?** geometrisch, $\\frac{1}{n^\\alpha}$\n- **alternierend?** → Leibniz\n- **Fakultäten / $q^n$?** → Quotientenkriterium\n- **$n$-te Potenzen?** → Wurzelkriterium\n- **Bruch aus Potenzen von $n$?** → Vergleichskriterium (Grenzwertform) mit $\\frac{1}{n^\\alpha}$\n- **sonst** → Majoranten-/Minorantenkriterium mit Abschätzung',
    },
    { chapter: '3.1 Funktionengrenzwerte' },
    {
      term: 'Einseitiger Grenzwert',
      def: '**In Worten:** $f$ hat für $x \\to a+$ den rechtsseitigen Grenzwert $c$, wenn für **jede** Folge $x_n \\to a$ mit $x_n > a$ die Funktionswerte $f(x_n) \\to c$ gehen. Linksseitig ($x \\to a-$) analog mit $x_n < a$.\n\n**Formal:** $$\\begin{aligned} &\\lim_{x \\to a+} f(x) = c \\;\\Leftrightarrow \\\\ &\\forall (x_n) \\subset I,\\ x_n > a,\\ x_n \\to a: \\ f(x_n) \\to c \\end{aligned}$$\n- der Wert $f(a)$ spielt für den Grenzwert keine Rolle',
      calc: 'Einseitige Grenzwerte an einer Stelle $a$ bestimmen:\n1. für $x \\to a-$ die Formel verwenden, die **links** von $a$ gilt\n2. für $x \\to a+$ die Formel verwenden, die **rechts** von $a$ gilt\n3. beide Werte vergleichen: gleich → Grenzwert existiert\n\nGaußklammer bei $m \\in \\mathbb{Z}$: $\\lim_{x \\to m-} [x] = m - 1$, $\\lim_{x \\to m+} [x] = m$ → kein Grenzwert',
    },
    {
      term: 'Grenzwert einer Funktion',
      def: '**In Worten:** $f$ hat für $x \\to a$ den Grenzwert $c$, wenn links- und rechtsseitiger Grenzwert existieren und beide gleich $c$ sind.\n\n**Formal:** $$\\begin{aligned} &\\lim_{x \\to a+} f(x) = \\lim_{x \\to a-} f(x) = c \\\\ \\Rightarrow\\ &\\lim_{x \\to a} f(x) = c \\end{aligned}$$\n- analog $x \\to \\pm\\infty$, z. B. $\\lim_{x \\to +\\infty} \\frac1x = 0$',
    },
    {
      term: 'ε-δ-Definition des Funktionsgrenzwerts',
      def: '**In Worten:** Zu jeder noch so kleinen $\\varepsilon$-Umgebung von $c$ gibt es eine $\\delta$-Umgebung von $a$, deren Punkte (außer $a$) alle in die $\\varepsilon$-Umgebung abgebildet werden. Äquivalent zur Folgen-Definition.\n\n**Formal:** $$\\begin{aligned} &\\lim_{x \\to a} f(x) = c \\;\\Leftrightarrow\\; \\forall \\varepsilon > 0\\ \\exists \\delta > 0\\ \\forall x \\in I,\\ x \\neq a: \\\\ &|x - a| < \\delta \\Rightarrow |f(x) - c| < \\varepsilon \\end{aligned}$$',
    },
    {
      term: 'Gaußklammer',
      def: '$[x]$ = größte ganze Zahl $\\le x$ (Treppenfunktion).\n- $[0{,}5] = 0$, $[1{,}2] = 1$, $[-3{,}3] = -4$, $[5] = 5$\n- an jedem $m \\in \\mathbb{Z}$: links Grenzwert $m - 1$, rechts $m$ → kein Grenzwert, unstetig\n- an $a \\notin \\mathbb{Z}$: $\\lim_{x \\to a} [x] = [a]$, z. B. $\\lim_{x \\to 1{,}7} [x] = 1$',
    },
    {
      term: 'Rechenregeln für Funktionsgrenzwerte',
      use: 'Grenzwert berechnen',
      def: '**In Worten:** Wie bei Folgen: Grenzwert von Summe, Produkt und Quotient (Nenner-Grenzwert $\\neq 0$) ist die entsprechende Verknüpfung der Grenzwerte (Satz 3.1).\n\n**Formal:** Aus $\\lim_{x\\to a} f(x) = c$, $\\lim_{x\\to a} g(x) = d$ ($c, d \\in \\mathbb{R}$) folgt\n- $\\lim (f + g) = c + d$\n- $\\lim (f g) = c\\,d$, insbesondere $\\lim \\alpha f = \\alpha c$\n- $\\lim \\frac{f}{g} = \\frac{c}{d}$, falls $d \\neq 0$',
      calc: '- **$x \\to a$ endlich:** zuerst einsetzen – ist der Nenner $\\neq 0$, ist das der Grenzwert\n- **$x \\to \\pm\\infty$:** wie bei Folgen die höchste Potenz im Nenner ausklammern, Terme $\\frac{1}{x^k} \\to 0$\n- **„$\\frac00$“:** Satz 3.1 nicht direkt anwendbar → kürzen oder erweitern\n\n$f(x) = \\frac{2x^2 + x + 3}{x^2 + x + 12}$: $$\\lim_{x \\to 2} f(x) = \\frac{8 + 2 + 3}{4 + 2 + 12} = \\frac{13}{18};$$ $$\\lim_{x \\to +\\infty} f(x) = \\lim \\frac{2 + 1/x + 3/x^2}{1 + 1/x + 12/x^2} = 2$$',
    },
    {
      term: 'Grenzwert vom Typ 0/0 (Kürzen)',
      use: 'Grenzwert berechnen',
      def: 'Zähler und Nenner gehen beide gegen 0, z. B. $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$.\n- $f$ stimmt für $x \\neq a$ mit einer gekürzten Funktion $g$ überein\n- da $f(a)$ keine Rolle spielt: $\\lim f = \\lim g$',
      calc: '1. prüfen: Zähler und Nenner $\\to 0$\n2. Linearfaktor $(x - a)$ im Zähler abspalten (Polynomdivision, Faktorisieren)\n3. $(x - a)$ kürzen\n4. in die gekürzte Funktion einsetzen\n\n$\\frac{x^3 - 1}{x - 1} = \\frac{(x - 1)(x^2 + x + 1)}{x - 1} = x^2 + x + 1 \\to 3$ für $x \\to 1$',
    },
    {
      term: 'Wurzelausdruck vom Typ 0/0 (Erweitern)',
      use: 'Grenzwert berechnen',
      def: 'Grenzwert wie $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - 1}{x}$: Wurzeldifferenz im Zähler, beide Teile $\\to 0$.',
      calc: '1. mit der Gegenklammer erweitern: $\\sqrt{1 + x} + 1$\n2. 3. binomische Formel im Zähler: $(\\sqrt{1 + x})^2 - 1 = x$\n3. $x$ kürzen\n4. einsetzen\n\n$\\frac{\\sqrt{1 + x} - 1}{x} = \\frac{x}{x(\\sqrt{1 + x} + 1)} = \\frac{1}{\\sqrt{1 + x} + 1} \\to \\frac12$',
    },
    {
      term: 'Sandwich-Kriterium für Funktionen',
      use: 'Grenzwert bestimmen durch Einschließen',
      def: '**In Worten:** Liegt $f$ in einer Umgebung von $a$ zwischen zwei Funktionen mit demselben Grenzwert $c$, hat auch $f$ den Grenzwert $c$ (Satz 3.2).\n\n**Formal:** $$\\begin{aligned} &g(x) \\le f(x) \\le h(x) \\ \\text{für } 0 < |x - a| < \\delta, \\\\ &\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = c \\\\ \\Rightarrow\\ &\\lim_{x \\to a} f(x) = c \\end{aligned}$$',
      calc: '1. beschränkten Faktor abschätzen, z. B. $-1 \\le \\sin(\\ldots) \\le 1$\n2. daraus untere Schranke $g$ und obere Schranke $h$ für $f$ bauen\n3. prüfen, dass $g$ und $h$ denselben Grenzwert haben\n\n$f(x) = x \\sin\\frac1x$: $-|x| \\le f(x) \\le |x|$, $\\pm|x| \\to 0$ → $\\lim_{x \\to 0} x\\sin\\frac1x = 0$',
    },
    {
      term: 'Grenzwert sin(x)/x',
      def: '**In Worten:** Für kleine $x$ ist $\\sin x \\approx x$; der Quotient geht gegen 1. Herleitung mit Flächen am Einheitskreis und Sandwich-Kriterium.\n\n**Formal:** $$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$$',
      calc: 'Herleitung für $0 < x < \\frac{\\pi}{2}$:\n1. Flächen: Dreieck $OAB$ $\\le$ Kreissektor $\\le$ Dreieck $OCD$\n2. $\\frac12 \\sin x \\cos x \\le \\frac{x}{2} \\le \\frac12 \\frac{\\sin x}{\\cos x}$\n3. durch $\\frac12 \\sin x > 0$ teilen: $\\cos x \\le \\frac{x}{\\sin x} \\le \\frac{1}{\\cos x}$\n4. Kehrwerte: $\\cos x \\le \\frac{\\sin x}{x} \\le \\frac{1}{\\cos x}$\n5. $\\cos x \\to 1$ → Sandwich liefert $\\frac{\\sin x}{x} \\to 1$',
    },
    {
      term: 'Grenzwerte mit 1 − cos x',
      use: 'Grenzwert berechnen',
      def: '$$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0$$ $$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac12$$',
      calc: '1. mit $1 + \\cos x$ erweitern: $1 - \\cos^2 x = \\sin^2 x$\n2. auf $\\frac{\\sin x}{x}$ zurückführen\n\n$\\frac{1 - \\cos x}{x} = \\frac{\\sin x}{x} \\cdot \\frac{\\sin x}{1 + \\cos x} \\to 1 \\cdot \\frac02 = 0$\n\n$$\\begin{aligned}\\frac{1 - \\cos x}{x^2} &= \\frac{\\sin x}{x} \\cdot \\frac{\\sin x}{x} \\cdot \\frac{1}{1 + \\cos x} \\to 1 \\cdot 1 \\cdot \\frac12\\\\ &= \\frac12\\end{aligned}$$',
    },
    {
      term: 'Grenzwert (eˣ − 1)/x',
      def: '**In Worten:** Für kleine $x$ ist $e^x - 1 \\approx x$; der Quotient geht gegen 1 (über das Sandwich-Kriterium, im Skript nicht ausgeführt).\n\n**Formal:** $$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$$',
      calc: 'Verwandte Grenzwerte durch Substitution darauf zurückführen:\n1. $e^a$ ausklammern: $\\frac{e^x - e^a}{x - a} = e^a \\cdot \\frac{e^{x - a} - 1}{x - a}$\n2. $y = x - a$ setzen; $x \\to a$ ⇔ $y \\to 0$\n\n$\\lim_{x \\to a} \\frac{e^x - e^a}{x - a} = e^a \\lim_{y \\to 0} \\frac{e^y - 1}{y} = e^a$',
    },
    {
      term: 'Funktionsgrenzwert prüfen',
      use: 'Übersicht: welcher Ansatz wofür',
      def: 'Übersicht, welcher Ansatz bei $\\lim_{x \\to a} f(x)$ passt.',
      calc: '- **einsetzen möglich (Nenner $\\neq 0$)?** → Rechenregeln, fertig\n- **$x \\to \\pm\\infty$, gebrochen rational?** → höchste Potenz ausklammern\n- **„$\\frac00$“ mit Polynomen?** → Linearfaktor $(x - a)$ kürzen\n- **„$\\frac00$“ mit Wurzeln?** → mit Gegenklammer erweitern\n- **$\\sin$, $\\cos$?** → auf $\\frac{\\sin x}{x} \\to 1$ zurückführen\n- **$e^x$?** → auf $\\frac{e^y - 1}{y} \\to 1$ substituieren\n- **beschränkter Faktor wie $\\sin\\frac1x$?** → Sandwich\n- **stückweise definiert / Sprung?** → links- und rechtsseitig getrennt',
    },

    { chapter: '3.2 Stetige Funktionen' },
    {
      term: 'Stetigkeit in einem Punkt',
      def: '**In Worten:** $f$ ist in $x_0$ stetig, wenn der Grenzwert von $f$ für $x \\to x_0$ existiert und gleich dem Funktionswert ist.\n\n**Formal:** $$\\lim_{x \\to x_0} f(x) = f(x_0)$$\n- $f$ heißt **stetig auf $I$**, wenn $f$ in jedem Punkt $x_0 \\in I$ stetig ist',
      calc: 'Stetigkeit in $x_0$ prüfen:\n1. $f(x_0)$ berechnen\n2. linksseitigen Grenzwert $\\lim_{x \\to x_0-} f(x)$ berechnen\n3. rechtsseitigen Grenzwert $\\lim_{x \\to x_0+} f(x)$ berechnen\n4. alle drei gleich → stetig; sonst unstetig\n\n$[x]$ bei $x_0 = 2$: links $1$, rechts $2$, $f(2) = 2$ → unstetig',
    },
    {
      term: 'Rechenregeln für stetige Funktionen',
      def: '**In Worten:** Summen, Vielfache, Produkte und Quotienten (Nenner $\\neq 0$) stetiger Funktionen sind stetig; ebenso Verkettungen (Satz 3.3, 3.4).\n\n**Formal:** $f, g$ stetig in $x_0$, $\\alpha \\in \\mathbb{R}$:\n- $f + g$, $\\alpha f$, $f g$ stetig in $x_0$\n- $\\frac{f}{g}$ stetig in $x_0$, falls $g(x_0) \\neq 0$\n- $f$ stetig in $x_0$, $h$ stetig in $f(x_0)$ $\\Rightarrow$ $h \\circ f$ stetig in $x_0$',
    },
    {
      term: 'Wichtige stetige Funktionen',
      def: '- Konstanten und alle Polynome: stetig auf $\\mathbb{R}$\n- $e^x$, $\\sin x$, $\\cos x$: stetig auf $\\mathbb{R}$\n- rationale Funktion $\\frac{p(x)}{q(x)}$: stetig für alle $x$ mit $q(x) \\neq 0$\n- also $\\lim_{x \\to a} p(x) = p(a)$, $\\lim_{x \\to a} e^x = e^a$, $\\lim_{x \\to a} \\sin x = \\sin a$',
    },
    {
      term: 'Stetige Fortsetzung',
      use: 'Definitionslücke schließen',
      def: '**In Worten:** Hat $f$ an einer Definitionslücke $x_0$ einen (endlichen) Grenzwert $c$, kann man $f$ durch $g(x_0) = c$ zu einer dort stetigen Funktion $g$ fortsetzen. Ohne Grenzwert (z. B. Polstelle) geht das nicht.\n\n**Formal:** $$g(x) = \\begin{cases} f(x), & x \\neq x_0 \\\\ \\lim_{x \\to x_0} f(x), & x = x_0 \\end{cases}$$',
      calc: '1. Definitionslücke $x_0$ bestimmen (Nenner $= 0$)\n2. $\\lim_{x \\to x_0} f(x)$ berechnen (kürzen, Sandwich …)\n3. existiert er endlich → $g(x_0)$ = Grenzwert setzen\n4. links $\\pm\\infty$ oder links ≠ rechts → nicht stetig fortsetzbar\n\n$f(x) = \\frac{(x - 1)(x + 3)}{x - 1}$: $\\lim_{x \\to 1} f(x) = 4$ → $g(x) = x + 3$\n\n$f(x) = \\frac{(x - 1)(x - 2)}{x - 3}$: links $-\\infty$, rechts $+\\infty$ → nicht fortsetzbar',
    },
    {
      term: 'Stetigkeit stückweise definierter Funktionen',
      use: 'Parameter für Stetigkeit bestimmen',
      def: 'Funktion wie $$f_a(x) = \\begin{cases} 1 + ax, & x \\le 2 \\\\ x^2 + 3, & x > 2 \\end{cases}$$\n- innerhalb der Stücke stetig (Polynome)\n- kritisch ist nur die Nahtstelle',
      calc: '1. Nahtstelle $x_0$ suchen (hier $x_0 = 2$)\n2. linksseitigen Grenzwert mit der linken Formel: $1 + 2a$\n3. rechtsseitigen Grenzwert mit der rechten Formel: $4 + 3 = 7$\n4. gleichsetzen: $1 + 2a = 7$ → $a = 3$\n5. prüfen: $f_3(2) = 7$ = Grenzwert → $f_3$ stetig auf $\\mathbb{R}$',
    },
    {
      term: 'Satz vom Maximum und Minimum',
      def: '**In Worten:** Eine stetige Funktion auf einem **beschränkten, abgeschlossenen** Intervall $[a, b]$ ist beschränkt und nimmt dort ihr Maximum und Minimum an (Satz 3.5 a, b).\n\n**Formal:** $f: [a, b] \\to \\mathbb{R}$ stetig $\\Rightarrow$\n- $\\exists C: |f(x)| \\le C$ für alle $x \\in [a, b]$\n- $\\exists x_{min}, x_{max} \\in [a, b]$: $f(x_{min}) = \\min f$, $f(x_{max}) = \\max f$\n\n$\\frac1x$ auf $[1, 2]$: $\\max = f(1) = 1$, $\\min = f(2) = \\frac12$. Auf $(0, 2)$: unbeschränkt, kein Max/Min – Intervall nicht abgeschlossen.',
    },
    {
      term: 'Zwischenwertsatz',
      def: '**In Worten:** Eine stetige Funktion auf $[a, b]$ nimmt jeden Wert zwischen ihrem Minimum $m$ und ihrem Maximum $M$ an (Satz 3.5 c).\n\n**Formal:** $$\\begin{aligned} &f: [a, b] \\to \\mathbb{R} \\text{ stetig},\\ m \\le c \\le M \\\\ \\Rightarrow\\ &\\exists \\xi \\in [a, b]: f(\\xi) = c \\end{aligned}$$',
    },
    {
      term: 'Nullstellensatz',
      use: 'Existenz einer Nullstelle zeigen',
      def: '**In Worten:** Hat eine stetige Funktion an den Rändern von $[a, b]$ verschiedene Vorzeichen, hat sie dazwischen mindestens eine Nullstelle (Satz 3.6, Folgerung aus dem Zwischenwertsatz).\n\n**Formal:** $$\\begin{aligned} &f: [a, b] \\to \\mathbb{R} \\text{ stetig},\\ f(a) f(b) < 0 \\\\ \\Rightarrow\\ &\\exists x_0 \\in (a, b): f(x_0) = 0 \\end{aligned}$$',
      calc: '1. Stetigkeit von $f$ begründen (Summe/Produkt stetiger Funktionen)\n2. zwei Stellen $a < b$ mit leicht berechenbaren Werten wählen\n3. Vorzeichen prüfen: $f(a) f(b) < 0$\n4. → Nullstelle in $(a, b)$\n\n$f(x) = \\sin x + x^2 - 1$: $f(0) = -1 < 0$, $f(\\pi) = \\pi^2 - 1 > 0$ → Nullstelle in $(0, \\pi)$',
    },
    {
      term: 'Polynom ungeraden Grades',
      def: '**In Worten:** Jedes reelle Polynom mit ungeradem Grad hat mindestens eine reelle Nullstelle.\n\n**Begründung:** Für $a_n > 0$ gilt $p(x) \\to +\\infty$ für $x \\to +\\infty$ und $p(x) \\to -\\infty$ für $x \\to -\\infty$. Also gibt es $a < b$ mit $p(a) < 0 < p(b)$ → Nullstellensatz. Für $a_n < 0$ analog.',
    },
    {
      term: 'Bisektionsverfahren',
      use: 'Nullstelle näherungsweise bestimmen',
      def: '**In Worten:** Intervall mit Vorzeichenwechsel immer wieder halbieren und die Hälfte behalten, in der das Vorzeichen wechselt. Die Nullstelle bleibt eingeschlossen.\n\n**Formal:** $a_0 = a$, $b_0 = b$, $c_n = \\frac{a_n + b_n}{2}$\n- $f(a_n) f(c_n) < 0$: $a_{n+1} = a_n$, $b_{n+1} = c_n$\n- $f(c_n) f(b_n) < 0$: $a_{n+1} = c_n$, $b_{n+1} = b_n$\n- $|b_n - a_n| = 2^{-n}|b_0 - a_0|$',
      calc: '1. Startintervall mit $f(a_0) f(b_0) < 0$ suchen\n2. Mitte $c_n$ und $f(c_n)$ berechnen\n3. Hälfte mit Vorzeichenwechsel behalten\n4. wiederholen, bis $|b_n - a_n| < \\varepsilon$\n\n$f(x) = \\sin x + x^2 - 1$ auf $[0, \\pi]$, $\\varepsilon = 0{,}2$:\n- $c_0 = \\frac{\\pi}{2}$: $f = \\frac{\\pi^2}{4} > 0$ → $[0, \\frac{\\pi}{2}]$\n- $c_1 = \\frac{\\pi}{4}$: $f \\approx 0{,}32 > 0$ → $[0, \\frac{\\pi}{4}]$\n- $c_2 = \\frac{\\pi}{8}$: $f \\approx -0{,}46 < 0$ → $[\\frac{\\pi}{8}, \\frac{\\pi}{4}]$\n- $c_3 = \\frac{3\\pi}{16}$: $f \\approx -0{,}097 < 0$ → $[\\frac{3\\pi}{16}, \\frac{\\pi}{4}]$, Länge $\\approx 0{,}196 < 0{,}2$',
    },
    {
      term: 'Fixpunktsatz (Intervall)',
      use: 'Existenz eines Fixpunkts zeigen',
      def: '**In Worten:** Eine stetige Funktion, die $[a, b]$ in sich selbst abbildet, hat mindestens einen Fixpunkt (Satz 3.7).\n\n**Formal:** $$\\begin{aligned} &f: [a, b] \\to [a, b] \\text{ stetig} \\\\ \\Rightarrow\\ &\\exists \\bar x \\in [a, b]: f(\\bar x) = \\bar x \\end{aligned}$$',
      calc: '1. prüfen: $f$ stetig und $f(x) \\in [a, b]$ für alle $x \\in [a, b]$\n2. Hilfsfunktion $g(x) = f(x) - x$ (stetig)\n3. $g(a) = f(a) - a \\ge 0$ und $g(b) = f(b) - b \\le 0$\n4. $g(a) = 0$ oder $g(b) = 0$ → Fixpunkt am Rand; sonst Nullstellensatz für $g$\n\n$f(x) = \\cos x$ auf $[0, 1]$: $\\cos$ fällt dort, Werte in $$[\\cos 1, 1] \\approx [0{,}54;\\ 1] \\subset [0, 1]$$ → Fixpunkt $\\cos \\bar x = \\bar x$ existiert',
    },

    { chapter: '4.1 Folgen und Grenzwerte in ℂ' },
    {
      term: 'Komplexe Folge',
      def: 'Abbildung $\\mathbb{N}_0 \\to \\mathbb{C}$ (bzw. $\\mathbb{N} \\to \\mathbb{C}$), $n \\mapsto z_n$.\n- Schreibweise $\\{z_n\\}$: $z_1, z_2, \\ldots$\n- Rechenregeln: $|z| = \\sqrt{z \\bar z}$, $|z + w| \\le |z| + |w|$, $\\overline{z + w} = \\bar z + \\bar w$, $\\overline{zw} = \\bar z \\bar w$',
    },
    {
      term: 'Grenzwert einer komplexen Folge',
      def: '**In Worten:** $z_n$ konvergiert gegen $z$, wenn der (reelle) Abstand $|z_n - z|$ eine Nullfolge ist.\n\n**Formal:** $$z_n \\to z \\;\\Leftrightarrow\\; \\lim_{n \\to \\infty} |z_n - z| = 0$$\n- Grenzwertsätze (Summe, Produkt, Quotient) gelten wie in $\\mathbb{R}$',
      calc: '1. Grenzwert $z$ vermuten (Real- und Imaginärteil einzeln)\n2. $z_n - z$ berechnen\n3. Betrag $|z_n - z|$ bilden (reelle Folge)\n4. zeigen, dass $|z_n - z| \\to 0$\n\n$z_n = \\frac{1}{2n} + \\frac{n}{n + 1} i$, Vermutung $i$: $z_n - i = \\frac{1}{2n} - \\frac{1}{n + 1} i$, $$|z_n - i| = \\sqrt{\\frac{1}{4n^2} + \\frac{1}{(n + 1)^2}} \\to 0$$ → $z_n \\to i$',
    },
    {
      term: 'Konvergenz über Real- und Imaginärteil',
      use: 'Grenzwert komplexer Folgen bestimmen',
      def: '**In Worten:** Eine komplexe Folge konvergiert genau dann, wenn Real- und Imaginärteil (als reelle Folgen) konvergieren.\n\n**Formal:** $$\\begin{aligned} z_n \\to z \\;\\Leftrightarrow\\; &\\text{Re}(z_n) \\to \\text{Re}(z) \\text{ und} \\\\ &\\text{Im}(z_n) \\to \\text{Im}(z) \\end{aligned}$$',
      calc: '1. $z_n$ in $\\text{Re}(z_n) + i\\,\\text{Im}(z_n)$ zerlegen\n2. beide reellen Grenzwerte bestimmen\n3. beide konvergent → $z = \\lim \\text{Re} + i \\lim \\text{Im}$; einer divergent → $z_n$ divergent\n\n$z_n = \\left(1 - \\frac3n\\right)^n + i\\,\\frac{2n^2 + 3n + 5}{n^2 + 1}$ → $e^{-3} + 2i$\n\n$w_n = \\frac5n + (-1)^n i$: $\\text{Im}(w_n) = (-1)^n$ divergiert → $w_n$ divergent',
    },
    {
      term: 'Gebrochen-rationale komplexe Folge',
      use: 'Grenzwert berechnen',
      def: 'Folge wie $z_n = \\frac{(2 + i)n^2 + in + 3}{(3 - i)n^2 - 2n + i + 7}$ – Koeffizienten komplex.',
      calc: '1. höchste Potenz $n^2$ in Zähler und Nenner ausklammern\n2. Terme mit $\\frac1n$, $\\frac{1}{n^2}$ gehen gegen 0\n3. Quotient der führenden Koeffizienten bilden\n4. komplex dividieren (mit konjugiertem Nenner erweitern)\n\n$z_n \\to \\frac{2 + i}{3 - i} = \\frac{(2 + i)(3 + i)}{9 + 1} = \\frac{5 + 5i}{10} = \\frac12 + \\frac12 i$',
    },

    { chapter: '4.2 Reihen in ℂ' },
    {
      term: 'Komplexe Reihe',
      def: 'Für $\\{a_n\\} \\subset \\mathbb{C}$ Partialsummen $s_n = \\sum_{k=0}^{n} a_k$.\n- konvergent, wenn $s_n \\to s \\in \\mathbb{C}$: $\\sum_{n=0}^{\\infty} a_n = s$\n- sonst divergent',
    },
    {
      term: 'Absolute Konvergenz in ℂ',
      def: '**In Worten:** Die komplexe Reihe $\\sum a_n$ heißt absolut konvergent, wenn die reelle Reihe der Beträge $\\sum |a_n|$ konvergiert. Absolut konvergent ⇒ konvergent.\n\n**Formal:** $$\\begin{aligned} &\\textstyle\\sum_{n=0}^{\\infty} |a_n| \\text{ konvergent} \\\\ \\Rightarrow\\ &\\textstyle\\sum_{n=0}^{\\infty} a_n \\text{ konvergent} \\end{aligned}$$',
      calc: '1. Betrag $$|a_n| = \\sqrt{\\text{Re}(a_n)^2 + \\text{Im}(a_n)^2}$$ berechnen\n2. reelle Reihe $\\sum |a_n|$ mit bekannten Kriterien prüfen\n\n$a_n = \\frac{2}{n^2} - i\\frac{(-1)^n}{n^2}$: $|a_n| = \\sqrt{\\frac{4}{n^4} + \\frac{1}{n^4}} = \\frac{\\sqrt5}{n^2}$, $\\sum \\frac{\\sqrt5}{n^2}$ konvergent → absolut konvergent',
    },
    {
      term: 'Rechenregeln für komplexe Reihen',
      def: 'Wie in $\\mathbb{R}$:\n- Summe zweier konvergenter Reihen ist konvergent\n- absolut konvergent ⇒ konvergent\n- $\\sum a_n$ konvergent ⇒ $a_n \\to 0$\n- Majoranten-, Quotienten- und Wurzelkriterium gelten mit dem komplexen Betrag\n- Achtung: in $\\mathbb{C}$ gibt es kein $<$ – man vergleicht immer die reellen Beträge $|a_n|$',
    },
    {
      term: 'Majorantenkriterium in ℂ',
      use: 'absolute Konvergenz zeigen',
      def: '**In Worten:** Ist $|a_n|$ ab einem Index durch die Glieder einer konvergenten reellen Reihe beschränkt, konvergiert $\\sum a_n$ absolut.\n\n**Formal:** $$\\begin{aligned} &|a_n| \\le b_n \\ (n \\ge N),\\ \\textstyle\\sum b_n \\text{ konvergent} \\\\ \\Rightarrow\\ &\\textstyle\\sum a_n \\text{ absolut konvergent} \\end{aligned}$$',
      calc: '1. $|a_n|$ berechnen (Betrag von Zähler und Nenner getrennt)\n2. nach oben durch eine bekannte konvergente Reihe abschätzen (geometrisch, $\\frac{1}{n^2}$)\n\n$a_n = \\frac{(1 + i)^n}{3^n n}$: $$|a_n| = \\left(\\frac{\\sqrt2}{3}\\right)^n \\frac1n \\le \\left(\\frac{\\sqrt2}{3}\\right)^n,$$ geometrische Reihe mit $\\frac{\\sqrt2}{3} < 1$ → absolut konvergent',
    },
    {
      term: 'Geometrische Reihe in ℂ',
      def: '**In Worten:** Wie im Reellen, nur mit dem komplexen Betrag: konvergent für $|z| < 1$.\n\n**Formal:** $$\\sum_{n=0}^{\\infty} z^n = \\frac{1}{1 - z}$$ für alle $z \\in \\mathbb{C}$ mit $|z| < 1$',
      calc: '1. Reihe auf die Form $\\sum c\\,z^n$ bringen\n2. $|z| < 1$ prüfen\n3. Wert $\\frac{c}{1 - z}$ ausrechnen, komplex dividieren\n\n$\\sum_{n=0}^{\\infty} \\left(\\frac{i}{2}\\right)^n$: $\\left|\\frac i2\\right| = \\frac12 < 1$, Wert $$\\frac{1}{1 - i/2} = \\frac{2}{2 - i} = \\frac{2(2 + i)}{5} = \\frac45 + \\frac25 i$$',
    },
    {
      term: 'Quotientenkriterium in ℂ',
      use: 'absolute Konvergenz oder Divergenz zeigen',
      def: '**In Worten:** Ist der Betrag des Quotienten aufeinanderfolgender Glieder ab einem Index durch ein $q < 1$ beschränkt, konvergiert die Reihe absolut; ist er stets $\\ge 1$, divergiert sie. Wurzelkriterium analog.\n\n**Formal:**\n- $\\left|\\frac{a_{n+1}}{a_n}\\right| \\le q < 1$ für $n > N$ $\\Rightarrow$ $\\sum a_n$ absolut konvergent\n- $\\left|\\frac{a_{n+1}}{a_n}\\right| \\ge 1$ für $n > N$ $\\Rightarrow$ $\\sum a_n$ divergent',
      calc: '1. $\\left|\\frac{a_{n+1}}{a_n}\\right|$ bilden und kürzen\n2. Grenzwert $< 1$ → ab einem Index $\\le q < 1$ → absolut konvergent\n\n$a_n = \\frac{(1 + i)^n}{3^n n}$: $$\\begin{aligned}\\left|\\frac{a_{n+1}}{a_n}\\right| &= \\frac{|1 + i|}{3} \\cdot \\frac{n}{n + 1}\\\\ &= \\frac{\\sqrt2}{3} \\cdot \\frac{n}{n + 1} \\to \\frac{\\sqrt2}{3} < 1\\end{aligned}$$ → absolut konvergent',
    },

    { chapter: '4.3 Komplexe Exponentialfunktion' },
    {
      term: 'Komplexe Exponentialfunktion',
      def: '**In Worten:** Wie im Reellen über die Exponentialreihe definiert; sie konvergiert für jedes $z \\in \\mathbb{C}$ absolut.\n\n**Formal:** $$e^z = \\exp(z) = \\sum_{n=0}^{\\infty} \\frac{z^n}{n!}, \\quad z \\in \\mathbb{C}$$\n- $e^0 = 1$, $\\;e^{z + w} = e^z e^w$, $\\;\\overline{e^z} = e^{\\bar z}$',
      calc: 'Absolute Konvergenz mit dem Quotientenkriterium:\n1. $a_n = \\frac{z^n}{n!}$\n2. $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{|z|^{n+1} n!}{(n + 1)!\\,|z|^n} = \\frac{|z|}{n + 1}$\n3. $\\frac{|z|}{n + 1} \\to 0 < 1$ für jedes feste $z$ → absolut konvergent für alle $z \\in \\mathbb{C}$',
    },
    {
      term: 'Formel von Euler',
      def: '**In Worten:** $e^{ix}$ ist die Zahl auf dem Einheitskreis mit Winkel $x$: Realteil $\\cos x$, Imaginärteil $\\sin x$.\n\n**Formal:** $$e^{ix} = \\cos x + i \\sin x, \\quad x \\in \\mathbb{R}$$\n- $\\cos x = \\text{Re}\\,e^{ix}$, $\\sin x = \\text{Im}\\,e^{ix}$ (mögliche Definition von $\\sin$, $\\cos$)\n- Polardarstellung: $$z = r(\\cos\\varphi + i\\sin\\varphi) = r e^{i\\varphi}$$ mit $r = |z|$, $\\varphi = \\arg z$',
    },
    {
      term: 'Betrag von e^{ix}',
      def: '**In Worten:** Für reelles $x$ liegt $e^{ix}$ auf dem Einheitskreis.\n\n**Formal:** $$|e^{ix}| = 1 \\quad \\text{für alle } x \\in \\mathbb{R}$$',
      calc: '1. $|w|^2 = w \\bar w$ verwenden\n2. $\\overline{e^{ix}} = e^{\\overline{ix}} = e^{-ix}$\n3. $|e^{ix}|^2 = e^{ix} e^{-ix} = e^0 = 1$ → $|e^{ix}| = 1$',
    },
    {
      term: 'eᶻ für z = x + iy',
      use: 'komplexe Exponentialwerte berechnen',
      def: '$$e^{x + iy} = e^x e^{iy} = e^x(\\cos y + i \\sin y)$$\n- Betrag $|e^z| = e^x$, Argument $y$\n- $e^{ix}$ ist $2\\pi$-periodisch: $e^{i(x + 2\\pi)} = e^{ix}$ (die reelle $e^x$ ist dagegen streng monoton)',
      calc: '1. $z$ in Realteil $x$ und Imaginärteil $y$ zerlegen\n2. $e^z = e^x(\\cos y + i\\sin y)$\n3. $\\cos y$, $\\sin y$ auswerten, ausmultiplizieren\n\n$e^{1 + i\\pi/2} = e\\left(\\cos\\frac\\pi2 + i\\sin\\frac\\pi2\\right) = e\\,i$',
    },
    {
      term: 'Reihen für Sinus und Kosinus',
      def: '$$\\begin{aligned} \\cos x &= \\sum_{k=0}^{\\infty} (-1)^k \\frac{x^{2k}}{(2k)!} \\\\ &= 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\ldots \\end{aligned}$$ $$\\begin{aligned} \\sin x &= \\sum_{k=0}^{\\infty} (-1)^k \\frac{x^{2k+1}}{(2k + 1)!} \\\\ &= x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\ldots \\end{aligned}$$\n- beide absolut konvergent für alle $x \\in \\mathbb{R}$ (Majorante: Exponentialreihe)',
      calc: 'Herleitung aus der Euler-Formel:\n1. $z = ix$ in $e^z = \\sum \\frac{z^n}{n!}$ einsetzen\n2. Potenzen von $i$: $i^{2k} = (-1)^k$, $i^{2k+1} = (-1)^k i$\n3. Summanden nach geraden ($n = 2k$, reell) und ungeraden ($n = 2k + 1$, imaginär) Indizes sortieren\n4. Realteil $= \\cos x$, Imaginärteil $= \\sin x$ (Euler-Formel)',
    },

    { chapter: '4.4 Potenzreihen' },
    {
      term: 'Potenzreihe',
      def: 'Reihe der Form $$\\sum_{n=0}^{\\infty} a_n (z - z_0)^n$$ mit Koeffizienten $a_n \\in \\mathbb{R}$ oder $\\mathbb{C}$ und Zentrum $z_0 \\in \\mathbb{C}$.\n- Beispiele: $e^z$, $\\sin x$, $\\cos x$ (Zentrum 0)\n- Konvergenzmenge $$M = \\{z \\in \\mathbb{C} \\mid \\sum a_n z^n \\text{ konvergiert}\\}$$ – im Wesentlichen eine Kreisscheibe bzw. ein Intervall',
    },
    {
      term: 'Konvergenzradius',
      def: '**In Worten:** Der Konvergenzradius ist der größte Abstand zum Zentrum, bis zu dem die Potenzreihe konvergiert.\n\n**Formal:** $$R = \\sup\\{|z| \\mid z \\in M\\}$$\n- konvergiert die Reihe in $w$, dann absolut für alle $|z| < |w|$ (Vergleich mit geometrischer Reihe, $q = \\frac{|z|}{|w|} < 1$)\n- also $$B_R(0) = \\{z \\mid |z| < R\\} \\subset M$$',
    },
    {
      term: 'Konvergenzverhalten von Potenzreihen',
      def: '**In Worten:** Innerhalb des Konvergenzradius konvergiert die Reihe absolut, außerhalb divergiert sie; auf dem Rand ist alles möglich (Satz 4.1).\n\n**Formal:** Es gibt $R \\in [0, \\infty]$ mit\n- $R = 0$: Konvergenz nur für $z = 0$\n- $0 < R < \\infty$: absolut konvergent für $|z| < R$, divergent für $|z| > R$\n- $R = +\\infty$: absolut konvergent für alle $z \\in \\mathbb{C}$\n- reell: konvergent auf $(-R, R)$; $x = \\pm R$ einzeln prüfen',
    },
    {
      term: 'Konvergenzradius berechnen',
      use: 'Konvergenzradius bestimmen',
      def: '**In Worten:** Existiert einer der beiden Grenzwerte, liefert er direkt den Konvergenzradius.\n\n**Formal:** $$R = \\lim_{n \\to \\infty} \\frac{|a_n|}{|a_{n+1}|}$$ oder $$R = \\lim_{n \\to \\infty} \\frac{1}{\\sqrt[n]{|a_n|}}$$\n- Achtung: $\\frac{|a_n|}{|a_{n+1}|}$ – umgekehrt wie beim Quotientenkriterium',
      calc: '1. Koeffizienten $a_n$ ablesen (alles vor $z^n$)\n2. Quotientenformel (bei Fakultäten, Brüchen) oder Wurzelformel (bei $n$-ten Potenzen) verwenden\n3. Grenzwert ausrechnen → $R$\n\n- $\\sum x^n$: $a_n = 1$ → $R = 1$\n- $\\sum \\frac{x^n}{n}$: $R = \\lim \\frac{n + 1}{n} = 1$\n- $\\sum \\frac{x^n}{n^2}$: $R = \\lim \\frac{(n + 1)^2}{n^2} = 1$\n- $\\sum \\frac{z^n}{n!}$: $R = \\lim (n + 1) = \\infty$',
    },
    {
      term: 'Konvergenzmenge reeller Potenzreihen',
      use: 'Konvergenzbereich mit Randpunkten bestimmen',
      def: 'Konvergenzmenge $M$ einer reellen Potenzreihe $\\sum a_n x^n$: Intervall $(-R, R)$ plus die Randpunkte, in denen die Reihe konvergiert.',
      calc: '1. $R$ berechnen → $(-R, R) \\subset M$\n2. $x = R$ und $x = -R$ einsetzen\n3. die entstehenden Zahlenreihen einzeln prüfen (harmonisch, Leibniz, Majorante)\n\n- $\\sum x^n$: bei $\\pm 1$ divergent → $M = (-1, 1)$\n- $\\sum \\frac{x^n}{n}$: $x = 1$ harmonisch (divergent), $x = -1$ Leibniz (konvergent) → $M = [-1, 1)$\n- $\\sum \\frac{x^n}{n^2}$: bei $\\pm 1$ Majorante $\\sum \\frac{1}{n^2}$ → $M = [-1, 1]$',
    },
    {
      term: 'Limes superior und Limes inferior',
      def: '**In Worten:** $\\limsup$ ist der größte, $\\liminf$ der kleinste Grenzwert konvergenter Teilfolgen (größter bzw. kleinster Häufungspunkt) – nicht der größte oder kleinste Folgenwert.\n\n**Formal:** $$\\begin{aligned} \\liminf_{n \\to \\infty} x_n &= \\sup_{n} \\big(\\inf\\{x_m \\mid m > n\\}\\big) \\\\ \\limsup_{n \\to \\infty} x_n &= \\inf_{n} \\big(\\sup\\{x_m \\mid m > n\\}\\big) \\end{aligned}$$\n- nach oben unbeschränkt: $\\limsup = +\\infty$; nach unten unbeschränkt: $\\liminf = -\\infty$\n- konvergent ⇔ $\\limsup = \\liminf = \\lim$',
      calc: '1. Teilfolgen suchen, die konvergieren (z. B. gerade/ungerade Indizes)\n2. deren Grenzwerte bestimmen\n3. größter → $\\limsup$, kleinster → $\\liminf$\n4. endlich viele Ausreißer ändern nichts\n\n$x_n = (-1)^n$: $x_{2k} \\to 1$, $x_{2k+1} \\to -1$ → $\\limsup = 1$, $\\liminf = -1$; ebenso, wenn $x_{10} = 20$ und $x_{12} = -47$ gesetzt werden',
    },
    {
      term: 'Formel von Cauchy-Hadamard',
      use: 'Konvergenzradius bestimmen, wenn kein Grenzwert existiert',
      def: '**In Worten:** Der Konvergenzradius ist immer der Kehrwert des Limes superior von $\\sqrt[n]{|a_n|}$ – auch wenn die Grenzwerte der einfachen Formeln nicht existieren (Satz 4.2).\n\n**Formal:** $$R = \\frac{1}{\\limsup_{n \\to \\infty} \\sqrt[n]{|a_n|}}$$ mit $R = +\\infty$ bei $\\limsup = 0$ und $R = 0$ bei $\\limsup = +\\infty$',
      calc: '1. Koeffizienten $a_n$ aufschreiben (auch die Nullen!)\n2. Folge $\\sqrt[n]{|a_n|}$ bilden\n3. größten Häufungspunkt bestimmen → $\\limsup$\n4. $R = 1 / \\limsup$\n\n$\\sum z^{n^2} = 1 + z + z^4 + z^9 + \\ldots$: $a_n = 1$ für $n = k^2$, sonst 0 → $\\sqrt[n]{|a_n|} \\in \\{0, 1\\}$, $\\limsup = 1$ → $R = 1$',
    },
    {
      term: 'Potenzreihe mit Zentrum z₀',
      use: 'Konvergenzkreis bestimmen',
      def: '$\\sum a_n (z - z_0)^n$: Konvergenzradius $R$ wie bei Zentrum 0 berechnen.\n- absolut konvergent in $$B_R(z_0) = \\{z \\in \\mathbb{C} \\mid |z - z_0| < R\\}$$\n- divergent für $|z - z_0| > R$\n- Rand $|z - z_0| = R$ einzeln prüfen',
      calc: '1. $a_n$ ablesen (Faktor vor $(z - z_0)^n$)\n2. $R$ wie üblich berechnen\n3. Kreisscheibe um $z_0$ mit Radius $R$ angeben\n\n$\\sum \\frac{(z - 1)^n}{2^n}$: $a_n = 2^{-n}$, $R = \\lim \\frac{2^{-n}}{2^{-n-1}} = 2$ → konvergent für $|z - 1| < 2$',
    },

    { chapter: "5.1 Ableitung, Rechenregeln" },
    {
      term: "Differenzierbarkeit und Ableitung",
      use: "Ableitung nach der Definition berechnen",
      def: "**In Worten:** Die Ableitung ist die Steigung der Tangente: der Grenzwert der Sekantensteigungen, wenn der zweite Punkt gegen $x_0$ rückt.\n\n**Formal:** $f\\colon D \\subset \\mathbb{R} \\to \\mathbb{R}$ heißt in $x_0 \\in D$ differenzierbar, falls\n$$f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$$\nexistiert.\n- $f$ differenzierbar auf $D$: in jedem $x \\in D$ differenzierbar\n- $\\frac{f(x_0 + h) - f(x_0)}{h}$ = Differenzenquotient (Sekantensteigung)",
      calc: "1. Differenzenquotient $\\frac{f(x + h) - f(x)}{h}$ aufstellen\n2. Zähler ausmultiplizieren bzw. vereinfachen, bis sich $h$ kürzen lässt\n3. Grenzwert $h \\to 0$ bilden\n\n- $f(x) = ax + b$: $\\frac{a(x + h) + b - (ax + b)}{h} = a$ → $f'(x) = a$\n- $g(x) = x^2$: $\\frac{(x + h)^2 - x^2}{h} = 2x + h$ → $g'(x) = 2x$\n- konstante Funktion: $f(x) = c$ → $f'(x) = 0$",
    },
    {
      term: "Differenzierbar ⇒ stetig",
      def: "**In Worten:** Jede differenzierbare Funktion ist stetig; umgekehrt gibt es stetige Funktionen, die nicht differenzierbar sind (Satz 5.1).\n\n**Formal:** $f$ differenzierbar in $x_0$ $\\Rightarrow$ $f$ stetig in $x_0$, denn\n$$\\begin{aligned} &\\lim_{h \\to 0} \\big(f(x_0 + h) - f(x_0)\\big) \\\\ &= \\lim_{h \\to 0} h \\cdot \\frac{f(x_0 + h) - f(x_0)}{h} \\\\ &= 0 \\cdot f'(x_0) = 0 \\end{aligned}$$\n- Gegenbeispiel zur Umkehrung: $f(x) = |x|$ ist in $0$ stetig, aber nicht differenzierbar",
    },
    {
      term: "Nicht-Differenzierbarkeit nachweisen",
      use: "Zeigen, dass f in x₀ nicht differenzierbar ist",
      def: "$f$ ist in $x_0$ nicht differenzierbar, wenn der Grenzwert des Differenzenquotienten nicht existiert – z. B. weil die einseitigen Grenzwerte verschieden sind (Knick, keine Tangente).",
      calc: "1. Differenzenquotient für $h > 0$ und für $h < 0$ getrennt aufstellen\n2. einseitige Grenzwerte $h \\to 0^+$ und $h \\to 0^-$ berechnen\n3. verschieden (oder einer existiert nicht) → nicht differenzierbar\n\n$f(x) = |x|$, $x_0 = 0$: für $h > 0$ ist $\\frac{|h|}{h} = 1$, für $h < 0$ ist $\\frac{|h|}{h} = -1$ → $\\lim_{h \\to 0^+} = 1 \\neq -1 = \\lim_{h \\to 0^-}$",
    },
    {
      term: "Tangente und lineare Approximation",
      use: "Tangentengleichung aufstellen",
      def: "**In Worten:** Die Tangente in $x_0$ ist die Gerade durch $(x_0, f(x_0))$ mit Steigung $f'(x_0)$; sie approximiert $f$ nahe $x_0$ am besten.\n\n**Formal:**\n$$g(x) = f(x_0) + f'(x_0)(x - x_0)$$",
      calc: "1. $f(x_0)$ berechnen\n2. $f'(x)$ bestimmen und $f'(x_0)$ einsetzen\n3. in $y = f(x_0) + f'(x_0)(x - x_0)$ einsetzen und vereinfachen\n\n$f(x) = x^2$ in $x_0 = 1$: $f(1) = 1$, $f'(1) = 2$ → $y = 1 + 2(x - 1) = 2x - 1$",
    },
    {
      term: "Summen-, Produkt- und Quotientenregel",
      def: "**In Worten:** Sind $f$ und $g$ in $x_0$ differenzierbar, dann auch Summe, Produkt und (für $g(x_0) \\neq 0$) Quotient (Satz 5.2).\n\n**Formal:**\n$$(f + g)' = f' + g'$$\n$$(fg)' = f'g + fg'$$\n$$\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$$\n- Faktorregel: $(cf)' = c f'$",
    },
    {
      term: "Potenzregel",
      def: "$$(x^n)' = n x^{n-1}$$\n- gilt für $n \\in \\mathbb{N}$ (Induktion mit der Produktregel)\n- negative Potenzen (Quotientenregel): $(x^{-n})' = -n x^{-n-1}$\n- rationale Potenzen $r \\in \\mathbb{Q}$: $(x^r)' = r x^{r-1}$ für $x > 0$\n- Wurzel: $$(\\sqrt{x})' = \\left(x^{\\frac{1}{2}}\\right)' = \\frac{1}{2\\sqrt{x}}$$",
    },
    {
      term: "Ableitung von Potenzreihen",
      def: "**In Worten:** Potenzreihen darf man gliedweise ableiten; der Konvergenzradius bleibt gleich (Satz 5.3).\n\n**Formal:** $f(x) = \\sum_{n=0}^{\\infty} a_n x^n$ mit Konvergenzradius $R > 0$ ist auf $(-R, R)$ differenzierbar mit\n$$f'(x) = \\sum_{n=1}^{\\infty} n a_n x^{n-1}$$\n- daraus: $(e^x)' = e^x$, $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$",
    },
    {
      term: "Ableitungen elementarer Funktionen",
      def: "- $(e^x)' = e^x$\n- $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$\n- $(\\tan x)' = \\frac{1}{\\cos^2 x}$\n- $(\\ln x)' = \\frac{1}{x}$ für $x > 0$\n- $(a^x)' = a^x \\ln a$ für $a > 0$\n- $(\\arcsin x)' = \\frac{1}{\\sqrt{1 - x^2}}$\n- $(\\arccos x)' = -\\frac{1}{\\sqrt{1 - x^2}}$\n- $(\\arctan x)' = \\frac{1}{1 + x^2}$",
    },
    {
      term: "Kettenregel",
      use: "Verkettete Funktionen ableiten",
      def: "**In Worten:** Ableitung einer Verkettung = äußere Ableitung (an der inneren Funktion ausgewertet) mal innere Ableitung (Satz 5.4).\n\n**Formal:** $f$ differenzierbar in $x_0$, $g$ differenzierbar in $f(x_0)$:\n$$(g \\circ f)'(x_0) = g'\\big(f(x_0)\\big) \\cdot f'(x_0)$$",
      calc: "1. äußere Funktion $g$ und innere Funktion $f$ bestimmen (bei mehrfacher Verkettung von außen nach innen zerlegen)\n2. äußere Ableitung bilden, innere Funktion unverändert einsetzen\n3. mit der Ableitung der inneren Funktion multiplizieren\n4. bei Produkten zusätzlich die Produktregel\n\n- $h(x) = \\cos(x^5 + 2x^2 + 1)$: $$h'(x) = -\\sin(x^5 + 2x^2 + 1)\\,(5x^4 + 4x)$$\n- $h(x) = \\sin(x^4 - x)^5$: $$h'(x) = 5\\sin(x^4 - x)^4 \\cos(x^4 - x)\\,(4x^3 - 1)$$\n- $h(x) = x^3 \\sin(x^2)$: $$h'(x) = 3x^2 \\sin(x^2) + 2x^4 \\cos(x^2)$$",
    },
    {
      term: "Höhere Ableitungen und Cⁿ",
      use: "Höhere Ableitungen berechnen",
      def: "- **Ableitungsfunktion:** $f'\\colon x \\mapsto f'(x)$\n- **stetig differenzierbar:** $f'$ ist stetig\n- **zweite Ableitung:** $f'' = (f')'$, allgemein $n$-te Ableitung $f^{(n)}$\n- $C^n(I)$: Menge der $n$-mal stetig differenzierbaren Funktionen auf $I$ (Ableitungen bis zur Stufe $n$ stetig)",
      calc: "1. nacheinander ableiten: $f'$, dann $f''$, …\n2. Muster erkennen (z. B. Periodizität bei $\\sin$, $\\cos$)\n\n- $f(x) = x^3 - 7x^2 + 2x - 3$: $f' = 3x^2 - 14x + 2$, $f'' = 6x - 14$, $f''' = 6$, $f^{(4)} = 0$\n- $f(x) = e^x$: $f^{(n)}(x) = e^x$\n- $f(x) = A\\sin(\\omega x) + B\\cos(\\omega x)$ erfüllt $f'' + \\omega^2 f = 0$",
    },

    { chapter: "5.2 Extremstellen, Mittelwertsatz" },
    {
      term: "Globale und lokale Extrema",
      def: "- **globales Maximum** $x_0 \\in D$: $f(x_0) \\ge f(x)$ für alle $x \\in D$\n- **lokales Maximum** $x_0$: es gibt $\\varepsilon > 0$ mit $f(x_0) \\ge f(x)$ für alle $x \\in D \\cap (x_0 - \\varepsilon, x_0 + \\varepsilon)$\n- Minima entsprechend mit $\\le$; Maxima und Minima heißen Extrema\n- jedes globale Extremum ist lokal\n- mehrere globale Maxima haben denselben Funktionswert, lokale nicht unbedingt",
    },
    {
      term: "Notwendige Bedingung für Extrema",
      def: "**In Worten:** In einem lokalen Extremum im Innern hat der Graph eine waagerechte Tangente (Satz 5.5).\n\n**Formal:** $f$ differenzierbar auf $(a, b)$, $x_0 \\in (a, b)$ lokales Extremum $\\Rightarrow$\n$$f'(x_0) = 0$$\n- **stationärer Punkt:** Stelle mit $f'(x) = 0$\n- nur notwendig: $f(x) = x^3$ hat $f'(0) = 0$, aber kein Extremum in $0$",
    },
    {
      term: "Extremwerte auf [a, b] bestimmen",
      use: "Globales Maximum und Minimum finden",
      def: "Kandidaten für Extremstellen von $f\\colon [a, b] \\to \\mathbb{R}$:\n- die Randpunkte $a$, $b$\n- Punkte, in denen $f$ nicht differenzierbar ist\n- die stationären Punkte in $(a, b)$",
      calc: "1. $f'(x)$ berechnen\n2. $f'(x) = 0$ in $(a, b)$ lösen → stationäre Punkte\n3. Stellen ohne Ableitung und die Randpunkte dazunehmen\n4. $f$ an allen Kandidaten auswerten\n5. größter Wert = globales Maximum, kleinster = globales Minimum\n\n$f(x) = 2x^3 - 9x^2 + 12x$ auf $[0, 3]$: $f'(x) = 6x^2 - 18x + 12 = 0$ → $x = 1, 2$; $f(0) = 0$, $f(1) = 5$, $f(2) = 4$, $f(3) = 9$ → Max. in $3$, Min. in $0$",
    },
    {
      term: "Satz von Rolle",
      def: "**In Worten:** Hat eine glatte Funktion an beiden Rändern denselben Wert, gibt es dazwischen eine waagerechte Tangente (Satz 5.6).\n\n**Formal:** $f\\colon [a, b] \\to \\mathbb{R}$ stetig, auf $(a, b)$ differenzierbar, $f(a) = f(b)$ $\\Rightarrow$ es gibt $x_0 \\in (a, b)$ mit\n$$f'(x_0) = 0$$",
    },
    {
      term: "Mittelwertsatz der Differentialrechnung",
      def: "**In Worten:** Es gibt eine Stelle, an der die Tangente parallel zur Sekante durch die Randpunkte ist (Satz 5.7).\n\n**Formal:** $f\\colon [a, b] \\to \\mathbb{R}$ stetig, auf $(a, b)$ differenzierbar $\\Rightarrow$ es gibt $x_0 \\in (a, b)$ mit\n$$f'(x_0) = \\frac{f(b) - f(a)}{b - a}$$\n- Beweis: Satz von Rolle für $g(x) = f(x) - (x - a)\\frac{f(b) - f(a)}{b - a}$",
    },
    {
      term: "Abschätzung mit dem Mittelwertsatz",
      use: "Funktionsdifferenzen abschätzen",
      def: "**In Worten:** Ist die Ableitung beschränkt, ändert sich die Funktion höchstens um Schranke mal Abstand (Sensitivität).\n\n**Formal:** $|f'(x)| \\le M$ für alle $x \\in (a, b)$ $\\Rightarrow$\n$$|f(b) - f(a)| \\le M\\,|b - a|$$\n- die Zwischenstelle $x_0$ muss nicht berechnet werden",
      calc: "1. $f'$ berechnen\n2. Schranke $M$ mit $|f'(x)| \\le M$ auf dem Intervall finden\n3. $|f(b) - f(a)| \\le M|b - a|$ hinschreiben\n\n$f(x) = \\sin x$: $|f'(x)| = |\\cos x| \\le 1$ → $$|\\sin b - \\sin a| \\le |b - a|$$",
    },

    { chapter: "5.3 Monotonie, Krümmung" },
    {
      term: "Monotone Funktionen",
      def: "Für alle $x_1, x_2 \\in D$ mit $x_1 < x_2$:\n- **monoton wachsend:** $f(x_1) \\le f(x_2)$\n- **streng monoton wachsend:** $f(x_1) < f(x_2)$\n- fallend bzw. streng fallend entsprechend mit $\\ge$ bzw. $>$",
    },
    {
      term: "Monotonie und Ableitung",
      use: "Monotoniebereiche bestimmen",
      def: "**In Worten:** Das Vorzeichen der Ableitung bestimmt die Monotonie (Satz 5.8).\n\n**Formal:** $f$ stetig auf $[a, b]$, differenzierbar auf $(a, b)$:\n- $f$ monoton wachsend $\\iff$ $f'(x) \\ge 0$ für alle $x \\in (a, b)$\n- $f$ monoton fallend $\\iff$ $f'(x) \\le 0$ für alle $x \\in (a, b)$\n- $f' > 0$ $\\Rightarrow$ streng wachsend; $f' < 0$ $\\Rightarrow$ streng fallend\n- Umkehrung falsch: $x^3$ ist streng wachsend, aber $f'(0) = 0$",
      calc: "1. $f'(x)$ berechnen und faktorisieren\n2. Nullstellen von $f'$ und Definitionslücken bestimmen\n3. Vorzeichen von $f'$ auf jedem Teilintervall bestimmen (Vorzeichentabelle)\n4. $f' > 0$: streng wachsend, $f' < 0$: streng fallend\n\n$f(x) = 2x^3 - 9x^2 + 12x$: $f'(x) = 6(x - 1)(x - 2)$ → wachsend auf $(-\\infty, 1]$ und $[2, \\infty)$, fallend auf $[1, 2]$",
    },
    {
      term: "Extremumtest mit Vorzeichenwechsel",
      use: "Stationäre Punkte klassifizieren",
      def: "**In Worten:** Wechselt $f'$ in einem stationären Punkt das Vorzeichen, liegt ein Extremum vor (Satz 5.9).\n\n**Formal:** $f'(x_0) = 0$ und für ein $\\varepsilon > 0$:\n- $f' < 0$ links, $f' > 0$ rechts von $x_0$ → lokales Minimum\n- $f' > 0$ links, $f' < 0$ rechts → lokales Maximum\n- kein Vorzeichenwechsel → kein Extremum\n- gilt auch, wenn $f$ in $x_0$ nicht differenzierbar ist\n- Randpunkt $a$: $f' < 0$ auf $(a, a + \\varepsilon)$ → lokales Maximum, $f' > 0$ → lokales Minimum",
      calc: "1. $f'$ berechnen, faktorisieren, Nullstellen bestimmen\n2. Vorzeichentabelle von $f'$\n3. Wechsel $- \\to +$: Minimum, $+ \\to -$: Maximum, keiner: kein Extremum\n4. Randpunkte über das Vorzeichen von $f'$ daneben einordnen\n\n$x^2\\sqrt{1 - x^2}$ auf $[-1, 1]$: $f'$ hat Vorzeichen $+, -, +, -$ → Min. in $0$, Max. in $\\pm\\sqrt{2/3}$, Ränder lokale Minima",
    },
    {
      term: "Extremumtest mit zweiter Ableitung",
      def: "**In Worten:** In einem stationären Punkt entscheidet das Vorzeichen der zweiten Ableitung (Satz 5.10).\n\n**Formal:** $f$ zweimal stetig differenzierbar, $f'(x_0) = 0$:\n- $f''(x_0) < 0$ → lokales Maximum\n- $f''(x_0) > 0$ → lokales Minimum\n- $f''(x_0) = 0$ → keine Aussage; Vorzeichenwechsel-Test verwenden",
    },
    {
      term: "Konvex und konkav",
      def: "**In Worten:** Konvex: Der Graph liegt unterhalb jeder Sekante (Linkskurve). Konkav: oberhalb jeder Sekante (Rechtskurve).\n\n**Formal:** $f\\colon [a, b] \\to \\mathbb{R}$ heißt konvex, falls für alle $c < d$ in $I$ und $t \\in (0, 1)$\n$$f\\big(tc + (1 - t)d\\big) \\le t f(c) + (1 - t) f(d)$$\n- mit $<$: strikt (streng) konvex\n- konkav bzw. streng konkav: $\\ge$ bzw. $>$",
    },
    {
      term: "Konvexität und zweite Ableitung",
      def: "**In Worten:** Das Vorzeichen der zweiten Ableitung bestimmt die Krümmung (Satz 5.11).\n\n**Formal:** $f$ zweimal stetig differenzierbar auf $(a, b)$:\n- $f$ konvex $\\iff$ $f''(x) \\ge 0$ für alle $x \\in (a, b)$\n- $f$ konkav $\\iff$ $f''(x) \\le 0$ für alle $x \\in (a, b)$\n- $f'' > 0$ $\\Rightarrow$ streng konvex, $f'' < 0$ $\\Rightarrow$ streng konkav\n- Umkehrung falsch: $x^4$ ist streng konvex, aber $f''(0) = 0$\n- Beispiele: $x^2$ und $e^x$ sind strikt konvex",
    },
    {
      term: "Wendepunkt",
      use: "Wendepunkte bestimmen",
      def: "**In Worten:** An einem Wendepunkt wechselt der Graph seine Krümmungsrichtung.\n\n**Formal:** $x_0 \\in (a, b)$ heißt Wendepunkt, wenn es $\\varepsilon > 0$ gibt mit: $f$ konvex auf $(x_0 - \\varepsilon, x_0)$ und konkav auf $(x_0, x_0 + \\varepsilon)$ oder umgekehrt.\n- notwendig: $f''(x_0) = 0$\n- hinreichend: $f''(x_0) = 0$ und Vorzeichenwechsel von $f''$\n- hinreichend: $f''(x_0) = 0$ und $f'''(x_0) \\neq 0$",
      calc: "1. $f''$ berechnen\n2. $f''(x) = 0$ lösen → Kandidaten\n3. Vorzeichenwechsel von $f''$ prüfen oder $f'''(x_0) \\neq 0$ nachrechnen\n\n$f(x) = x^3$: $f''(x) = 6x = 0$ → $x_0 = 0$; $f'''(0) = 6 \\neq 0$ → Wendepunkt",
    },

    { chapter: "5.3 Umkehrfunktionen, Logarithmus" },
    {
      term: "Injektiv, surjektiv, bijektiv",
      def: "Für $f\\colon X \\to Y$ mit Bild $f(X) = \\{y \\in Y \\mid y = f(x),\\ x \\in X\\}$:\n- **surjektiv:** $f(X) = Y$ – jedes $y$ wird mindestens einmal angenommen\n- **injektiv:** $f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$ – kein $y$ wird zweimal angenommen\n- **bijektiv:** injektiv und surjektiv",
    },
    {
      term: "Umkehrfunktion",
      use: "Umkehrfunktion berechnen",
      def: "**In Worten:** Die Umkehrfunktion macht $f$ rückgängig; sie existiert nur für bijektive $f$.\n\n**Formal:** $f\\colon A \\to B$ bijektiv. $f^{-1}\\colon B \\to A$ ordnet $y$ das $x$ mit $f(x) = y$ zu:\n$$f^{-1}\\big(f(x)\\big) = x, \\qquad f\\big(f^{-1}(y)\\big) = y$$\n- $f^{-1}$ nicht mit $\\frac{1}{f}$ verwechseln\n- Existenz hängt vom Definitionsbereich ab: $x^2$ ist auf $[0, \\infty)$ umkehrbar ($\\sqrt{y}$), auf $[-1, 1]$ nicht",
      calc: "1. Bijektivität prüfen (z. B. streng monoton)\n2. $y = f(x)$ nach $x$ auflösen\n3. $f^{-1}(y)$ ablesen, Definitions- und Wertebereich tauschen\n\n$f(x) = 2x + 3$: $y = 2x + 3 \\iff x = \\frac{1}{2}(y - 3)$ → $$f^{-1}(y) = \\frac{1}{2}(y - 3)$$",
    },
    {
      term: "Existenz der Umkehrfunktion",
      def: "**In Worten:** Streng monotone Funktionen sind umkehrbar; ist $f$ zusätzlich stetig, ist auch $f^{-1}$ stetig (Satz 5.12).\n\n**Formal:** $f\\colon [a, b] \\to \\mathbb{R}$ streng monoton wachsend $\\Rightarrow$ $f\\colon [a, b] \\to f([a, b])$ bijektiv, $f^{-1}$ streng monoton wachsend.\n- $f$ zusätzlich stetig: $f^{-1}$ stetig und $f([a, b]) = [f(a), f(b)]$\n- entsprechend für streng monoton fallende $f$",
    },
    {
      term: "Ableitung der Umkehrfunktion",
      use: "Ableitung von arcsin, ln & Co. herleiten",
      def: "**In Worten:** Die Ableitung der Umkehrfunktion ist der Kehrwert der Ableitung von $f$ an der zugehörigen Stelle (Satz 5.13).\n\n**Formal:** $f$ stetig, streng monoton, differenzierbar in $x_0$ mit $f'(x_0) \\neq 0$, $y_0 = f(x_0)$:\n$$\\left(f^{-1}\\right)'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'\\big(f^{-1}(y_0)\\big)}$$",
      calc: "1. $y = f(x)$, $x = f^{-1}(y)$ schreiben\n2. $\\left(f^{-1}\\right)'(y) = \\frac{1}{f'(x)}$ ansetzen\n3. $f'(x)$ mit einer Identität durch $y$ ausdrücken\n\n$\\arcsin$: $x = \\arcsin y$, $f = \\sin$ → $$(\\arcsin y)' = \\frac{1}{\\cos x} = \\frac{1}{\\sqrt{1 - \\sin^2 x}} = \\frac{1}{\\sqrt{1 - y^2}}$$\n$\\ln$: $(\\ln y)' = \\frac{1}{\\exp(\\ln y)} = \\frac{1}{y}$",
    },
    {
      term: "Natürlicher Logarithmus",
      def: "**In Worten:** $\\ln$ ist die Umkehrfunktion der streng monoton wachsenden Exponentialfunktion.\n\n**Formal:** $\\ln\\colon (0, +\\infty) \\to \\mathbb{R}$ mit\n- $\\ln(e^x) = x$, $e^{\\ln y} = y$\n- $\\ln(ab) = \\ln a + \\ln b$\n- $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$\n- $\\ln 1 = 0$\n- $(\\ln x)' = \\frac{1}{x}$",
    },
    {
      term: "Allgemeine Potenz aˣ",
      use: "Funktionen wie xˣ ableiten",
      def: "**In Worten:** Mit dem Logarithmus lassen sich Potenzen mit beliebigem reellem Exponenten definieren.\n\n**Formal:** Für $a > 0$, $x \\in \\mathbb{R}$:\n$$a^x = e^{x \\ln a}$$\n- Ableitung (Kettenregel): $(a^x)' = a^x \\ln a$",
      calc: "1. Potenz umschreiben: $f(x)^{g(x)} = e^{g(x) \\ln f(x)}$\n2. mit Ketten- und Produktregel ableiten\n3. $e^{g \\ln f}$ wieder als $f^g$ schreiben\n\n$$(x^x)' = \\left(e^{x \\ln x}\\right)' = e^{x \\ln x}\\left(\\ln x + x \\cdot \\frac{1}{x}\\right) = x^x(\\ln x + 1)$$",
    },

    { chapter: "5.4 Regel von L’Hospital" },
    {
      term: "Regel von L’Hospital",
      use: "Grenzwerte vom Typ 0/0 und ∞/∞ berechnen",
      def: "**In Worten:** Bei Grenzwerten der Form $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$ darf man Zähler und Nenner getrennt ableiten (Satz 5.14).\n\n**Formal:** $f, g$ differenzierbar auf $(a, b)$, $g'(x) \\neq 0$ nahe $b$, und $\\lim_{x \\to b} f = \\lim_{x \\to b} g = 0$ oder $= \\infty$. Existiert $\\lim_{x \\to b} \\frac{f'}{g'}$, so gilt\n$$\\lim_{x \\to b} \\frac{f(x)}{g(x)} = \\lim_{x \\to b} \\frac{f'(x)}{g'(x)}$$\n- $g'(x) \\neq 0$ in einer Umgebung jedes Mal prüfen",
      calc: "1. Typ prüfen: $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$ (sonst nicht anwendbar)\n2. $f'$ und $g'$ getrennt berechnen (keine Quotientenregel!)\n3. $g' \\neq 0$ in einer Umgebung prüfen\n4. $\\lim \\frac{f'}{g'}$ berechnen; ist es wieder $\\frac{0}{0}$, Regel erneut anwenden\n\n$$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = \\lim_{x \\to 0} \\frac{e^x}{1} = 1$$",
    },
    {
      term: "L’Hospital bei 0 · ∞ und ∞ − ∞",
      use: "Grenzwerte vom Typ 0·∞ und ∞−∞ berechnen",
      def: "Unbestimmte Ausdrücke $0 \\cdot \\infty$ und $\\infty - \\infty$ werden erst in einen Quotienten $\\frac{0}{0}$ oder $\\frac{\\infty}{\\infty}$ umgeformt, dann gilt die Regel von L’Hospital.",
      calc: "1. $0 \\cdot \\infty$: $f \\cdot g = \\frac{f}{1/g}$ schreiben\n2. $\\infty - \\infty$: auf einen Hauptnenner bringen\n3. L’Hospital anwenden, ggf. mehrfach\n\n- $$\\lim_{x \\to 0} x \\ln x = \\lim_{x \\to 0} \\frac{\\ln x}{1/x} = \\lim_{x \\to 0} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0} (-x) = 0$$\n- $\\frac{1}{\\sin x} - \\frac{1}{x} = \\frac{x - \\sin x}{x \\sin x}$: zweimal L’Hospital → $\\frac{\\sin x}{2\\cos x - x\\sin x} \\to 0$",
    },

    // ---------- Ordner „Sätze“: alle nummerierten Sätze des Skripts, nach Kapiteln ----------

    { chapter: "Kapitel 1 · Grundlagen", folder: 'Sätze' },
    {
      term: "Satz 1.1 (Additionstheorem)",
      kind: 'satz',
      def: "Für alle $x, y \\in \\mathbb{R}$ gilt\n$$\\cos(x + y) = \\cos x \\cos y - \\sin x \\sin y$$\n$$\\sin(x + y) = \\sin x \\cos y + \\cos x \\sin y$$",
    },

    { chapter: "Kapitel 2 · Folgen und Reihen", folder: 'Sätze' },
    {
      term: "Satz 2.1 (Eindeutigkeit des Grenzwerts)",
      kind: 'satz',
      def: "Sei $(a_n)$ eine konvergente Folge. Dann ist der Grenzwert eindeutig bestimmt.",
    },
    {
      term: "Satz 2.2 (Konvergent ⇒ beschränkt)",
      kind: 'satz',
      def: "Sei $(a_n)$ eine Folge, die gegen eine Zahl $a \\in \\mathbb{R}$ konvergiert. Dann ist die Folge $(a_n)$ beschränkt.",
    },
    {
      term: "Satz 2.3 (Grenzwertsätze für Folgen)",
      kind: 'satz',
      def: "Seien $(a_n)$, $(b_n)$ konvergent mit $\\lim\\limits_{n\\to\\infty} a_n = a$ und $\\lim\\limits_{n\\to\\infty} b_n = b$, wobei $a, b \\in \\mathbb{R}$. Dann gilt:\n(a) $\\lim\\limits_{n\\to\\infty} (a_n + b_n) = a + b$\n(b) $\\lim\\limits_{n\\to\\infty} (a_n b_n) = ab$\n(c) falls $b \\neq 0$: $b_n \\neq 0$ für alle $n > N$ und $\\lim\\limits_{n\\to\\infty} \\frac{a_n}{b_n} = \\frac{a}{b}$\n(d) falls $a_n \\ge 0$: $\\lim\\limits_{n\\to\\infty} \\sqrt{a_n} = \\sqrt{a}$\n(e) $\\lim\\limits_{n\\to\\infty} |a_n| = |a|$",
    },
    {
      term: "Satz 2.4 (Ungleichungen im Grenzwert)",
      kind: 'satz',
      def: "Seien $(a_n)$, $(b_n)$ konvergent mit $\\lim\\limits_{n\\to\\infty} a_n = a$ und $\\lim\\limits_{n\\to\\infty} b_n = b$, wobei $a, b \\in \\mathbb{R}$, und es gelte $a_n \\le b_n$ für alle $n \\ge N$ mit einem $N \\in \\mathbb{N}$. Dann gilt:\n$$a \\le b$$",
    },
    {
      term: "Satz 2.5 (Sandwich-Theorem)",
      kind: 'satz',
      def: "Seien $(a_n)$ und $(b_n)$ konvergent mit demselben Grenzwert:\n$$\\lim_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} b_n = b$$\nErfüllt $(c_n)$ die Ungleichung\n$$a_n \\le c_n \\le b_n \\quad \\text{für alle } n > N,$$\nso ist auch $(c_n)$ konvergent und $\\lim\\limits_{n\\to\\infty} c_n = b$.",
    },
    {
      term: "Satz 2.6 (Monotoniekriterium)",
      kind: 'satz',
      def: "Sei $(a_n)$ eine beschränkte Folge, die entweder monoton steigend oder monoton fallend ist. Dann ist diese Folge konvergent.",
    },
    {
      term: "Satz 2.7 (Cauchy-Konvergenzkriterium)",
      kind: 'satz',
      def: "Eine Folge $(a_n)$ ist genau dann konvergent, wenn es zu jedem $\\varepsilon > 0$ einen Index $N_\\varepsilon$ gibt mit\n$$|a_m - a_n| < \\varepsilon \\quad \\text{für alle } m, n > N_\\varepsilon.$$",
    },
    {
      term: "Satz 2.8 (Konvergenz und Teilfolgen)",
      kind: 'satz',
      def: "Eine Folge $(a_n)$ konvergiert genau dann gegen $a \\in \\mathbb{R}$, wenn alle Teilfolgen $(a_{n_k})$ gegen $a$ konvergieren.",
    },
    {
      term: "Satz 2.9 (Bolzano-Weierstraß)",
      kind: 'satz',
      def: "Jede beschränkte Folge hat (mindestens) eine konvergente Teilfolge.",
    },
    {
      term: "Satz 2.10 (Linearität konvergenter Reihen)",
      kind: 'satz',
      def: "Seien $\\sum_{n=1}^{\\infty} a_n = a$ und $\\sum_{n=1}^{\\infty} b_n = b$ konvergent mit $a, b \\in \\mathbb{R}$. Dann gilt\n$$\\sum_{n=1}^{\\infty} (a_n \\pm b_n) = a \\pm b$$\n$$\\sum_{n=1}^{\\infty} c\\,a_n = c \\sum_{n=1}^{\\infty} a_n \\quad \\text{für alle } c \\in \\mathbb{R}$$",
    },
    {
      term: "Satz 2.11 (Cauchy-Kriterium für Reihen)",
      kind: 'satz',
      def: "Eine Reihe $\\sum_{n=1}^{\\infty} a_n$ ist genau dann konvergent, wenn es zu jedem $\\varepsilon > 0$ einen Index $N_\\varepsilon$ gibt mit\n$$\\left| \\sum_{k=m+1}^{n} a_k \\right| < \\varepsilon \\quad \\text{für alle } n > m > N_\\varepsilon.$$",
    },
    {
      term: "Satz 2.12 (Notwendige Bedingung)",
      kind: 'satz',
      def: "Sei $\\sum_{n=1}^{\\infty} a_n$ eine konvergente Reihe. Dann ist $(a_n)$ eine Nullfolge.\n- nur notwendig: $\\frac{1}{n} \\to 0$, aber $\\sum \\frac{1}{n}$ divergiert",
    },
    {
      term: "Satz 2.13 (Absolute Konvergenz ⇒ Konvergenz)",
      kind: 'satz',
      def: "Jede absolut konvergente Reihe ist konvergent.",
    },
    {
      term: "Satz 2.14 (Leibniz-Kriterium)",
      kind: 'satz',
      def: "Sei $(a_n)$ eine monoton fallende Nullfolge (mit $a_n \\ge 0$). Dann konvergiert die alternierende Reihe\n$$\\sum_{n=1}^{\\infty} (-1)^n a_n.$$",
    },
    {
      term: "Satz 2.15 (Beschränkte Partialsummen)",
      kind: 'satz',
      def: "Ist die Folge der Partialsummen von $\\sum_{n=1}^{\\infty} |a_n|$ beschränkt, dann ist die Reihe $\\sum_{n=1}^{\\infty} a_n$ absolut konvergent.",
    },
    {
      term: "Satz 2.16 (Majoranten-/Minorantenkriterium)",
      kind: 'satz',
      def: "Es gelte $|a_n| \\le b_n$ für alle $n \\ge N$ mit einem $N \\in \\mathbb{N}$. Dann:\n(a) $\\sum_{n=1}^{\\infty} b_n$ konvergent $\\Rightarrow$ $\\sum_{n=1}^{\\infty} a_n$ absolut konvergent\n(b) $\\sum_{n=1}^{\\infty} |a_n|$ divergent $\\Rightarrow$ $\\sum_{n=1}^{\\infty} b_n$ divergent",
    },
    {
      term: "Satz 2.17 (Quotientenkriterium)",
      kind: 'satz',
      def: "Für die Folge $(a_n)$ betrachtet man die Quotienten $\\frac{a_{n+1}}{a_n}$.\n(a) Gilt mit einem $N \\in \\mathbb{N}$ und $0 < q < 1$\n$$\\left| \\frac{a_{n+1}}{a_n} \\right| \\le q < 1 \\quad \\text{für alle } n > N,$$\nso ist $\\sum_{n=1}^{\\infty} a_n$ absolut konvergent.\n(b) Gilt\n$$\\left| \\frac{a_{n+1}}{a_n} \\right| \\ge 1 \\quad \\text{für alle } n > N,$$\nso ist $\\sum_{n=1}^{\\infty} a_n$ divergent.",
    },
    {
      term: "Satz 2.18 (Wurzelkriterium)",
      kind: 'satz',
      def: "Sei $\\sum_{n=1}^{\\infty} a_n$ gegeben und es existiere\n$$\\mu = \\lim_{n\\to\\infty} \\sqrt[n]{|a_n|}.$$\n- $\\mu < 1$: die Reihe konvergiert absolut\n- $\\mu > 1$: die Reihe divergiert",
    },

    { chapter: "Kapitel 3 · Grenzwerte, Stetigkeit", folder: 'Sätze' },
    {
      term: "Satz 3.1 (Grenzwertsätze für Funktionen)",
      kind: 'satz',
      def: "Aus $\\lim\\limits_{x\\to a} f(x) = c$ und $\\lim\\limits_{x\\to a} g(x) = d$ mit $c, d \\in \\mathbb{R}$ folgt:\n(a) $\\lim\\limits_{x\\to a} \\big(f(x) + g(x)\\big) = c + d$\n(b) $\\lim\\limits_{x\\to a} \\big(f(x)\\, g(x)\\big) = c\\, d$\n(c) $\\lim\\limits_{x\\to a} \\frac{f(x)}{g(x)} = \\frac{c}{d}$, falls $d \\neq 0$",
    },
    {
      term: "Satz 3.2 (Sandwich-Kriterium)",
      kind: 'satz',
      def: "Seien $f, g, h\\colon I \\to \\mathbb{R}$ und für ein $\\delta > 0$ gelte\n$$g(x) \\le f(x) \\le h(x) \\quad \\text{für alle } x \\in (a - \\delta, a + \\delta),\\ x \\neq a.$$\nAus $\\lim\\limits_{x\\to a} g(x) = \\lim\\limits_{x\\to a} h(x) = c$ folgt dann\n$$\\lim_{x\\to a} f(x) = c.$$",
    },
    {
      term: "Satz 3.3 (Rechenregeln stetiger Funktionen)",
      kind: 'satz',
      def: "Seien $f, g\\colon I \\to \\mathbb{R}$ stetig in $x_0 \\in I$ und $\\alpha \\in \\mathbb{R}$. Dann sind $f + g$, $\\alpha f$ und $f g$ stetig in $x_0$.\n\nIst zusätzlich $g(x_0) \\neq 0$, so ist auch $\\frac{f}{g}$ stetig in $x_0$.",
    },
    {
      term: "Satz 3.4 (Komposition stetiger Funktionen)",
      kind: 'satz',
      def: "Sei $f\\colon I \\to \\mathbb{R}$ stetig in $x_0 \\in I$ mit $f(x_0) \\in J$, und sei $h\\colon J \\to \\mathbb{R}$ stetig in $y_0 = f(x_0)$. Dann ist\n$$(h \\circ f)(x) = h\\big(f(x)\\big)$$\nstetig in $x_0$.",
    },
    {
      term: "Satz 3.5 (Stetige Funktionen auf [a, b])",
      kind: 'satz',
      def: "Sei $I = [a, b]$ beschränkt und abgeschlossen und $f\\colon I \\to \\mathbb{R}$ stetig. Dann gilt:\n(a) $f$ ist beschränkt: es gibt $C$ mit $|f(x)| \\le C$ für alle $x \\in I$\n(b) $f$ nimmt Maximum und Minimum an: $$m = \\min_{x \\in I} f(x) = f(x_{\\min})$$ $$M = \\max_{x \\in I} f(x) = f(x_{\\max})$$\n(c) **Zwischenwertsatz:** zu jedem $c$ mit $m \\le c \\le M$ gibt es ein $\\xi \\in I$ mit $c = f(\\xi)$",
    },
    {
      term: "Satz 3.6 (Nullstellensatz)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig. Haben $f(a)$ und $f(b)$ entgegengesetzte Vorzeichen, d. h.\n$$f(a)\\, f(b) < 0,$$\nso gibt es mindestens eine Nullstelle $x_0 \\in (a, b)$ von $f$.",
    },
    {
      term: "Satz 3.7 (Fixpunktsatz)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to [a, b]$ eine stetige Selbstabbildung des Intervalls $[a, b]$. Dann gibt es einen Fixpunkt $\\bar{x} \\in [a, b]$ mit\n$$f(\\bar{x}) = \\bar{x}.$$",
    },

    { chapter: "Kapitel 4 · Reihen in ℂ, Potenzreihen", folder: 'Sätze' },
    {
      term: "Satz 4.1 (Konvergenzradius)",
      kind: 'satz',
      def: "Für eine Potenzreihe $\\sum_{n=0}^{\\infty} a_n z^n$ gibt es $R \\ge 0$ oder $R = +\\infty$, so dass gilt:\n(a) $R = 0$: die Reihe konvergiert nur für $z = 0$\n(b) $R > 0$ reell: absolut konvergent für $|z| < R$, divergent für $|z| > R$\n(c) $R = +\\infty$: absolut konvergent für alle $z \\in \\mathbb{C}$",
    },
    {
      term: "Satz 4.2 (Formel für den Konvergenzradius)",
      kind: 'satz',
      def: "Für eine Potenzreihe $\\sum_{n=0}^{\\infty} a_n z^n$ gilt\n$$R = \\frac{1}{\\limsup\\limits_{n\\to\\infty} \\sqrt[n]{|a_n|}}$$\n- $\\limsup\\limits_{n\\to\\infty} \\sqrt[n]{|a_n|} = 0$ $\\Rightarrow$ $R = +\\infty$\n- $\\limsup\\limits_{n\\to\\infty} \\sqrt[n]{|a_n|} = +\\infty$ $\\Rightarrow$ $R = 0$",
    },

    { chapter: "Kapitel 5 · Differentialrechnung", folder: 'Sätze' },
    {
      term: "Satz 5.1 (Differenzierbar ⇒ stetig)",
      kind: 'satz',
      def: "Sei $f\\colon D \\subset \\mathbb{R} \\to \\mathbb{R}$ eine Funktion, die in $x_0 \\in D$ differenzierbar ist. Dann ist diese Funktion in $x_0$ notwendigerweise stetig.",
    },
    {
      term: "Satz 5.2 (Ableitungsregeln)",
      kind: 'satz',
      def: "Seien $f, g\\colon D \\subset \\mathbb{R} \\to \\mathbb{R}$ in $x_0 \\in D$ differenzierbar. Dann gilt:\n(a) $(f + g)'(x_0) = f'(x_0) + g'(x_0)$\n(b) $(fg)'(x_0) = f'(x_0)\\,g(x_0) + f(x_0)\\,g'(x_0)$\n(c) falls $g(x_0) \\neq 0$: $$\\left(\\frac{f}{g}\\right)'(x_0) = \\frac{f'(x_0)\\,g(x_0) - f(x_0)\\,g'(x_0)}{g(x_0)^2}$$",
    },
    {
      term: "Satz 5.3 (Ableitung von Potenzreihen)",
      kind: 'satz',
      def: "Sei $f(x) = \\sum_{n=0}^{\\infty} a_n x^n$ mit Konvergenzradius $R > 0$. Dann ist $f$ auf $(-R, R)$ differenzierbar und\n$$f'(x) = \\sum_{n=1}^{\\infty} n\\,a_n x^{n-1}$$\nmit demselben Konvergenzradius $R$.",
    },
    {
      term: "Satz 5.4 (Kettenregel)",
      kind: 'satz',
      def: "Seien $I, J \\subset \\mathbb{R}$ Intervalle, $f\\colon I \\to \\mathbb{R}$ differenzierbar in $x_0 \\in I$ mit $f(x_0) \\in J$ und $g\\colon J \\to \\mathbb{R}$ differenzierbar in $y_0 = f(x_0)$. Dann ist $g \\circ f$ in $x_0$ differenzierbar und\n$$(g \\circ f)'(x_0) = g'\\big(f(x_0)\\big) \\cdot f'(x_0)$$",
    },
    {
      term: "Satz 5.5 (Notwendige Bedingung für Extrema)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ differenzierbar auf $(a, b)$. Ist $x_0 \\in (a, b)$ ein lokales Minimum oder Maximum, so gilt\n$$f'(x_0) = 0$$",
    },
    {
      term: "Satz 5.6 (Satz von Rolle)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig, auf $(a, b)$ differenzierbar und $f(a) = f(b)$. Dann gibt es (wenigstens) ein $x_0 \\in (a, b)$ mit\n$$f'(x_0) = 0$$",
    },
    {
      term: "Satz 5.7 (Mittelwertsatz der Differentialrechnung)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig und auf $(a, b)$ differenzierbar. Dann gibt es (wenigstens) ein $x_0 \\in (a, b)$ mit\n$$f'(x_0) = \\frac{f(b) - f(a)}{b - a}$$",
    },
    {
      term: "Satz 5.8 (Monotonie und Ableitung)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig und auf $(a, b)$ differenzierbar. Dann gilt:\n- $f$ monoton wachsend $\\iff$ $f'(x) \\ge 0$ für alle $x \\in (a, b)$\n- $f$ monoton fallend $\\iff$ $f'(x) \\le 0$ für alle $x \\in (a, b)$",
    },
    {
      term: "Satz 5.9 (Vorzeichenwechsel-Test)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig, auf $(a, b)$ differenzierbar, $x_0 \\in (a, b)$ mit $f'(x_0) = 0$ und $\\varepsilon > 0$:\n(a) $f' < 0$ auf $(x_0 - \\varepsilon, x_0)$ und $f' > 0$ auf $(x_0, x_0 + \\varepsilon)$ → $x_0$ lokales Minimum\n(b) $f' > 0$ auf $(x_0 - \\varepsilon, x_0)$ und $f' < 0$ auf $(x_0, x_0 + \\varepsilon)$ → $x_0$ lokales Maximum\n(c) kein Vorzeichenwechsel von $f'$ → weder Minimum noch Maximum",
    },
    {
      term: "Satz 5.10 (Test mit zweiter Ableitung)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig und in $(a, b)$ zweimal stetig differenzierbar. Für einen stationären Punkt $x_0 \\in (a, b)$, also $f'(x_0) = 0$, gilt:\n(a) $f''(x_0) < 0$ → lokales Maximum\n(b) $f''(x_0) > 0$ → lokales Minimum",
    },
    {
      term: "Satz 5.11 (Konvexität und zweite Ableitung)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig und auf $(a, b)$ zweimal stetig differenzierbar. Dann gilt:\n- $f$ konvex $\\iff$ $f''(x) \\ge 0$ für alle $x \\in (a, b)$\n- $f$ konkav $\\iff$ $f''(x) \\le 0$ für alle $x \\in (a, b)$",
    },
    {
      term: "Satz 5.12 (Existenz der Umkehrfunktion)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ streng monoton wachsend. Dann ist $f\\colon [a, b] \\to f([a, b])$ bijektiv und es gibt eine streng monoton wachsende Umkehrfunktion $f^{-1}\\colon f([a, b]) \\to [a, b]$.\n\nIst $f$ zusätzlich stetig, so ist auch $f^{-1}$ stetig und $f([a, b]) = [f(a), f(b)]$.",
    },
    {
      term: "Satz 5.13 (Ableitung der Umkehrfunktion)",
      kind: 'satz',
      def: "Sei $f\\colon [a, b] \\to \\mathbb{R}$ stetig, streng monoton und in $x_0 \\in (a, b)$ differenzierbar mit $f'(x_0) \\neq 0$. Dann ist $f^{-1}$ in $y_0 = f(x_0)$ differenzierbar und\n$$\\left(f^{-1}\\right)'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'\\big(f^{-1}(y_0)\\big)}$$",
    },
    {
      term: "Satz 5.14 (Regel von L’Hospital)",
      kind: 'satz',
      def: "Seien $f, g\\colon (a, b) \\to \\mathbb{R}$ differenzierbar mit $g'(x) \\neq 0$ für alle $x \\in (a, b)$ und\n$$\\lim_{x \\to b} f(x) = \\lim_{x \\to b} g(x) = 0 \\quad \\text{oder} \\quad = \\infty$$\nExistiert $\\lim\\limits_{x \\to b} \\frac{f'(x)}{g'(x)}$, so gilt\n$$\\lim_{x \\to b} \\frac{f(x)}{g(x)} = \\lim_{x \\to b} \\frac{f'(x)}{g'(x)}$$",
    },
  ],
});
