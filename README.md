# Karteikarten

Minimalistische Karteikarten-App für den Browser – ohne Installation, ohne Anmeldung.

**App öffnen:** https://superpuff027.github.io/karteikarten/

## Als App installieren

Die App lässt sich auf den Home-Bildschirm legen, startet dann im Vollbild und funktioniert auch offline. In der App gibt es dafür unten im Menü den Knopf **„Auf Home-Bildschirm installieren“**.

- **iPhone/iPad:** Link in Safari öffnen → Teilen-Symbol → „Zum Home-Bildschirm“ → „Hinzufügen“
- **Android:** Link in Chrome öffnen → „Installieren“ antippen (oder Menü ⋮ → „App installieren“)
- **PC/Mac:** In Chrome oder Edge auf das Installieren-Symbol in der Adressleiste klicken

## Funktionen

- **Lernsets als Ordner** – im Menü einen Ordner wählen und nur dieses Fach lernen
- **Kartensuche im Ordner** – oben im Ordner nach einzelnen Karten suchen; Groß-/Kleinschreibung, Akzente und ß/ss spielen keine Rolle, durchsucht werden Begriff, Anwendung, Definition, Berechnung und Vertiefung (im Hauptordner über alle Kapitel). Bei Tippfehlern schlägt die Suche den wahrscheinlichsten Begriff vor („Meintest du …?“) und zeigt gleich dessen Treffer
- **Karte antippen zum Umdrehen** – Begriff → Erklärung oder umgekehrt (Erklärung → Begriff)
- **Vertiefungskarten** – Begriffe mit mehr Inhalt bekommen eine zweite Karte („Begriff: Methode“)
- **Berechnungs-Karten** – zu allem, was man berechnen kann, eine Karte mit dem Rechenweg in Schritten und einem durchgerechneten Beispiel („Begriff: Berechnung“) – in Analysis, Lineare Algebra, Schaltungstheorie und Computertechnik
- **Drei Bewertungen** – *Nicht gewusst*, *Unsicher*, *Gewusst*; gewusste Karten werden beim Wiederholen seltener abgefragt, schwache zuerst
- **Nur Schwache wiederholen** – im Ordner (und am Ende einer Runde) der Knopf „Nur Unsichere und Nicht gewusste (N)“: lernt nur die Karten, die zuletzt mit *Unsicher* oder *Nicht gewusst* bewertet wurden, nicht gewusste zuerst
- **Lernstand** pro Ordner mit Fortschrittsbalken
- **Eigene Ordner und Karten** direkt in der App anlegen
- **Karten ansehen und bearbeiten** – in der Kartenliste eines Ordners eine Karte antippen: sie öffnet sich groß (antippen zum Umdrehen, ‹ › zum Blättern); über den Stift oben rechts lässt sie sich bearbeiten. Änderungen an Karten aus Skripten werden nur im eigenen Browser gespeichert und lassen sich mit „Original wiederherstellen“ zurücknehmen
- **Hell- und Dunkelmodus**
- Für das **Hochformat** am Handy gemacht (funktioniert auch quer und am PC)
- **Formeln im LaTeX-Stil** (KaTeX)
- **Kurze Codebeispiele** auf den Karten zu Begriffen, die man in Code schreiben kann

Lernstand und eigene Karten werden nur im eigenen Browser gespeichert (localStorage) – jedes Gerät hat seinen eigenen Stand.

## Tastatur

| Taste | Aktion |
|---|---|
| Leertaste / Enter | Karte umdrehen |
| 1 / ← | Nicht gewusst |
| 2 / ↓ | Unsicher |
| 3 / → | Gewusst |
| Esc | Lernen beenden |

## Enthaltene Lernsets

