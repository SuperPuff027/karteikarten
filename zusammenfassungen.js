/* Zusammenfassungen zum Durchlesen (als Ganzes, nicht als Karten).
 * Jeder Eintrag = ein Ordner unter „Zusammenfassungen“ im Menü.
 *   dir    – Ordner mit den Seitenbildern s01.webp, s02.webp, … (erzeugt mit tools/zusammenfassung.sh)
 *   pages  – Anzahl der Seiten
 *   pdf    – Original-PDF (zum Öffnen/Herunterladen)
 *   toc    – Inhaltsverzeichnis: [Ebene, Seite im PDF, Titel]
 * Ordner mit mehreren Dokumenten: { id, name, color, description, docs: [ {id, name, description, dir, pages, …}, … ] }
 */
window.SUMMARIES = [
  {
    id: 'zf-analysis1',
    name: 'Analysis 1',
    color: 'rose',
    description: 'Analysis 1 (EI, TUM, WS 26/27): Zusammenfassungen von Kapitel 1–2 (mit den Themen aus Übungsblatt 1–5), Kapitel 3–4 und Kapitel 5 sowie das Rezeptbuch mit Lösungsrezepten für jeden Aufgabentyp.',
    docs: [
      {
        id: 'zf-analysis1-zusammenfassung',
        name: 'Zusammenfassung Kapitel 1–2',
        description: 'Skript Kapitel 1–2 (Grundlagen, Folgen und Reihen), ergänzt um die klausurrelevanten Themen aus Übungsblatt 1–5. Grün = Kapitel, lila = Unterabschnitte, gelb = wichtig.',
        dir: 'zusammenfassungen/analysis1/zusammenfassung/',
        pages: 18,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/analysis1/zusammenfassung/Analysis1_Zusammenfassung.pdf',
        toc: [
          [0, 1, "1 Grundlagen"],
          [1, 1, "1.1 Mengen"],
          [1, 2, "1.2 Natürliche Zahlen und vollständige Induktion"],
          [1, 4, "1.3 Ganze, rationale und reelle Zahlen"],
          [1, 7, "1.4 Summen, Produkte, binomische Formel"],
          [1, 8, "1.5 Trigonometrische Funktionen"],
          [1, 10, "1.6 Komplexe Zahlen"],
          [0, 12, "2 Folgen und Reihen"],
          [1, 12, "2.1 Folgen und Definition des Grenzwerts"],
          [1, 13, "2.2 Grenzwertbestimmung"],
          [1, 15, "2.3 Unendliche Reihen und Konvergenzkriterien"],
          [0, 16, "Spickzettel"]
        ],
      },
      {
        id: 'zf-analysis1-kapitel3-4',
        name: 'Zusammenfassung Kapitel 3–4',
        description: 'Skript Kapitel 3–4 (Funktionengrenzwerte, Stetigkeit, Zwischenwertsatz, Bisektion, Folgen und Reihen in ℂ, komplexe Exponentialfunktion, Potenzreihen, Konvergenzradius) mit allen Beispielen durchgerechnet und Spickzettel. Grün = Kapitel, lila = Unterabschnitte, gelb = Definitionen und Sätze.',
        dir: 'zusammenfassungen/analysis1/kapitel3-4/',
        pages: 8,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/analysis1/kapitel3-4/Analysis1_Zusammenfassung_Kap3-4.pdf',
        toc: [
          [0, 1, "3 Funktionengrenzwerte, Stetigkeit"],
          [1, 1, "3.1 Funktionengrenzwerte"],
          [1, 3, "3.2 Stetige Funktionen"],
          [0, 4, "4 Folgen und Reihen in ℂ, Potenzreihen"],
          [1, 4, "4.1 Folgen und Grenzwerte in ℂ"],
          [1, 5, "4.2 Reihen in ℂ"],
          [1, 5, "4.3 Komplexe Exponentialfunktion"],
          [1, 6, "4.4 Potenzreihen"],
          [0, 8, "Spickzettel"]
        ],
      },
      {
        id: 'zf-analysis1-kapitel5',
        name: 'Zusammenfassung Kapitel 5',
        description: 'Skript Kapitel 5 (Differentialrechnung in ℝ: Ableitung, Rechenregeln, Kettenregel, Extrema, Rolle, Mittelwertsatz, Monotonie, Konvexität, Wendepunkte, Umkehrfunktion, Logarithmus, L’Hospital) mit allen Beispielen durchgerechnet und Spickzettel. Grün = Kapitel, lila = Unterabschnitte, gelb = Definitionen und Sätze.',
        dir: 'zusammenfassungen/analysis1/kapitel5/',
        pages: 8,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/analysis1/kapitel5/Analysis1_Zusammenfassung_Kap5.pdf',
        toc: [
          [0, 1, "5 Differentialrechnung in ℝ"],
          [1, 1, "5.1 Definition der Ableitung, Rechenregeln"],
          [2, 3, "Höhere Ableitungen"],
          [2, 3, "Tabelle der Ableitungen"],
          [1, 3, "5.2 Extremstellen und Mittelwertsatz"],
          [1, 4, "5.3 Monotonie, Umkehrfunktionen"],
          [2, 5, "Konvexität und Wendepunkte"],
          [2, 6, "Umkehrfunktionen"],
          [2, 6, "Logarithmus und allgemeine Potenz"],
          [1, 7, "5.4 Regel von L’Hospital"],
          [0, 7, "Spickzettel"],
        ],
      },
      {
        id: 'zf-analysis1-rezepte',
        name: 'Analysis 1 in Rezepten',
        description: '65 Rezepte (Schrittfolgen) für alle Aufgabentypen aus Kapitel 1–2 und Übungsblatt 1–5 sowie aus Kapitel 5 (Differentialrechnung), jeweils mit eigenem Beispiel. Am Ende ein Register: welches Rezept zu welcher Übungsaufgabe.',
        dir: 'zusammenfassungen/analysis1/rezepte/',
        pages: 24,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/analysis1/rezepte/Analysis1_in_Rezepten.pdf',
        toc: [
          [0, 2, "1 Mengen"],
          [1, 2, "Rezept 1.1: Mengenoperationen mit reellen Teilmengen"],
          [1, 2, "Rezept 1.2: Aussagen mit ∈, ⊂, ⊊, Potenzmengen entscheiden"],
          [1, 3, "Rezept 1.3: Mengengleichheit beweisen"],
          [0, 3, "2 Vollständige Induktion"],
          [1, 3, "Rezept 2.1: Grundrezept Induktion"],
          [1, 4, "Rezept 2.2: Summenformeln ∑ f(i) = g(n)"],
          [1, 4, "Rezept 2.3: Teilbarkeit: „d teilt f(n) für alle n“"],
          [1, 4, "Rezept 2.4: Ungleichungen per Induktion"],
          [1, 5, "Rezept 2.5: Rekursiv definierte Folgen (zwei Vorgänger)"],
          [1, 5, "Rezept 2.6: Fehler in einem Induktionsbeweis finden"],
          [1, 5, "Rezept 2.7: Kombinatorische Aussagen per Induktion"],
          [0, 5, "3 Rationale und irrationale Zahlen"],
          [1, 6, "Rezept 3.1: Irrationalität von √k beweisen (Widerspruch)"],
          [1, 6, "Rezept 3.2: „Beweisen oder widerlegen“ mit rationalen/irrationalen Zahlen"],
          [1, 6, "Rezept 3.3: Gleichungen aˣ = b: Gibt es eine rationale Lösung?"],
          [1, 7, "Rezept 3.4: Periodische Dezimalzahl in einen Bruch umwandeln"],
          [0, 7, "4 Ungleichungen und Beträge"],
          [1, 7, "Rezept 4.1: Lineare und quadratische Ungleichungen"],
          [1, 7, "Rezept 4.2: Bruchungleichungen"],
          [1, 8, "Rezept 4.3: Polynomungleichungen höheren Grades"],
          [1, 8, "Rezept 4.4: Betragsgleichungen und -ungleichungen"],
          [1, 9, "Rezept 4.5: Allgemeingültige Ungleichungen beweisen"],
          [1, 9, "Rezept 4.6: Aussagen über Beträge prüfen („gilt für alle x,y?“)"],
          [0, 9, "5 Schranken, Supremum, Infimum"],
          [1, 10, "Rezept 5.1: Beschränktheit, sup, inf, max, min einer Menge {aₙ | n ∈ ℕ}"],
          [0, 10, "6 Binomialkoeffizienten und binomischer Lehrsatz"],
          [1, 10, "Rezept 6.1: Identitäten mit Binomialkoeffizienten direkt beweisen"],
          [1, 11, "Rezept 6.2: Binomischen Lehrsatz per Induktion beweisen"],
          [1, 11, "Rezept 6.3: Summen mit Binomialkoeffizienten berechnen"],
          [1, 11, "Rezept 6.4: Einen bestimmten Koeffizienten ausrechnen"],
          [0, 11, "7 Trigonometrie"],
          [1, 12, "Rezept 7.1: Trigonometrische Identitäten herleiten"],
          [1, 12, "Rezept 7.2: Trigonometrische Gleichungen lösen"],
          [1, 12, "Rezept 7.3: Trigonometrische Ungleichungen lösen"],
          [1, 13, "Rezept 7.4: Verkettungen wie cos(arcsin x), tan(arccos x)"],
          [0, 13, "8 Komplexe Zahlen"],
          [1, 13, "Rezept 8.1: Real- und Imaginärteil eines Ausdrucks berechnen"],
          [1, 13, "Rezept 8.2: Gleichungen mit z, z̄, Re z, Im z"],
          [1, 14, "Rezept 8.3: Bruchgleichungen in ℂ"],
          [1, 14, "Rezept 8.4: Ungleichungen mit Beträgen komplexer Zahlen"],
          [1, 14, "Rezept 8.5: Kartesisch → Polardarstellung"],
          [1, 14, "Rezept 8.6: Polar → kartesische Darstellung"],
          [1, 15, "Rezept 8.7: Hohe Potenzen zⁿ"],
          [1, 15, "Rezept 8.8: n-te Wurzeln: alle Lösungen von zⁿ = w"],
          [1, 15, "Rezept 8.9: Summen von Zeigern (Wechsel- und Drehstrom)"],
          [0, 15, "9 Folgen und Grenzwerte"],
          [1, 16, "Rezept 9.1: Grenzwert mit der ε-Definition nachweisen"],
          [1, 16, "Rezept 9.2: Gebrochen rationale Folgen p(n)/q(n)"],
          [1, 16, "Rezept 9.3: Wurzeldifferenzen √Aₙ − √Bₙ (Typ ∞ − ∞)"],
          [1, 17, "Rezept 9.4: Sandwich-Theorem anwenden"],
          [1, 17, "Rezept 9.5: n-te Wurzeln: ⁿ√α→1 und Verwandte"],
          [1, 17, "Rezept 9.6: Wachstumsvergleich („Wer gewinnt?“)"],
          [1, 17, "Rezept 9.7: Rekursive Folgen aₙ₊₁ = f(aₙ)"],
          [1, 18, "Rezept 9.8: Divergenz nachweisen"],
          [1, 18, "Rezept 9.9: Gegenbeispiele bei unbestimmten Ausdrücken"],
          [1, 18, "Rezept 9.10: Produkte und Summen, die teleskopieren"],
          [1, 18, "Rezept 9.11: Beweisaufgaben über Folgen („Zeigen Sie: Wenn …, dann …“)"],
          [0, 19, "10 Reihen"],
          [1, 19, "Rezept 10.1: Reihe auf Konvergenz untersuchen"],
          [1, 19, "Rezept 10.2: Wert einer Reihe berechnen"],
          [0, 19, "11 Differentialrechnung"],
          [1, 20, "Rezept 11.1: Ableitung nach der Definition"],
          [1, 20, "Rezept 11.2: Differenzierbarkeit an einer kritischen Stelle prüfen"],
          [1, 20, "Rezept 11.3: Ableiten mit den Rechenregeln"],
          [1, 20, "Rezept 11.4: Tangente und lineare Näherung"],
          [1, 21, "Rezept 11.5: Funktionen der Form f(x)^g(x) ableiten"],
          [1, 21, "Rezept 11.6: Umkehrfunktion bestimmen"],
          [1, 21, "Rezept 11.7: Ableitung einer Umkehrfunktion"],
          [1, 21, "Rezept 11.8: Globale Extrema auf [a, b]"],
          [1, 22, "Rezept 11.9: Kurvendiskussion: stationäre Punkte, Monotonie, Krümmung"],
          [1, 22, "Rezept 11.10: Ungleichungen mit Ableitung beweisen"],
          [1, 22, "Rezept 11.11: Genau eine Nullstelle (Existenz und Eindeutigkeit)"],
          [1, 22, "Rezept 11.12: Abschätzungen mit dem Mittelwertsatz"],
          [1, 23, "Rezept 11.13: Grenzwerte mit L’Hospital: Typ 0/0 und ∞/∞"],
          [1, 23, "Rezept 11.14: Unbestimmte Ausdrücke 0·∞, ∞−∞, 1^∞, 0⁰, ∞⁰"],
          [0, 23, "Register: Rezept zu jeder Übungsaufgabe"],
        ],
      },
    ],
  },
  {
    id: 'zf-linalg',
    name: 'LinAlg',
    color: 'lilac',
    description: 'Lineare Algebra (TUM, WS 26/27): Zusammenfassung von Skript Kapitel 1–18 und das Rezeptbuch mit Lösungsrezepten für jeden Aufgabentyp aus Zentralübung 1–6 und Übungsblatt 1–5.',
    docs: [
      {
        id: 'zf-linalg-zusammenfassung',
        name: 'Zusammenfassung Kapitel 1–18',
        description: 'Skript Kapitel 1–18 (Vektoren, LGS, Matrizen, Inverse, Unterräume, Rangsatz, lineare Abbildungen, Basiswechsel, Eigenwerte, Determinanten) mit Beispielen aus den Vorlesungsnotizen. Grün = Kapitel, rosa/violett = Unterabschnitte, gelb = essenziell.',
        dir: 'zusammenfassungen/linalg/zusammenfassung/',
        pages: 11,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/linalg/zusammenfassung/LineareAlgebra_Zusammenfassung.pdf',
        toc: [
          [0, 2, "1 Organisatorisches & Grundlagen"],
          [1, 2, "1.1 Prüfung"],
          [1, 2, "1.2 Mengen"],
          [1, 2, "1.3 Abbildungen"],
          [0, 2, "2 Vektoren"],
          [1, 2, "2.1 Grundbegriffe und Rechenoperationen"],
          [1, 2, "2.2 Skalarprodukt"],
          [1, 3, "2.3 Norm, Abstand und Ungleichungen"],
          [1, 3, "2.4 Orthogonalität und Pythagoras"],
          [1, 3, "2.5 Geraden und Projektion"],
          [1, 3, "2.6 Linearkombination"],
          [0, 3, "3 Lineare Gleichungssysteme"],
          [1, 3, "3.1 Begriffe"],
          [1, 3, "3.2 Zwei Sichtweisen"],
          [1, 3, "3.3 Rückwärtseinsetzen"],
          [0, 4, "4 Gauß-Elimination"],
          [1, 4, "4.1 Erweiterte Koeffizientenmatrix und Zeilenstufenform"],
          [1, 4, "4.2 Elementare Zeilenumformungen"],
          [1, 4, "4.3 Verfahren"],
          [1, 4, "4.4 Freie und abhängige Variablen"],
          [1, 4, "4.5 Rang und Lösbarkeit"],
          [0, 4, "5 Gauß-Jordan-Elimination"],
          [1, 4, "5.1 Strenge Zeilenstufenform"],
          [1, 4, "5.2 Lösungsmenge in Parameterform"],
          [1, 4, "5.3 Homogene LGS"],
          [0, 5, "6 Anwendung: GPS"],
          [0, 5, "7 Anwendung: Lernen durch Interpolation"],
          [0, 5, "8 Lineare Unabhängigkeit"],
          [1, 5, "8.1 Definition"],
          [1, 5, "8.2 Charakterisierungen"],
          [0, 5, "9 Matrizen"],
          [1, 5, "9.1 Begriffe und spezielle Matrizen"],
          [1, 5, "9.2 Matrizenmultiplikation"],
          [1, 6, "9.3 LGS als Matrixgleichung"],
          [1, 6, "9.4 Elementare Matrizen"],
          [0, 6, "10 Matrix-Algebra"],
          [1, 6, "10.1 Rechenregeln"],
          [1, 6, "10.2 Transponierte und symmetrische Matrizen"],
          [1, 6, "10.3 Potenzen"],
          [0, 6, "11 Inverse Matrizen"],
          [1, 6, "11.1 Definition und Grundfakten"],
          [1, 7, "11.2 Inverse einer 2×2-Matrix"],
          [1, 7, "11.3 Rechenregeln"],
          [1, 7, "11.4 Hauptsatz invertierbarer Matrizen (Fassung Kap. 11)"],
          [1, 7, "11.5 Berechnung von A⁻¹ mit Gauß-Jordan"],
          [0, 7, "12 Unterräume und Basen"],
          [1, 7, "12.1 Lineares Erzeugnis (Span)"],
          [1, 7, "12.2 Unterraum"],
          [1, 7, "12.3 Kern und Struktur der Lösungsmenge"],
          [1, 7, "12.4 Spalten- und Zeilenraum"],
          [1, 7, "12.5 Basis"],
          [0, 8, "13 Rangsatz"],
          [1, 8, "13.1 Dimension"],
          [1, 8, "13.2 Rangsatz und Folgerungen"],
          [0, 8, "14 Lineare Abbildungen"],
          [1, 8, "14.1 Definition und Abbildungsmatrix"],
          [1, 8, "14.2 Kern, Bild, injektiv, surjektiv"],
          [1, 9, "14.3 Eindeutigkeit durch Werte auf einer Basis"],
          [0, 9, "15 Basiswechsel"],
          [1, 9, "15.1 Koordinaten"],
          [1, 9, "15.2 Abbildungsmatrix bezüglich einer Basis"],
          [0, 9, "16 Markov-Ketten"],
          [1, 9, "16.1 Modell (Autovermietung)"],
          [1, 9, "16.2 Potenzen über Basiswechsel"],
          [0, 10, "17 Eigenwerte und Eigenvektoren"],
          [1, 10, "17.1 Diagonalisierbarkeit"],
          [1, 10, "17.2 Eigenwert, Eigenvektor, Eigenraum"],
          [0, 10, "18 Determinanten"],
          [1, 10, "18.1 Permutationen und Signatur"],
          [1, 10, "18.2 Definition und kleine Formeln"],
          [1, 11, "18.3 Verhalten bei Zeilenumformungen"],
          [1, 11, "18.4 Multiplikationssatz und Invertierbarkeit"],
          [1, 11, "18.5 Hauptsatz invertierbarer Matrizen (vollständig)"]
        ],
      },
      {
        id: 'zf-linalg-rezepte',
        name: 'Lineare Algebra in Rezepten',
        description: '50 Rezepte (Schrittfolgen) für alle Aufgabentypen aus Skript Kapitel 1–18, Zentralübung 1–6 und Übungsblatt 1–5, jeweils mit eigenem Beispiel. Am Ende ein Register: welches Rezept zu welcher Übungsaufgabe.',
        dir: 'zusammenfassungen/linalg/rezepte/',
        pages: 20,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/linalg/rezepte/LineareAlgebra_in_Rezepten.pdf',
        toc: [
          [0, 2, "1 Mengen und Abbildungen"],
          [1, 2, "Rezept 1.1: Mengenoperationen mit konkreten Mengen"],
          [1, 2, "Rezept 1.2: Mengengleichheit beweisen (Element-Argument)"],
          [1, 2, "Rezept 1.3: Aussagen über Bild und Urbild"],
          [1, 3, "Rezept 1.4: Injektiv, surjektiv, bijektiv entscheiden und beweisen"],
          [1, 3, "Rezept 1.5: Definitions- und Zielmenge passend wählen"],
          [0, 3, "2 Vektoren, Skalarprodukt, Norm"],
          [1, 4, "Rezept 2.1: Skalarprodukt, Norm, Abstand berechnen"],
          [1, 4, "Rezept 2.2: Einen Vektor orthogonal zu gegebenen Vektoren finden"],
          [1, 4, "Rezept 2.3: Kreuzprodukt in ℝ³"],
          [1, 4, "Rezept 2.4: Ungleichungen und Identitäten mit Normen beweisen"],
          [1, 5, "Rezept 2.5: Beispiele zu Cauchy-Schwarz: Gleichheit oder echte Ungleichung"],
          [0, 5, "3 Lineare Gleichungssysteme"],
          [1, 5, "Rezept 3.1: LGS aus Text oder Vektoren aufstellen"],
          [1, 6, "Rezept 3.2: Gauß-Elimination und Rang"],
          [1, 6, "Rezept 3.3: Gauß-Jordan und Lösungsmenge in Parameterform"],
          [1, 7, "Rezept 3.4: LGS mit Parametern: Fallunterscheidung"],
          [1, 7, "Rezept 3.5: Ganzzahlige bzw. nichtnegative Lösungen aus der Parameterform"],
          [0, 7, "4 Lineare Unabhängigkeit, Span, Basis"],
          [1, 8, "Rezept 4.1: Lineare Unabhängigkeit prüfen"],
          [1, 8, "Rezept 4.2: Größte linear unabhängige Teilmenge"],
          [1, 8, "Rezept 4.3: Für welche Parameter sind Vektoren unabhängig?"],
          [1, 8, "Rezept 4.4: Allgemeine Aussagen beweisen oder widerlegen"],
          [1, 9, "Rezept 4.5: Liegt b im Span? Erzeugt M ganz ℝⁿ? Ist M eine Basis?"],
          [1, 9, "Rezept 4.6: Unabhängige Menge zu einer Basis von ℝⁿ ergänzen"],
          [0, 9, "5 Matrizen und Matrix-Algebra"],
          [1, 9, "Rezept 5.1: Matrixprodukte: definiert? berechnen"],
          [1, 10, "Rezept 5.2: Aussagen über Transponierte und Symmetrie beweisen"],
          [1, 10, "Rezept 5.3: Identitäten, bei denen die Reihenfolge zählt"],
          [1, 10, "Rezept 5.4: Potenzen und Induktion mit Matrizen"],
          [0, 11, "6 Inverse Matrizen"],
          [1, 11, "Rezept 6.1: Inverse einer (2 × 2)-Matrix"],
          [1, 11, "Rezept 6.2: Inverse mit Gauß-Jordan, A als Produkt elementarer Matrizen"],
          [1, 11, "Rezept 6.3: Invertierbarkeit entscheiden (mehrere Wege)"],
          [1, 12, "Rezept 6.4: Matrixgleichungen nach einer Unbekannten auflösen"],
          [1, 12, "Rezept 6.5: Invertierbarkeit aus einer Gleichung folgern"],
          [1, 12, "Rezept 6.6: Hat eine Matrixgleichung immer eine Lösung? (beweisen/widerlegen)"],
          [0, 13, "7 Unterräume, Kern, Zeilen- und Spaltenraum"],
          [1, 13, "Rezept 7.1: Ist U ein Unterraum?"],
          [1, 13, "Rezept 7.2: Basis von Kern, Zeilenraum und Spaltenraum, Rang und Dimensionen"],
          [1, 14, "Rezept 7.3: Dimensionen mit dem Rangsatz bestimmen (Kap. 13)"],
          [0, 14, "8 Lineare Abbildungen (Kap. 14)"],
          [1, 14, "Rezept 8.1: Linearität prüfen, Abbildungsmatrix angeben"],
          [1, 15, "Rezept 8.2: Kern, Bild, injektiv, surjektiv einer linearen Abbildung"],
          [1, 15, "Rezept 8.3: Abbildungsmatrix aus den Bildern einer Basis"],
          [1, 15, "Rezept 8.4: Lineare Abbildung mit vorgegebenem Bild und Kern konstruieren"],
          [1, 15, "Rezept 8.5: Anwendungsaufgaben: Mengen, Preise, Abbildungsmatrizen"],
          [0, 16, "9 Basiswechsel (Kap. 15)"],
          [1, 16, "Rezept 9.1: Koordinaten eines Vektors bezüglich einer Basis"],
          [1, 16, "Rezept 9.2: Basis aus vorgegebenen Koordinaten finden"],
          [1, 16, "Rezept 9.3: Abbildungsmatrix bezüglich einer Basis [f]_B"],
          [0, 17, "10 Eigenwerte, Diagonalisieren, Markov-Ketten (Kap. 16–17)"],
          [1, 17, "Rezept 10.1: Ist λ ein Eigenwert? Ist v ein Eigenvektor?"],
          [1, 17, "Rezept 10.2: Alle Eigenwerte und Eigenräume berechnen"],
          [1, 18, "Rezept 10.3: Diagonalisieren"],
          [1, 18, "Rezept 10.4: Matrixpotenzen und Markov-Ketten"],
          [0, 18, "11 Determinanten (Kap. 18)"],
          [1, 18, "Rezept 11.1: Signatur einer Permutation"],
          [1, 19, "Rezept 11.2: Determinante kleiner Matrizen"],
          [1, 19, "Rezept 11.3: Determinante mit Zeilenumformungen"],
          [1, 19, "Rezept 11.4: Rechenregeln anwenden, Invertierbarkeit mit Parametern"],
          [0, 20, "Register: Rezept zu jeder Übungsaufgabe"]
        ],
      },
    ],
  },
  {
    id: 'zf-schaltungstheorie-ordner',
    name: 'Schaltungstheorie',
    color: 'sage',
    description: 'Schaltungstheorie (Joham/Nossek, TUM, WS 26/27): Zusammenfassung des Vorlesungsskriptums Kapitel 1–10 und das CheatSheet mit allen Formeln auf 10 Seiten.',
    docs: [
      {
        // id bleibt wie vor der Umstellung auf einen Ordner, damit die gespeicherte Leseposition erhalten bleibt
        id: 'zf-schaltungstheorie',
        name: 'Zusammenfassung Kapitel 1–10',
        description: 'Zusammenfassung des Vorlesungsskriptums (Joham/Nossek, TUM), Kapitel 1–10, mit Abbildungen aus dem Skript. Gelb = klausurrelevant, rot umrandet = typische Falle.',
        dir: 'zusammenfassungen/schaltungstheorie/',
        pages: 58,
        width: 1241, height: 1754,
        pdf: 'zusammenfassungen/schaltungstheorie/Schaltungstheorie_Zusammenfassung.pdf',
        toc: [
          [0, 4, "1 Grundlagen und Kirchhoff-Gesetze (Kap. 1–2)"],
          [1, 4, "Konzentriertheitshypothese"],
          [1, 4, "Zählpfeile und Tore"],
          [1, 5, "Kirchhoff’sches Stromgesetz (KCL)"],
          [1, 6, "Kirchhoff’sches Spannungsgesetz (KVL)"],
          [0, 7, "2 Resistive Eintore (Kap. 3)"],
          [1, 7, "Algebraische Beschreibungsformen"],
          [1, 7, "Eigenschaften resistiver Eintore"],
          [2, 8, "Dualität"],
          [1, 8, "Streng lineare Eintore"],
          [2, 9, "Widerstandsgeraden"],
          [1, 10, "Diodenmodelle"],
          [1, 10, "Eintorgrundschaltungen"],
          [2, 10, "Umpolung"],
          [2, 11, "Parallel- und Serienschaltung (allgemein nichtlinear)"],
          [2, 11, "Lineare Widerstände und parallele Summe"],
          [1, 12, "Lineare Quellen"],
          [1, 13, "Stückweise lineare Widerstände"],
          [1, 14, "Eintorschaltungen: Arbeitspunkt"],
          [1, 14, "Großsignalanalyse"],
          [1, 15, "Linearisierung und Kleinsignalanalyse"],
          [0, 17, "3 Resistive Zweitore (Kap. 4)"],
          [1, 17, "Sechs explizite Beschreibungsformen"],
          [1, 18, "Streng lineare Zweitore: Kern- und Bildbeschreibung"],
          [1, 18, "Bedeutung der Matrixelemente (Messvorschrift)"],
          [1, 19, "Umrechnung der Zweitormatrizen"],
          [1, 20, "Nicht quellenfreie lineare Zweitore"],
          [1, 20, "Linearisierung von Zweitoren"],
          [1, 21, "Eigenschaften resistiver Zweitore"],
          [1, 22, "Spezielle Zweitore (Klassifikation über die Kettenmatrix)"],
          [2, 23, "Gesteuerte Quellen"],
          [2, 24, "Nullor"],
          [2, 24, "Idealer Übertrager"],
          [2, 25, "Gyrator (Dualwandler)"],
          [2, 25, "Negativ-Immittanz-Konverter (NIK)"],
          [1, 25, "Zusammenschaltung von Zweitoren"],
          [0, 27, "4 Operationsverstärker (Kap. 5)"],
          [1, 28, "Idealisiertes (stückweise lineares) Modell"],
          [1, 29, "Grundschaltungen"],
          [1, 31, "Stückweise lineare Widerstände mit OpAmp"],
          [1, 32, "Lineare OpAmp-Schaltungen: gesteuerte Quellen"],
          [0, 34, "5 Resistive Mehrtore (Kap. 6)"],
          [1, 35, "Mehrtor-Übertrager"],
          [1, 36, "Zirkulator"],
          [1, 37, "Multiplizierer und Dividierer"],
          [0, 37, "6 Allgemeine Analyseverfahren (Kap. 7)"],
          [1, 37, "Netzwerkgraph und Baum"],
          [1, 39, "Knoteninzidenzmatrix"],
          [1, 39, "Satz von Tellegen"],
          [1, 39, "Tableau-Gleichungen"],
          [1, 40, "Newton-Raphson-Algorithmus"],
          [1, 41, "Reduzierte Knotenspannungsanalyse (KSA)"],
          [2, 42, "Direktes Aufstellen (Stempel)"],
          [1, 44, "Nicht spannungsgesteuerte Elemente in Gk"],
          [1, 46, "Reduzierte Maschenstromanalyse"],
          [0, 46, "7 Netzwerkeigenschaften (Kap. 8)"],
          [1, 46, "Duales Netzwerk"],
          [1, 47, "Substitutionstheorem"],
          [1, 48, "Superpositionsprinzip"],
          [1, 49, "Zweipol-Ersatzschaltungen (Helmholtz/Thévenin, Mayer/Norton)"],
          [1, 50, "Passivität und inkrementale Passivität"],
          [0, 50, "8 Reaktive Netzwerkelemente (Kap. 9)"],
          [1, 50, "Ladung und Fluss"],
          [1, 51, "Lineare Reaktanzen"],
          [1, 52, "Eigenschaften"],
          [1, 54, "Zusammenschaltung linearer Reaktanzen"],
          [1, 54, "Kapazitive und induktive Mehrtore"],
          [0, 55, "9 Komplexe Wechselstromrechnung (Kap. 10)"],
          [1, 55, "Zeiger"],
          [1, 56, "Elemente im Zeigerbereich"],
          [1, 56, "Leistung"],
          [0, 57, "10 Klausur-Rezepte und typische Fallen"],
          [1, 57, "Rezept: Arbeitspunkt + Kleinsignal"],
          [1, 57, "Rezept: Zweitormatrix bestimmen"],
          [1, 57, "Rezept: OpAmp-Schaltung"],
          [1, 57, "Rezept: Reduzierte Knotenspannungsanalyse"],
          [1, 58, "Rezept: Thévenin/Norton"],
          [1, 58, "Häufige Fallen"]
        ],
      },
      {
        id: 'zf-schaltungstheorie-cheatsheet',
        name: 'CheatSheet',
        description: 'Formelsammlung zu Kapitel 1–10 mit Klausur-Rezepten, Merktabellen für Kurzfragen, durchgerechneten Musteraufgaben und Standardbegründungen aus den Altklausuren. Gelb = auswendig, rot = Falle. Am Handy quer halten oder hineinzoomen.',
        dir: 'zusammenfassungen/schaltungstheorie/cheatsheet/',
        pages: 10,
        width: 2573, height: 1819,
        pdf: 'zusammenfassungen/schaltungstheorie/cheatsheet/Schaltungstheorie_CheatSheet.pdf',
        toc: [
          [0, 1, "1 Grundlagen & Kirchhoff"],
          [1, 1, "Konzentriertheit"],
          [1, 1, "Zählpfeile, Tore"],
          [1, 1, "KCL / KVL"],
          [0, 1, "2 Resistive Eintore"],
          [1, 1, "Beschreibungsformen"],
          [1, 1, "Eigenschaften"],
          [1, 1, "Dualität (Konstante Rd in Ω)"],
          [1, 1, "Streng linear"],
          [1, 1, "Dioden"],
          [1, 1, "Umpolung"],
          [1, 1, "Parallel / Serie (nichtlinear)"],
          [1, 1, "Lineare Widerstände"],
          [1, 1, "Lineare Quellen"],
          [1, 1, "Stückweise linear"],
          [1, 2, "Arbeitspunkt"],
          [1, 2, "Großsignal"],
          [1, 2, "Linearisierung & Kleinsignal"],
          [0, 2, "3 Resistive Zweitore"],
          [1, 2, "Sechs explizite Formen"],
          [1, 2, "Streng linear: Kern & Bild"],
          [1, 2, "Messvorschrift"],
          [1, 2, "Umrechnung (ΔX = det X)"],
          [1, 2, "Existenz der Formen, Kette → Bild"],
          [1, 2, "Nicht quellenfrei"],
          [1, 2, "KS-LL für die Kette, duale Kette"],
          [1, 3, "Linearisierung"],
          [1, 3, "Eigenschaften"],
          [1, 3, "Beschaltetes Zweitor/Mehrtor: Arbeitspunkt"],
          [1, 3, "Induktives Zweitor (Φ statt u, sonst wie resistiv)"],
          [1, 3, "Spezielle Zweitore (über A)"],
          [1, 3, "Gesteuerte Quellen"],
          [1, 3, "Nullor"],
          [1, 3, "Idealer Übertrager"],
          [1, 3, "Gyrator (Dualwandler)"],
          [1, 3, "NIK"],
          [1, 3, "Zusammenschaltung"],
          [0, 4, "4 Operationsverstärker"],
          [1, 4, "Ideales Modell (A0 → ∞)"],
          [1, 4, "Grundschaltungen"],
          [1, 4, "Allg. Summierer"],
          [1, 4, "Differenzverstärker (Superposition)"],
          [1, 4, "NIK mit OpAmp"],
          [1, 4, "Stückweise linear mit OpAmp"],
          [1, 4, "Gesteuerte Quellen mit OpAmp (gem. Masse)"],
          [0, 5, "5 Resistive Mehrtore"],
          [1, 5, "Mehrtor-Übertrager"],
          [1, 5, "Zirkulator"],
          [1, 5, "Multiplizierer / Dividierer"],
          [0, 5, "6 Allgemeine Analyseverfahren"],
          [1, 5, "Graph & Baum"],
          [1, 5, "Knoteninzidenzmatrix"],
          [1, 5, "Tellegen"],
          [1, 5, "Tableau"],
          [1, 5, "Newton-Raphson"],
          [1, 5, "Newton-Raphson im Tableau (1 Schritt)"],
          [1, 6, "Reduzierte KSA"],
          [1, 6, "Nicht spannungsgesteuert → Gk"],
          [1, 6, "Ideale U-Quelle ohne Serien-R in der KSA"],
          [1, 6, "Reduzierte Maschenstromanalyse"],
          [0, 6, "7 Netzwerkeigenschaften"],
          [1, 6, "Duales Netzwerk"],
          [1, 7, "Substitutionstheorem"],
          [1, 7, "Superposition"],
          [1, 7, "Thévenin / Norton"],
          [1, 7, "Passivität"],
          [0, 7, "8 Reaktive Netzwerkelemente"],
          [1, 7, "Ladung & Fluss"],
          [1, 7, "Linear"],
          [1, 7, "Eigenschaften"],
          [1, 7, "Zusammenschaltung"],
          [1, 7, "Mehrtore"],
          [0, 8, "9 Komplexe Wechselstromrechnung"],
          [1, 8, "Zeiger"],
          [1, 8, "Elemente"],
          [1, 8, "Beispiel (L, C, i0, u0)"],
          [1, 8, "Leistung"],
          [0, 8, "10 Anhang: Mathe-Werkzeuge"],
          [1, 8, "Lineare Algebra"],
          [1, 8, "Linearisierung"],
          [1, 8, "Graphen"],
          [0, 8, "11 Klausur-Rezepte"],
          [1, 8, "AP + Kleinsignal"],
          [1, 8, "Zweitormatrix"],
          [1, 8, "OpAmp"],
          [1, 8, "Reduzierte KSA"],
          [1, 8, "Thévenin"],
          [1, 8, "Wechselstrom"],
          [0, 8, "12 Ergänzungen"],
          [1, 8, "Element an der Gleichung erkennen"],
          [1, 8, "Kennlinie: Eigenschaften ablesen"],
          [1, 8, "Dualität: Quellen und gesteuerte Quellen"],
          [1, 8, "AP rechnerisch: Fallunterscheidung"],
          [1, 8, "Bild/Kern → explizite Form"],
          [1, 8, "Streng lineares Zweitor: Eigenschaften aus G ablesen (R analog)"],
          [1, 9, "Zweitor mit Quellen: KS-LL-Methode"],
          [1, 9, "Nichtlineares Element im Zweitor linearisieren"],
          [1, 9, "T-Glied und Umrechnung T ↔ π"],
          [0, 9, "13 Aus den Altklausuren"],
          [1, 9, "Graph, Inzidenzmatrix, Messungen prüfen"],
          [1, 9, "OpAmp in allen drei Bereichen"],
          [1, 9, "OpAmp: Aussteuergrenzen und Schaltschwellen"],
          [1, 9, "Nichtlineare Reaktanz: Zeitverläufe und Arbeit"],
          [1, 9, "Komplexe Zahlen"],
          [1, 9, "Impedanzen und Resonanz"],
          [1, 9, "Wechselstrom: Antwort, Überlagerung, Energie"],
          [1, 9, "Leistung: Einheiten und Anpassung"],
          [1, 9, "Rechenhilfen"],
          [0, 9, "14 Merktabellen für Kurzfragen"],
          [1, 9, "Eintore: Steuerung, Leistung, Dualität"],
          [1, 9, "Spezielle Zweitore: Welche Beschreibung existiert?"],
          [1, 9, "Was sieht man an Tor 1, wenn Tor 2 so beschaltet ist?"],
          [1, 9, "Zusammenschaltungen, die man sofort sieht"],
          [1, 9, "Dimensionen und Einheiten"],
          [0, 9, "15 Musteraufgaben mit Zahlen"],
          [1, 9, "A) Baumkonzept: A und B aufstellen"],
          [1, 9, "B) Reduzierte KSA mit VCCS"],
          [1, 9, "C) KSA mit Nullor (invertierender Verstärker)"],
          [1, 9, "D) Arbeitspunkt, Linearisierung, Kleinsignal, Newton"],
          [1, 10, "E) Nichtlineares Zweitor linearisieren"],
          [1, 10, "F) Betriebsmatrix auswerten"],
          [1, 10, "G) Transistor-Zweitor umrechnen und belasten"],
          [1, 10, "H) Innenwiderstand mit gesteuerter Quelle"],
          [1, 10, "I) OpAmp in drei Bereichen (invertierend)"],
          [1, 10, "J) Wechselstrom: Strom, Leistung, Kompensation"],
          [1, 10, "K) Zwei Frequenzen überlagern"],
          [1, 10, "L) Nichtlineare Kapazität"],
          [1, 10, "M) Induktives Zweitor als Kette (Φ statt u)"],
          [1, 10, "N) Zweitor mit innerer Quelle (KS-LL)"],
          [1, 10, "O) Duale Schaltung mit Rd = 1 kΩ"],
          [1, 10, "P) Stückweise lineare Kennlinie: Äste testen"],
          [1, 10, "Q) Beschaltetes Zweitor"],
          [1, 10, "R) NIK mit Sättigung (OpAmp)"],
          [1, 10, "S) Memristor"],
          [1, 10, "T) Matrix umrechnen: G → H"],
          [1, 10, "U) Kette Gyrator – Längswiderstand – Gyrator"],
          [1, 10, "V) Newton-Schritt im Gleichungssystem (Schaltung aus D)"],
          [1, 10, "W) Superposition"],
          [1, 10, "X) Eingangsimpedanz in Real- und Imaginärteil"],
          [1, 10, "Y) Leistungsanpassung"],
          [1, 10, "Z) Duale Kennlinie zeichnen"],
          [1, 10, "Zu B) Ideale U-Quelle und CCCS in der KSA"],
          [0, 10, "16 Standardbegründungen"],
          [1, 10, "Tableau-Zeile → Bauteil (Schaltung aus Matrix zeichnen)"],
          [0, 10, "17 Klausurthemen nach Häufigkeit (letzte 8 Klausuren)"],
          [1, 10, "Checkliste vor der Abgabe"]
        ],
      },
    ],
  },
  {
    "id": "zf-computertechnik",
    "name": "Computertechnik",
    "color": "peach",
    "description": "Computertechnik (Modul Computertechnik und Programmieren, TUM, WS 26/27): Zusammenfassung des ganzen Skripts, Kapitel 1–8.",
    "docs": [
      {
        "id": "zf-computertechnik-zusammenfassung",
        "name": "Zusammenfassung Kapitel 1–8",
        "description": "Skript Computertechnik Kapitel 1–8: Zahlendarstellung, arithmetische Schaltungen, Universalrechner, Befehlssätze, MMIX (Befehle, Speicher, Funktionsaufrufe), Pipelining, Cache. Mit eigenen Rechenbeispielen, Klausurfallen und Spickzettel. Grün = Kapitel, lila = Unterabschnitte, gelb = essenziell.",
        "dir": "zusammenfassungen/computertechnik/zusammenfassung/",
        "pages": 17,
        "width": 1241,
        "height": 1754,
        "pdf": "zusammenfassungen/computertechnik/zusammenfassung/Computertechnik_Zusammenfassung.pdf",
        "toc": [
          [
            0,
            2,
            "1 Einleitung: Computer, Prozessor, Programm"
          ],
          [
            1,
            2,
            "1.1 Problemspezifische Schaltung"
          ],
          [
            1,
            2,
            "1.2 Universelle Schaltung (Prozessor)"
          ],
          [
            0,
            2,
            "2 Darstellung von Zahlen und Zeichen"
          ],
          [
            1,
            2,
            "2.1 Bits, Byte, Hexadezimal"
          ],
          [
            1,
            3,
            "2.2 Zeichen: ASCII, Unicode, UTF-8"
          ],
          [
            1,
            3,
            "2.3 Stellenwertsysteme"
          ],
          [
            1,
            3,
            "2.4 Festkommazahlen"
          ],
          [
            1,
            4,
            "2.5 Gleitkommazahlen nach IEEE 754"
          ],
          [
            0,
            5,
            "3 Arithmetische Schaltungen"
          ],
          [
            1,
            5,
            "3.1 Schaltungselemente"
          ],
          [
            1,
            5,
            "3.2 Halb- und Volladdierer"
          ],
          [
            1,
            5,
            "3.3 Ripple-Carry-Addierer/Subtrahierer"
          ],
          [
            1,
            6,
            "3.4 Carry-Look-Ahead (CLA)"
          ],
          [
            1,
            6,
            "3.5 Addition und Subtraktion von Gleitkommazahlen"
          ],
          [
            1,
            6,
            "3.6 Multiplikation"
          ],
          [
            1,
            7,
            "3.7 Subtraktion"
          ],
          [
            1,
            7,
            "3.8 Division"
          ],
          [
            0,
            7,
            "4 Universalrechner"
          ],
          [
            1,
            7,
            "4.1 Aufbau"
          ],
          [
            1,
            8,
            "4.2 Assembler"
          ],
          [
            0,
            8,
            "5 Befehlssätze und ihre Klassifikation"
          ],
          [
            0,
            9,
            "6 MMIX-Prozessor"
          ],
          [
            1,
            9,
            "6.1 Programmiermodell und Register"
          ],
          [
            1,
            9,
            "6.2 Speicher"
          ],
          [
            1,
            10,
            "6.3 MMIX-Programme"
          ],
          [
            1,
            11,
            "6.4 MMIX-Befehle"
          ],
          [
            1,
            13,
            "6.5 Funktionsaufrufe"
          ],
          [
            0,
            14,
            "7 Pipelining"
          ],
          [
            1,
            14,
            "7.1 Konflikte (Hazards)"
          ],
          [
            0,
            15,
            "8 Cache"
          ],
          [
            1,
            15,
            "8.1 Motivation und Lokalität"
          ],
          [
            1,
            15,
            "8.2 Begriffe"
          ],
          [
            1,
            16,
            "8.3 Cache-Organisationen"
          ],
          [
            0,
            16,
            "9 Spickzettel"
          ]
        ]
      }
    ]
  },
  {
    "id": "zf-programmieren",
    "name": "Programmieren",
    "color": "sky",
    "description": "Programmieren in C (Modul Computertechnik und Programmieren): Skript-Zusammenfassungen Kapitel 2–4 und Kapitel 5, C-Syntax-Überblick und die Programmieraufgaben 04/05 ohne Lösungen.",
    "docs": [
      {
        "id": "zf-programmieren-zusammenfassung",
        "name": "Zusammenfassung Kapitel 2–4",
        "description": "Skript S. 20–111: Computer-Modelle und Programmausführung, Toolchain, Übersetzungsphasen, ISA/ABI, Linker und Loader, Funktionen, main, printf, Escaping, Kommentare.",
        "dir": "zusammenfassungen/programmieren/zusammenfassung/",
        "pages": 13,
        "width": 1241,
        "height": 1754,
        "pdf": "zusammenfassungen/programmieren/zusammenfassung/Zusammenfassung_Programmieren_Kap2-4.pdf",
        "toc": [
          [
            0,
            1,
            "Computer-Modelle und Programmausführung"
          ],
          [
            1,
            1,
            "Prinzip-Modell: der Ausführungs-Zyklus"
          ],
          [
            1,
            1,
            "Verfeinertes Modell: SSD, DRAM, Register"
          ],
          [
            1,
            2,
            "Maschinen- und Assembler-Code"
          ],
          [
            1,
            2,
            "Bare-Metal-Programmausführung (Mikrocontroller)"
          ],
          [
            1,
            2,
            "Programmausführung mit Betriebssystem"
          ],
          [
            1,
            3,
            "Speicher und Dateisystem"
          ],
          [
            1,
            4,
            "Befehls-Schnittstelle: Shell"
          ],
          [
            0,
            4,
            "Programmieren auf Hochsprachen-Ebene"
          ],
          [
            1,
            4,
            "Vorteile einer höheren Abstraktionsebene"
          ],
          [
            1,
            4,
            "Toolchain: Programme erstellen und starten"
          ],
          [
            1,
            5,
            "Die Phasen des Übersetzens"
          ],
          [
            1,
            6,
            "ISA und ABI"
          ],
          [
            1,
            6,
            "Linker, Binärdatei, Loader"
          ],
          [
            1,
            7,
            "Shell- und git-Befehle für die Aufgaben"
          ],
          [
            0,
            8,
            "Programm-Strukturierung mit Funktionen"
          ],
          [
            1,
            8,
            "Funktionen zur Strukturierung"
          ],
          [
            1,
            8,
            "Parametrierbarkeit, Input/Output-System, Black-Box"
          ],
          [
            1,
            8,
            "Funktionsaufruf"
          ],
          [
            1,
            8,
            "Funktionsdefinition und Funktionsdeklaration"
          ],
          [
            1,
            9,
            "Die Haupt-Funktion main"
          ],
          [
            1,
            10,
            "Die Funktion printf"
          ],
          [
            1,
            13,
            "Escaping"
          ],
          [
            1,
            13,
            "Kommentare"
          ]
        ]
      },
      {
        "id": "zf-programmieren-kapitel5",
        "name": "Zusammenfassung Kapitel 5",
        "description": "Skript S. 112–156, Datentypen und Variable: Objekte, Deklaration und Initialisierung, Typen im Speicher (Little Endian, Strings, Wortbreiten, bool, _BitInt, _Complex, _Decimal), Bezeichner, Literale und Unicode (UTF-8/16/32). Mit „Kurz erklärt“-Kästen, Klausurfallen, Fehlerliste des Skripts und Spickzettel.",
        "dir": "zusammenfassungen/programmieren/kapitel5/",
        "pages": 8,
        "width": 1241,
        "height": 1754,
        "pdf": "zusammenfassungen/programmieren/kapitel5/Zusammenfassung_Kapitel5.pdf",
        "toc": [
          [
            0,
            1,
            "5.1 Objekte und Variable"
          ],
          [
            0,
            2,
            "5.2 Variablen-Deklaration und -Definition"
          ],
          [
            0,
            2,
            "5.3 Initialisierung"
          ],
          [
            0,
            2,
            "5.4 Typspezifizierer – Datentypen"
          ],
          [
            1,
            3,
            "5.4.1 void"
          ],
          [
            1,
            3,
            "5.4.2 Ganzzahltypen und Little Endian"
          ],
          [
            1,
            3,
            "5.4.3 char, Zeichenketten und Zeiger"
          ],
          [
            1,
            3,
            "5.4.4 Wortbreiten und sizeof"
          ],
          [
            1,
            3,
            "5.4.5 Gleitkommatypen"
          ],
          [
            1,
            4,
            "5.4.6 bool"
          ],
          [
            1,
            4,
            "5.4.7 _BitInt(N) – Ganzzahlen mit beliebiger Breite"
          ],
          [
            1,
            4,
            "5.4.8 Komplexe Zahlen – _Complex"
          ],
          [
            1,
            4,
            "5.4.9 Dezimale Gleitkommazahlen – _Decimal32/64/128"
          ],
          [
            0,
            5,
            "5.5 Bezeichner und Schlüsselwörter"
          ],
          [
            0,
            5,
            "5.6 Literale"
          ],
          [
            1,
            5,
            "5.6.1 Vom Text zur Binärzahl"
          ],
          [
            1,
            5,
            "5.6.2 Präfixe: Basis festlegen"
          ],
          [
            1,
            6,
            "5.6.3 Suffixe: Typklasse festlegen"
          ],
          [
            1,
            6,
            "5.6.4 Gleitkomma-Literale"
          ],
          [
            1,
            6,
            "5.6.5 Unicode: Codepoints und Codeunits"
          ],
          [
            1,
            7,
            "5.6.6 Zeichen-Literale"
          ],
          [
            1,
            7,
            "5.6.7 String-Literale"
          ],
          [
            0,
            7,
            "Aufgaben in Kapitel 5"
          ],
          [
            0,
            8,
            "Fehler und Ungenauigkeiten im Skript"
          ],
          [
            0,
            8,
            "Spickzettel Kapitel 5"
          ]
        ]
      },
      {
        "id": "zf-programmieren-c-syntax",
        "name": "C-Syntax-Überblick",
        "description": "Die wichtigste C-Syntax zum Lernen, Skript Kapitel 2–5: jeder Abschnitt mit „Kurz erklärt“ (was und wozu), Code, Merke- und Klausurfallen-Kästen. Mit Datentypen und Literalen aus Kapitel 5, printf mit farbigen Bausteinen, allen Formaten aus den Aufgaben, Schlüsselwörtern und Tabellen für Terminal, Compiler, git und VS Code.",
        "dir": "zusammenfassungen/programmieren/c-syntax/",
        "pages": 14,
        "width": 1241,
        "height": 1754,
        "pdf": "zusammenfassungen/programmieren/c-syntax/C-Syntax_Ueberblick.pdf",
        "toc": [
          [
            0,
            2,
            "1 Grundgerüst eines Programms"
          ],
          [
            1,
            2,
            "1.1 main mit Kommandozeilen-Argumenten"
          ],
          [
            0,
            3,
            "2 Kommentare"
          ],
          [
            0,
            3,
            "3 Variablen und Datentypen"
          ],
          [
            1,
            3,
            "3.1 Deklaration, Definition, Initialisierung, Zuweisung"
          ],
          [
            1,
            3,
            "3.2 Ganzzahltypen"
          ],
          [
            1,
            4,
            "3.3 Gleitkommatypen"
          ],
          [
            1,
            4,
            "3.4 bool, _BitInt(N), _Complex"
          ],
          [
            1,
            4,
            "3.5 sizeof"
          ],
          [
            0,
            5,
            "4 Bezeichner (Namen)"
          ],
          [
            1,
            5,
            "4.1 Schlüsselwörter (C23) – nicht als Namen erlaubt"
          ],
          [
            0,
            5,
            "5 Literale"
          ],
          [
            1,
            5,
            "5.1 Ganzzahl-Literale"
          ],
          [
            1,
            6,
            "5.2 Gleitkomma-Literale"
          ],
          [
            1,
            6,
            "5.3 Zeichen und Zeichenketten"
          ],
          [
            0,
            6,
            "6 Ausgabe mit printf"
          ],
          [
            1,
            6,
            "6.1 Aufbau eines Platzhalters"
          ],
          [
            1,
            7,
            "6.2 Die Bausteine im Detail"
          ],
          [
            1,
            7,
            "6.3 Beispiele in Bausteine zerlegt"
          ],
          [
            1,
            8,
            "6.4 Spezifizierer und erwarteter Typ"
          ],
          [
            1,
            8,
            "6.5 Weitere Formate aus den Aufgaben"
          ],
          [
            0,
            9,
            "7 Escape-Sequenzen"
          ],
          [
            0,
            9,
            "8 Eingabe mit scanf"
          ],
          [
            0,
            10,
            "9 Operatoren"
          ],
          [
            0,
            10,
            "10 Kontrollstrukturen"
          ],
          [
            0,
            11,
            "11 Funktionen"
          ],
          [
            0,
            11,
            "12 Arrays und Zeichenketten"
          ],
          [
            0,
            11,
            "13 Zeiger"
          ],
          [
            0,
            12,
            "14 Strukturen"
          ],
          [
            0,
            12,
            "15 Dynamischer Speicher (Heap)"
          ],
          [
            0,
            12,
            "16 Präprozessor"
          ],
          [
            0,
            12,
            "17 Wichtige Header"
          ],
          [
            0,
            13,
            "18 Werkzeuge: Terminal, Compiler, git, VS Code"
          ],
          [
            1,
            13,
            "18.1 Terminal (Shell)"
          ],
          [
            1,
            13,
            "18.2 Compiler"
          ],
          [
            1,
            13,
            "18.3 git"
          ],
          [
            1,
            14,
            "18.4 VS Code"
          ],
          [
            0,
            14,
            "19 Typische Fehler"
          ]
        ]
      },
      {
        "id": "zf-programmieren-aufgaben",
        "name": "Programmieraufgaben 04 und 05",
        "description": "Abschnitt 04 (S. 69–111) und 05 (S. 112–156): was bei jeder Aufgabe zu tun ist und wozu, mit M/C-Markierung und Windows-Hinweisen. Ohne Lösungen. Neu: Bei jeder Aufgabe steht im Kasten „Ausgabe am Ende“, was im Terminal herauskommen soll.",
        "dir": "zusammenfassungen/programmieren/aufgaben/",
        "pages": 19,
        "width": 1241,
        "height": 1754,
        "pdf": "zusammenfassungen/programmieren/aufgaben/Programmieraufgaben_04_05.pdf",
        "toc": [
          [
            0,
            3,
            "04.05 Die Haupt-Funktion main"
          ],
          [
            0,
            4,
            "04.06 Die Funktion printf"
          ],
          [
            0,
            10,
            "04.07 Escaping"
          ],
          [
            0,
            10,
            "04.08 Kommentare"
          ],
          [
            0,
            12,
            "05.04 Typspezifizierer"
          ],
          [
            0,
            15,
            "05.05 Bezeichner"
          ],
          [
            0,
            16,
            "05.06 Literale"
          ],
          [
            0,
            19,
            "Auffälligkeiten im Skript"
          ]
        ]
      }
    ]
  },
];