- **Programmierpraktikum** (TUM Elektrotechnik, 1. Semester) – das Wichtigste fürs Programmieren mit kurzen Codebeispielen, in 3 Kapitel-Unterordnern plus Unterordner C-Syntax nach dem C-Syntax-Überblick (Grundgerüst, Datentypen, printf/scanf, Operatoren, Kontrollstrukturen, Funktionen, Arrays/Strings, Zeiger, struct, Heap, Präprozessor, Header, Shell, typische Fehler); jede Karte fragt nur eine Sache ab (z. B. vorne „Gleitkommazahl doppelter Genauigkeit“, hinten `double`); unter dem Begriff steht, was gefragt ist (z. B. „(→ Datentyp)“, „(→ Formatspezifizierer)“, „(→ Befehl)“), Datentyp-Karten zeigen hinten auch den printf-Platzhalter und ein Beispiel
- **Schaltungstheorie** (TUM Elektrotechnik, 1. Semester) – in 11 Kapitel-Unterordnern, einzeln oder alle zusammen lernbar; Berechnungs-Karten mit durchgerechneten Zahlenbeispielen und 45 selbst gezeichneten Schaltbild-Karten (erzeugt mit `tools/schaltbilder.py`)
- **Computertechnik** (TUM Elektrotechnik, 1. Semester) – Zahlendarstellung, arithmetische Schaltungen, Universalrechner, Befehlssätze, MMIX, Pipelining, Cache; in 8 Kapitel-Unterordnern, mit kurzen MMIX-Codebeispielen und 25 selbst gezeichneten Schaltbild-Karten (erzeugt mit `tools/ct_schaltbilder.py`)
- **Lineare Algebra 1** (TUM Elektrotechnik, 1. Semester) – Vektoren, LGS, Gauß, Matrizen, Inverse, Unterräume, Rangsatz, lineare Abbildungen, Basiswechsel, Markov-Ketten, Eigenwerte, Determinanten; in Kapitel-Unterordnern, mit 4 selbst gezeichneten Skizzen (`tools/la_schaltbilder.py`)
- **Analysis1** (TUM Elektrotechnik, 1. Semester) – Kapitel 1–5: Mengen, Induktion, Zahlbereiche, Ungleichungen, Supremum, Binomialformel, Trigonometrie, komplexe Zahlen, Folgen, Grenzwerte, Reihen, Funktionsgrenzwerte, Stetigkeit, Folgen und Reihen in ℂ, komplexe Exponentialfunktion, Potenzreihen, Differentialrechnung (Ableitung, Extremstellen, Mittelwertsatz, Monotonie, Krümmung, Umkehrfunktionen, Logarithmus, L’Hospital); in Abschnitts-Unterordnern, mit Berechnungs-Karten und 4 Skizzen (`tools/an_schaltbilder.py`) – dazu der Unterordner **Sätze** mit allen 42 nummerierten Sätzen des Skripts (Kapitel 1–5), nach Kapiteln gegliedert
- **Digitaltechnik** (TUM Elektrotechnik, 1. Semester) – Boolesche Algebra, Boolesche Funktionen und Normalformen, MOSFET, CMOS-Inverter und Verlustleistung, CMOS-Gatterentwurf, Logikminimierung (Karnaugh, Quine-McCluskey, Resolventenmethode), Multiplexer und Addierer, Flip-Flops, Timing, Pipelining, FSM, Speicher; gewichtet nach Zentral- und Tutorübung, in 11 Kapitel-Unterordnern; jede Karte fragt eine Sache ab (z. B. ein einzelnes Gesetz), darüber steht klein und grau die Themengruppe (z. B. „Vereinfachung“), mit Berechnungs-Karten (selbst gewählte Zahlenbeispiele) und 16 Schaltbild-Karten (darunter jedes Standardgatter mit Schaltzeichen, Wahrheitstabelle und Funktion) (`tools/dt_schaltbilder.py`)

## Zusammenfassungen

Unter **Zusammenfassungen** im Menü stehen ganze Skript-Zusammenfassungen zum Durchlesen (nicht als Karten):

- **Analysis 1** (Ordner) – *Zusammenfassung Kapitel 1–2* inkl. Themen aus Übungsblatt 1–5 (18 Seiten), *Zusammenfassung Kapitel 3–4* mit Spickzettel (8 Seiten), *Zusammenfassung Kapitel 5* Differentialrechnung mit Spickzettel (8 Seiten) und *Analysis 1 in Rezepten* mit 65 Lösungsrezepten inkl. Differentialrechnung und Aufgaben-Register (24 Seiten)
- **LinAlg** (Ordner) – *Zusammenfassung Kapitel 1–18* (11 Seiten) und *Lineare Algebra in Rezepten* mit 50 Lösungsrezepten und Aufgaben-Register (20 Seiten)
- **Schaltungstheorie** (Ordner) – *Zusammenfassung Kapitel 1–10* (58 Seiten) und *CheatSheet* mit Formeln, Klausur-Rezepten und Ergänzungen aus den Altklausuren (10 Seiten quer)

Jedes Dokument hat ein aufklappbares Inhaltsverzeichnis, „Weiterlesen ab Seite …“ und Knöpfe zum Öffnen und Herunterladen der PDF.

Die Seiten liegen als Bilder in `zusammenfassungen/<name>/` (erzeugt mit `tools/zusammenfassung.sh datei.pdf zusammenfassungen/<name>/`), der Eintrag mit Inhaltsverzeichnis steht in [`zusammenfassungen.js`](zusammenfassungen.js). Mehrere Dokumente lassen sich mit `docs: [...]` zu einem Ordner zusammenfassen (Beispiel: Analysis 1).

## Eigene Lernsets hinzufügen

Lernsets stehen in [`decks.js`](decks.js). Jeder Eintrag ist ein Ordner:

```js
{
  id: 'mein-fach',
  name: 'Mein Fach',
  color: 'sage',            // sage, rose, sky, sand, lilac, mint, peach, stone
  cards: [
    {
      term: 'Begriff',
      def: 'Kurze Definition – nur das Wichtigste.',
      ex: 'int x = 5;',         // optional: kurzes Codebeispiel auf der Rückseite
      more: 'Optional: ausführliche Erklärung (erzeugt eine zweite Karte).',
      moreLabel: 'Methode', // optional, Standard: „Methode“
      calc: 'Rechenweg …',   // optional: Berechnungs-Karte „Begriff: Berechnung“
    },
  ],
}
```

Kapitel mit `{ chapter: '…', folder: 'Sätze' }` landen in einem eigenen Unterordner des Lernsets (Beispiel: Analysis1 → Sätze → Kapitel); Karten mit `kind: 'satz'` heißen auf der Karte „Satz“ / „Aussage“.

Weitere Möglichkeiten (siehe [`decks/schaltungstheorie.js`](decks/schaltungstheorie.js)):

- `{ chapter: '1 Grundlagen' }` zwischen den Karten teilt das Lernset in Kapitel-Unterordner
- Karten mit `img: 'schaltbilder/datei.png'` sind Schaltbild-Karten (eine Seite Begriff, andere Seite Bild + `def` als Bildunterschrift)
- weitere Lernset-Dateien in `index.html` und `sw.js` eintragen

Formatierung in Texten: Leerzeile = neuer Absatz, `- ` = Liste, `1. ` = nummerierte Liste (z. B. Rechenschritte), `(I) ` bzw. `(a) ` am Zeilenanfang = Fallunterscheidung (jede Nummer in eigener Zeile), `**fett**`, `` `code` ``,
Formeln im LaTeX-Stil mit `$…$` (im Text) oder `$$…$$` (abgesetzt). In JavaScript-Strings Backslashes verdoppeln, z. B. `'$\\frac{a}{b}$'`.

Formeln brechen nie um: Eine zu breite Formel wird automatisch verkleinert. Lange Formeln deshalb lieber abgesetzt (`$$…$$`) schreiben und Gleichungsketten mit `\begin{aligned} a &= b \\ &= c \end{aligned}` auf mehrere Zeilen verteilen.

## Lokal starten

Einfach `index.html` im Browser öffnen – keine Abhängigkeiten, kein Build-Schritt.
