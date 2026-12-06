/* Lernsets aus Skripten.
 * Jeder Eintrag = ein Ordner. Pro Karte:
 *   term       – Hauptbegriff (Vorderseite)
 *   def        – nur das Wichtigste: Definition / kurze Erklärung
 *   ex         – optional: kurzes Codebeispiel (erscheint als Codeblock auf der Rückseite)
 *   more       – optional: Vertiefung -> erzeugt eine zweite Karte „Begriff: Methode“
 *   moreLabel  – optional: Bezeichnung der Vertiefung (Standard: „Methode“)
 * Farben: sage, rose, sky, sand, lilac, mint, peach, stone
 * Formatierung in Texten: Leerzeile = neuer Absatz, "- " = Liste, **fett**, `code`,
 *   Formeln im LaTeX-Stil: $…$ im Text, $$…$$ abgesetzt (Backslashes im JS-String doppelt: \\frac)
 */
window.DECKS = [
  {
    id: 'programmierpraktikum',
    name: 'Programmierpraktikum',
    color: 'sky',
    description: 'Skripte S. 13–156. Skript: Kapitel 2–5 (Computer-Modell, Toolchain, Funktionen, printf, Datentypen und Literale). Syntax: C-Syntax nach Themen zum Nachschlagen und Üben.',
    cards: [
      { chapter: '2 Computer-Modelle und Programmausführung', group: 'Skript' },
      {
        term: 'Befehl',
        def: 'Enthält die Information, welche Daten (Quelloperanden) wie verarbeitet werden (Operation) und wohin das Ergebnis geschrieben wird (Zieloperand).',
      },
      {
        term: 'Programm',
        def: 'Folge von Befehlen, die einer nach dem anderen ausgeführt werden.',
      },
      {
        term: 'CPU',
        def: 'Central Processing Unit (Mikroprozessor): lädt Befehle und Daten aus dem Speicher und führt die Befehle aus.',
      },
      {
        term: 'Arbeitsspeicher (RAM)',
        def: 'Random Access Memory: Speicher, mit dem der Prozessor arbeitet.\n- Programme und Daten werden vom Massenspeicher hineingeladen\n- volatil: Inhalt geht ohne Strom verloren',
      },
      {
        term: 'Adresse',
        def: 'Nummer einer adressierbaren Einheit im Speicher. Im RAM bilden je $8\\,\\text{Bit} = 1\\,\\text{Byte}$ eine Einheit; durchnummeriert ab 0.',
      },
      {
        term: 'Register',
        def: 'Sehr schnelle Speicher direkt in der CPU, die jeweils ein Datenwort (z. B. 64 Bit) enthalten; meist als SRAM ausgeführt.',
        more: 'Warum Register schneller sind als DRAM:\n- nur wenige Register → aufwendigere, schnellere Technik (SRAM) möglich\n- wenige Register → einfache Adressierung, kurze Zugriffszeit\n- direkt im Prozessor → kurze Datenpfade, geringe parasitäre Kapazitäten/Induktivitäten\n\nVorteil der Zweiteilung DRAM/Register: Ein Datenwort wird einmal (langsam) geladen und kann dann für viele Operationen (schnell) aus dem Register verwendet werden.',
        moreLabel: 'Methode',
      },
      {
        term: 'Befehlszähler',
        def: 'Register mit der Adresse des auszuführenden Befehls.\n- **normal:** $\\text{BZ} \\leftarrow \\text{BZ} + 4$ (Befehlslänge)\n- **Sprung:** $\\text{BZ} \\leftarrow \\text{BZ} + \\text{Offset}$',
      },
      {
        term: 'Maschinencode',
        def: 'Binär codierte Befehle (z. B. `0xA9BF7BFD`), die der Prozessor direkt ausführen kann.',
      },
      {
        term: 'Assembler-Code',
        def: 'Für Menschen lesbare Textform des Maschinencodes, z. B. `stp fp, lr, [sp,#-0x10]!`. Nicht direkt ausführbar.',
      },
      {
        term: 'Little Endian',
        def: 'Byte-Reihenfolge, bei der das niederwertigste Byte an der niedrigsten Adresse steht: `0xFD7BBFA9` liegt als `A9 BF 7B FD` im Speicher.',
        calc: 'Speicherbild eines Werts bestimmen:\n- Wert in Hex schreiben und in Bytes zerlegen\n- Bytes in umgekehrter Reihenfolge ablegen – niederwertigstes Byte an die niedrigste Adresse',
      },
      {
        term: 'Bare Metal',
        def: 'Programm läuft direkt auf der „nackten“ Hardware, ohne Betriebssystem – z. B. auf dem Mikrocontroller.',
        more: '- nach Reset: Start bei Adresse 0 (Reset-Interrupt) → Sprung in main\n- direkter Zugriff auf die Spezialregister des Prozessors: Betriebsmodus, Timer, PWM-Signale, Interrupts, ISRs\n- Funktion der Speicherstellen ergibt sich aus dem Datenblatt\n- auf einem PC ist dieser Zugriff nur dem Betriebssystem erlaubt',
        moreLabel: 'Methode',
      },
      {
        term: 'Interrupt',
        def: 'Asynchrone Unterbrechung des Programms durch ein Ereignis (z. B. Tastendruck, Timer-Ablauf), die einen Sprung in eine Interrupt-Service-Routine auslöst.',
      },
      {
        term: 'Interrupt-Service-Routine (ISR)',
        def: 'Programmteil, in den bei einem Interrupt verzweigt wird und der das Ereignis behandelt.',
      },
      {
        term: 'Kernel',
        def: 'Kern des Betriebssystems: verwaltet Speicher, Hardware und Dateisystem, startet und beendet Prozesse und führt sie quasi-parallel aus.',
      },
      {
        term: 'Prozess',
        def: 'Laufende Instanz eines Programms zusammen mit ihrem Prozess-Kontext.',
      },
      {
        term: 'Preemptives Multitasking',
        def: 'Prozesse werden per Timer-Interrupt nach jeder Zeitscheibe unterbrochen und abwechselnd stückweise ausgeführt – scheinbar parallel.',
        more: '- Kernel lädt Kontext von P1 und springt in P1\n- Zeitscheibe läuft ab → Timer-Interrupt → ISR des Betriebssystems\n- Kernel sichert Kontext von P1, lädt Kontext von P2, setzt P2 an seiner letzten Stelle fort\n- usw. für P3, P1, P2, …\n\nGegensatz **kooperatives Multitasking:** Programme werden nicht unterbrochen, sondern müssen freiwillig an den Kernel zurückgeben.',
        moreLabel: 'Ablauf',
      },
      {
        term: 'Kernel Space',
        def: 'Adressraum des Betriebssystems.',
      },
      {
        term: 'Kernel Mode',
        def: 'Ausführungsmodus mit privilegierten Rechten: Code darf auf alle System-Ressourcen zugreifen.',
      },
      {
        term: 'User Space',
        def: 'Getrennte virtuelle Adressräume der Programme.',
      },
      {
        term: 'User Mode',
        def: 'Ausführungsmodus mit eingeschränkten Rechten: nur zugewiesener Speicher und Rechenzeit.',
      },
      {
        term: 'System Call',
        def: 'Aufruf, mit dem ein User-Space-Programm Kernel-Ressourcen (Dateien, Netzwerk, …) nutzt: spezieller Befehl (x86-64: `syscall`, ARM: `svc`) → Wechsel in den Kernel Mode.',
        ex: "write(1, \"Hi\\n\", 3);  // Ausgabe über den Kernel",
      },
      {
        term: 'Dateisystem',
        def: 'Abstraktionsschicht, die Daten in Dateien statt in Blöcken organisiert: Dateinamen statt Blocknummern, Verzeichnisse, Metadaten, Verwaltung freier Blöcke.',
      },
      {
        term: 'Prompt',
        def: 'Eingabeaufforderung, z. B. `ab12cde@linux00:~$`. Zeigt, dass das System bereit für eine Eingabe ist.',
        more: '`ab12cde@linux00:~/Code$ ls -l -D "%F" 01_led`\n- `ab12cde` → Benutzer, `linux00` → Rechner/Host\n- `:` trennt Host und Pfad, `~/Code` → aktuelles Verzeichnis\n- `ls` → Programm/Utility oder Shell-Builtin\n- `-l` → Option, `-D "%F"` → Option mit Options-Argument, `01_led` → Operand\n- Enter schließt die Kommandozeile ab',
        moreLabel: 'Aufbau',
      },
      {
        term: 'Absoluter vs. relativer Pfad',
        def: '- **Absolut:** beginnt mit `/`, ganzer Weg vom Dateisystem-Ursprung\n- **Relativ:** ohne `/`, ausgehend vom aktuellen Verzeichnis',
        ex: "cd /home/ab12cde/Code   # absolut\ncd Code                  # relativ",
      },

      { chapter: '3 Programmieren auf Hochsprachen-Ebene', group: 'Skript' },
      {
        term: 'Hochsprache',
        def: 'Programmiersprache auf höherer Abstraktionsebene als Maschinencode, z. B. C.\n- Code unabhängig von der Hardware schreibbar\n- automatisch für verschiedene Prozessoren übersetzbar',
        more: '- hardwareunabhängig: kein Wissen über Register und Verarbeitungseinheiten nötig → niedrigere Einstiegsschwelle\n- Portabilität: automatische Übersetzung für verschiedene Prozessor-Architekturen\n- abstraktere Datentypen, Datenstrukturen (Listen, Bäume) und Operationen\n- implizit: Datentransport Speicher ↔ Register, Typkonvertierung, Stack',
        moreLabel: 'Vorteile',
      },
      {
        term: 'Portabilität',
        def: 'Ein Programm lässt sich automatisiert für verschiedene Prozessor-Architekturen übersetzen.',
      },
      {
        term: 'Toolchain',
        def: 'Werkzeugkette vom Quelltext zum laufenden Programm: Code-Editor → Compiler → Linker → Loader.',
        more: '- **Code-Editor** (VS Code, vim, …): Quellcode `.c` schreiben\n- **Compiler** (clang/gcc): Quelldateien → Objektdateien `.o` mit Maschinencode (braucht ISA/ABI)\n- **Linker** (ld/lld): Objektdateien + Bibliotheken → ausführbare Binärdatei (ELF/Mach-O)\n- **Loader** (ld-linux.so, dyld): dynamische Bibliotheken einbinden, Programm starten\n- dazu: git für Versionsverwaltung',
        moreLabel: 'Ablauf',
      },
      {
        term: 'Quellcode-Datei',
        def: 'Reine Textdatei ohne Formatierungen oder Metadaten, die den Programmcode enthält; bei C mit der Endung `.c`.',
      },
      {
        term: 'Compiler',
        def: 'Übersetzt Quellcode in Objektdateien mit Maschinencode, z. B. gcc oder clang (oft über den Befehl `cc`).',
        more: '- Quell-Zeichensatz, Zeilenenden → LF\n- Zeilenspleißung\n- Lexer: Präprozessor-Token, Kommentare → Leerzeichen\n- Präprozessor (#include, #define)\n- Zeichenliteral-Konvertierung, Stringliteral-Verkettung\n- Tokenisierung verfeinern\n- Parser → AST\n- semantische Analyse, Typannotation\n- Zwischensprache → Optimierung → Maschinencode (.o)',
        moreLabel: 'Phasen',
      },
      {
        term: 'Objektdatei',
        def: 'Vom Compiler erzeugte Datei (`.o`) mit Maschinencode einer einzelnen Quelldatei; wird vom Linker weiterverarbeitet.',
      },
      {
        term: 'Präprozessor-Anweisung',
        def: 'Mit `#` beginnende Anweisung, die zur Compile-Zeit ausgeführt wird (z. B. `#include`, `#define`).',
        ex: '#include <stdio.h>\n#define N 10',
      },
      {
        term: '#define',
        def: 'Präprozessor-Anweisung zur Festlegung von Textersetzungen bzw. Makros.',
        ex: "#define PI 3.14159\ndouble u = 2 * PI * r;",
      },
      {
        term: 'Compile-Zeit vs. Laufzeit',
        def: '- **Compile-Zeit:** während des Übersetzens (z. B. Präprozessor, sizeof)\n- **Laufzeit:** während das Programm auf dem Prozessor läuft',
      },
      {
        term: 'Linker',
        def: 'Fügt Objektdateien und Bibliotheken zu einer ausführbaren Binärdatei zusammen.',
        more: '- **Statisch:** alle Programmteile und Bibliotheken werden in die Binärdatei integriert → keine weiteren Dateien nötig, aber große Datei; Start direkt über den Kernel\n- **Dynamisch:** nur Verweise auf Bibliotheken → kleinere Datei; beim Start sucht ein dynamischer Loader die Bibliotheken und verknüpft sie',
        moreLabel: 'Methode',
      },
      {
        term: 'Statisches vs. dynamisches Linken',
        def: '- **Statisch:** Bibliotheken werden in die Binärdatei kopiert → groß, eigenständig\n- **Dynamisch:** nur Verweise, Bibliotheken werden beim Start geladen → klein',
      },
      {
        term: 'Bibliothek',
        def: 'Datei mit bereits übersetzten, wiederverwendbaren Funktionen (z. B. libc/glibc), die zum eigenen Programm gelinkt wird.',
      },
      {
        term: 'git',
        def: 'Versionsverwaltungsprogramm:\n- lädt die Praktikumsaufgaben aus dem gitlab-Repository (LRZ) herunter\n- speichert Arbeitsstände als Commits',
        ex: "git add .\ngit commit -m \"Aufgabe 1\"\ngit pull --rebase",
        more: 'Typischer Ablauf im Praktikum:\n- einmalig: `git clone https://gitlab.lrz.de/ctpr/2026-27.git .`\n- Aufgaben bearbeiten\n- `git add .` → Änderungen in die Staging-Area\n- `git commit -m "Aktueller Stand"` → im lokalen Repository speichern\n- `git pull --rebase` → neue Aufgaben vom Server holen',
        moreLabel: 'Ablauf',
      },
      {
        term: 'Repository',
        def: 'Ablage eines Projekts mitsamt seiner Versionsgeschichte.\n- **lokal:** im verborgenen Ordner `.git`\n- **remote:** auf dem gitlab-Server',
        more: '- **Lokales Repository:** versteckter Ordner `.git` im Arbeitsverzeichnis; dort speichert git die verschiedenen Versionen der Dateien\n- **Remote Repository:** auf einem Server wie gitlab oder github; im Praktikum stellt ein gitlab-Server die Aufgaben bereit\n- Arbeitsverzeichnis und lokales Repository können auch an unterschiedlichen Orten liegen',
        moreLabel: 'Lokal vs. Remote',
      },
      {
        term: 'Shell',
        def: 'Befehlsinterpreter und Befehlsschnittstelle zum Kernel: wertet die eingegebene Kommandozeile aus und startet Programme. Läuft in einem Terminal.',
      },
      {
        term: 'Home-Verzeichnis (~)',
        def: 'Persönliches Verzeichnis des aktuellen Benutzers.\n- `~` ist die Abkürzung dafür\n- `cd ~` wechselt dorthin',
        ex: "cd ~",
      },
      {
        term: 'cd',
        def: 'change directory: wechselt das aktuelle Verzeichnis.',
        ex: "cd Code\ncd ..",
        more: '- `cd ~` → ins Home-Verzeichnis\n- `cd Code` → in den Unterordner Code\n- `cd ..` → ins übergeordnete Verzeichnis\n- `cd ../04.05b_return` → eine Ebene hoch und in einen anderen Ordner',
        moreLabel: 'Beispiele',
      },
      {
        term: 'mkdir',
        def: 'make directory: legt ein neues Verzeichnis an, z. B. `mkdir Code`.',
        ex: "mkdir Code\ncd Code",
      },
      {
        term: 'ls',
        def: 'list: zeigt den Inhalt des aktuellen Verzeichnisses an.',
        ex: "ls -l",
      },
      {
        term: 'pwd',
        def: 'print working directory: gibt den Pfad des aktuellen Verzeichnisses aus, z. B. `/home/ab12cde/Code`.',
        ex: "$ pwd\n/home/ab12cde/Code",
      },
      {
        term: 'Kürzel für das aktuelle Verzeichnis',
        def: '`.`',
        ex: './p       # p hier im aktuellen Verzeichnis ausführen',
      },
      {
        term: 'Kürzel für das übergeordnete Verzeichnis',
        def: '`..`',
        ex: 'cd ..     # eine Ebene hoch',
      },
      {
        term: 'git clone',
        def: 'Lädt ein Remote-Repository erstmalig herunter.\n- `.` am Ende: in das aktuelle Verzeichnis klonen',
        ex: "git clone https://gitlab.lrz.de/ctpr/2026-27.git .",
      },
      {
        term: 'Staging-Area',
        def: 'Zwischenbereich für Änderungen, die mit dem nächsten Commit gespeichert werden.\n- `git add .` fügt alle geänderten Dateien hinzu',
        ex: "git add p.c   # eine Datei\ngit add .     # alle Änderungen",
      },
      {
        term: 'git commit',
        def: 'Speichert alle Dateien der Staging-Area als neuen Stand im lokalen Repository.\n- `-m "…"` gibt eine kurze Beschreibung mit',
        ex: "git commit -m \"Aufgabe 1 fertig\"",
      },
      {
        term: 'git pull --rebase',
        def: 'Holt neue Commits vom Server ins lokale Repository.\n- `--rebase` setzt die eigenen lokalen Commits hinter die neu heruntergeladenen',
        more: 'Wichtig: Vorher immer den eigenen Stand committen (`git add .` und `git commit -m "…"`), erst dann `git pull --rebase`.',
        moreLabel: 'Methode',
      },
      {
        term: 'clang',
        def: 'C-Compiler. `clang -o p p.c` übersetzt die Quelldatei p.c in die ausführbare Datei p.',
        ex: "clang -o p p.c",
        more: '- `clang -o p p.c` → übersetzen, Ausgabedatei p\n- `./p` → Programm ausführen\n- `clang -E p.c > ausgabe.txt` → nur den Präprozessor ausführen und das Ergebnis in eine Datei umleiten\n- `code p.c` → Datei in Visual Studio Code öffnen',
        moreLabel: 'Befehle',
      },
      {
        term: './p',
        def: 'Führt das Programm p aus dem aktuellen Verzeichnis aus (`./` = „hier im aktuellen Verzeichnis“).',
        ex: "clang -o p p.c && ./p",
      },

      { chapter: '4 Programm-Strukturierung mit Funktionen', group: 'Skript' },
      {
        term: 'Funktion',
        def: 'Fasst die Anweisungen zur Lösung einer abgrenzbaren Teilaufgabe in einem zusammenhängenden Speicherbereich zusammen; bildet Eingangswerte auf Ausgangswerte ab.',
        ex: "int quadrat(int x) {\n    return x * x;\n}",
        more: 'Vorteile:\n- großes Problem → mehrere kleine Teilprobleme, jeweils in eigener Funktion gelöst\n- Code nur **einmal** schreiben, durch Funktionsaufrufe beliebig oft ausführen\n\nBeispiel LCD-Display: `main` → `lcd_reset` (ruft 3× `wait_ms`), `print_float32` → `print_string` → `print_single_character` → `lcd` (grundlegende Kommunikation mit dem Display).',
        moreLabel: 'Methode',
      },
      {
        term: 'Bezeichner (Identifier)',
        def: 'Name, über den eine Speicheradresse referenziert wird (z. B. `f1`, `main`, `cos`, Variablennamen). Bei Funktionen: Adresse des ersten Befehls.',
        ex: "int summe = 0;   // summe\nint main(void)   // main",
      },
      {
        term: 'Funktionsaufruf',
        def: 'Funktionsname mit den Argumenten in runden Klammern, z. B. `y = cos(x);`\n- ist ein Ausdruck und liefert den Rückgabewert',
        ex: "double y = cos(x);",
        more: 'Ablauf:\n- alle Argumente werden der Reihe nach ausgewertet\n- Sprung an die Stelle der Funktionsdefinition\n- Werte der Argumente werden der Reihe nach in die Parameter **kopiert** (nur die Reihenfolge zählt, nicht der Name)\n- `return` springt zurück; der Aufruf-Ausdruck hat dann den Rückgabewert\n- Typ des Rückgabewerts muss zur Verwendung passen, sonst Typumwandlung',
        moreLabel: 'Ablauf',
      },
      {
        term: 'Parameter vs. Argument',
        def: '- **Parameter:** Eingangsvariablen in der Funktionsdefinition\n- **Argumente:** beim Aufruf übergebene Werte, die in die Parameter kopiert werden',
        ex: "int quadrat(int x);  // x: Parameter\nquadrat(5);          // 5: Argument",
      },
      {
        term: 'Übergabe als Kopie',
        def: 'Die Funktion arbeitet nur mit Kopien der Argumente und kann deshalb die Variablen des Aufrufers nicht ändern.',
        ex: "void inc(int a) { a++; }\n\nint n = 1;\ninc(n);   // n bleibt 1",
      },
      {
        term: 'return',
        def: 'Schlüsselwort: springt aus der Funktion zurück zur Aufrufstelle, optional mit einem Wert, der zum Rückgabewert wird.',
        ex: "return x * x;",
      },
      {
        term: 'Rückgabewert',
        def: 'Wert, den eine Funktion mit `return` an den Aufrufer zurückgibt. Der Ausdruck des Funktionsaufrufs nimmt diesen Wert an.',
        ex: "int r = quadrat(3);  // r = 9",
      },
      {
        term: 'Funktionsdefinition',
        def: 'Funktionskopf + Funktionsrumpf: legt fest, was die Funktion macht.\n- der Rumpf wird in Maschinencode übersetzt → es wird Speicher angelegt',
        ex: "int quadrat(int x) {\n    return x * x;\n}",
      },
      {
        term: 'Funktionsdeklaration',
        def: 'Funktionskopf mit Semikolon, ohne Rumpf.\n- macht die Funktion dem Compiler bekannt\n- reserviert keinen Speicher',
        ex: "int quadrat(int);",
        more: '- Der Compiler braucht die Deklaration, um den Maschinencode für den Aufruf (nach ABI) zu erzeugen.\n- Für die Parameterliste reichen hier die Datentypen, z. B. `double cos(double);`\n- Jede Definition ist gleichzeitig auch eine Deklaration.',
        moreLabel: 'Methode',
      },
      {
        term: 'Funktionskopf',
        def: 'Erste Zeile einer Funktion: Datentyp des Rückgabewerts, Funktionsname und Parameterliste in runden Klammern, z. B. `double cos(double x)`.',
        ex: "int quadrat(int x)",
      },
      {
        term: 'Funktionsrumpf',
        def: 'Anweisungen in geschweiften Klammern. Einziger Ort, an dem in C ausführbarer Code steht.',
        ex: "{\n    return x * x;\n}",
      },
      {
        term: 'Parameterliste',
        def: 'Liste der Parameter in runden Klammern (kann leer sein).\n- **Deklaration:** Typen reichen\n- **Definition:** Typ und Bezeichner je Parameter',
        ex: "int add(int a, int b)",
      },
      {
        term: 'void',
        def: 'Schlüsselwort für „leer“:\n- keine Parameter: `int main(void)`\n- kein Rückgabewert: `void f(…)`',
        ex: "void hallo(void) {\n    printf(\"Hallo\\n\");\n}",
      },
      {
        term: 'Variablendeklaration vs. -definition',
        def: '- **Deklaration:** gibt den Typ an\n- **Definition:** reserviert Speicher\n\n`int i, n = 10;` ist beides.',
        ex: "extern int n;  // Deklaration\nint n = 10;    // Definition",
      },
      {
        term: 'Initialisierung',
        def: 'Zuweisung eines Startwerts direkt bei der Definition (`int n = 10;`). Ohne Initialisierung ist der Wert unbestimmt.',
        ex: "int n = 10;  // initialisiert\nint m;       // Wert unbestimmt",
      },
      {
        term: 'Lokale Variable',
        def: 'Innerhalb einer Funktion definierte Variable:\n- nur dort über ihren Bezeichner ansprechbar\n- Wert geht beim Verlassen der Funktion verloren',
        ex: "void f(void) {\n    int i = 0;  // nur in f\n}",
      },
      {
        term: 'int',
        def: 'Typspezifizierer für vorzeichenbehaftete Ganzzahlen.\n- meist 32 Bit (4 Byte)\n- auf dem 8-Bit-Mikrocontroller nur 2 Byte',
        ex: "int n = -42;",
      },
      {
        term: 'main',
        def: 'Haupt-Funktion und Einsprungspunkt jedes C-Programms.\n- genau eine pro Programm\n- Rückgabetyp ist immer `int`',
        ex: "int main(void) {\n    return 0;\n}",
        more: '- `int main(void)` → ohne Parameter (empfohlen)\n- `int main()` → bis C17 „Parameter nicht spezifiziert“, seit C23 gleichbedeutend mit void\n- `int main(int argc, char *argv[])` → mit Kommandozeilen-Argumenten\n\n„Beginnen“ bezieht sich auf die Ausführung – im Quelltext steht main oft am Ende.',
        moreLabel: 'Varianten',
      },
      {
        term: 'argc',
        def: 'Parameter von main: Anzahl der Kommandozeilen-Argumente, der Programmname zählt mit.',
        ex: 'int main(int argc, char *argv[])\n// ./p eins zwei drei  →  argc = 4',
      },
      {
        term: 'argv',
        def: 'Parameter von main: nullterminiertes Array aus Zeigern auf die Argument-Zeichenketten.\n- `argv[0]`: Programmname\n- `argv[argc]`: `NULL`\n- die Vorbelegung des Speichers erledigt der Kernel',
        ex: 'int main(int argc, char *argv[]) {\n    printf("%s\\n", argv[1]);\n}\n// ./p eins zwei drei\n// argv = ["./p", "eins", "zwei", "drei", NULL]',
      },
      {
        term: 'Loader',
        def: 'Teil des Betriebssystems, der ein Programm in den Speicher lädt und dorthin verzweigt.\n- bei statisch gelinkten Dateien übernimmt das der Kernel',
        more: 'Bei dynamisch gelinkten Binärdateien:\n- Kernel liest die Binärdatei und ermittelt den dynamischen Loader (Linux: ld-linux.so, macOS: dyld)\n- Kernel lädt Loader + Binärdatei und übergibt die Kontrolle (ab jetzt User Space)\n- Loader liest Header, erstellt Liste der benötigten Bibliotheken\n- sucht und lädt die Bibliotheken\n- Relocation: Bibliotheksaufrufe durch gültige Adressen ersetzen\n- Initialisierungsfunktionen der Bibliotheken und des Programms aufrufen\n- Sprung in main',
        moreLabel: 'Ablauf',
      },
      {
        term: 'Rückgabetyp',
        def: 'Legt fest, wie viele Bytes eine Funktion zurückgibt und wie sie zu interpretieren sind (Ganzzahl, Gleitkommazahl, …). Muss immer angegeben werden.',
        ex: "double mittel(int a, int b)",
      },
      {
        term: 'Rückgabewert von main',
        def: 'Meldet Erfolg oder Misserfolg (Konstanten aus stdlib.h):\n- $= 0$ → Erfolg (`EXIT_SUCCESS`)\n- $\\neq 0$ → Fehler (`EXIT_FAILURE`)',
        calc: 'Erfolg eines Programms prüfen:\n- Programm in der Shell ausführen\n- direkt danach `echo $?`\n- 0 → Erfolg, sonst Fehlercode',
        ex: "return EXIT_FAILURE;",
        more: '- Idee: Ein Programm kann nur auf eine Art erfolgreich sein, aber auf viele Arten scheitern → alle Zahlen ≠ 0 bleiben für Fehlerarten frei.\n- `return` in main ist seit C99 optional; fehlt es, gibt main automatisch 0 zurück.\n- In der Shell auslesen mit `echo $?`.',
        moreLabel: 'Details',
      },
      {
        term: 'echo $?',
        def: 'Gibt in der Shell den Rückgabewert des zuletzt ausgeführten Programms aus. `$` liest den Shell-Parameter `?` aus.',
        ex: "$ ./p\n$ echo $?\n0",
      },
      {
        term: 'Shell: zweites Programm nur starten, wenn das erste erfolgreich war',
        def: '`p1 && p2`\n- erfolgreich = Rückgabewert 0\n- Gesamt-Rückgabewert = der des zuletzt ausgeführten Programms',
        ex: 'clang -o p p.c && ./p',
      },
      {
        term: 'Shell: zweites Programm nur starten, wenn das erste fehlschlug',
        def: '`p1 || p2`\n- Fehlschlag = Rückgabewert ≠ 0\n- Gesamt-Rückgabewert = der des zuletzt ausgeführten Programms',
        ex: './p || echo "Fehler"',
      },
      {
        term: 'printf',
        def: 'Funktion zur formatierten Textausgabe, deklariert in der Header-Datei stdio.h.',
        ex: "printf(\"a = %d\\n\", a);",
        more: 'Deklaration (vereinfacht): `int printf(const char * restrict, ...);`\n\n- erster Parameter: Formatstring\n- `...`: beliebig viele weitere Argumente, deren Werte an den Platzhaltern eingesetzt werden\n- Beispiel: `printf("a: %d\\n", a);`',
        moreLabel: 'Methode',
      },
      {
        term: 'stdio.h',
        def: 'Header-Datei der Standardbibliothek für Ein- und Ausgabe (standard input/output).\n- enthält u. a. die Deklaration von printf',
        ex: "#include <stdio.h>",
      },
      {
        term: 'Header-Datei',
        def: 'Datei (.h) mit Deklarationen, z. B. von Funktionen. Wird mit #include eingebunden, damit der Compiler die Funktionen kennt.',
        ex: "// mathe.h\nint quadrat(int);",
      },
      {
        term: '#include',
        def: 'Präprozessor-Anweisung, die eine Datei in den Quelltext einfügt, z. B. `#include <stdio.h>`.',
        ex: "#include <stdio.h>   // Standard\n#include \"mathe.h\"   // eigene",
      },
      {
        term: 'Präprozessor',
        def: 'Teil des Compilers, der vor dem eigentlichen Übersetzen die Präprozessor-Anweisungen (#include, #define) zur Compile-Zeit ausführt. `clang -E` führt nur ihn aus.',
        ex: "clang -E p.c",
      },
      {
        term: 'Formatstring',
        def: 'Die an printf übergebene Zeichenkette. Enthält Text und Platzhalter (%…), an deren Stelle die Werte der weiteren Argumente ausgegeben werden.',
        ex: "printf(\"x = %d, y = %f\\n\", x, y);",
        more: 'Aufbau eines Platzhalters:\n`%[Flags][Breite][.Genauigkeit][Längenangabe]Umwandlungsspezifizierer`\n\nBeispiel: `%-08.3hhx` – nur der Umwandlungsspezifizierer ist Pflicht.',
        moreLabel: 'Aufbau',
      },
      {
        term: 'Platzhalter',
        def: 'Mit `%` beginnende Stelle im Formatstring, an der ein Wert eingesetzt wird.\n- nötig, damit der Compiler Zeichen (`\'a\'`) und Variable (`a`) unterscheiden kann',
        ex: "printf(\"%d\", 42);  // 42",
      },
      {
        term: 'Umwandlungsspezifizierer',
        def: 'Letzter Teil eines Platzhalters: legt den Typ des Arguments und die Darstellungsart fest (dezimal, hexadezimal, Nachkommastellen, …).',
        ex: "printf(\"%d %x %c\", 65, 65, 65);\n// 65 41 A",
        more: '- `d`/`i` int, dezimal mit Vorzeichen\n- `u` unsigned int, dezimal\n- `o` oktal · `x`/`X` hexadezimal · `b`/`B` binär (C23)\n- `f`/`F` double, Festkomma · `e`/`E` Exponentialdarstellung · `g`/`G` kürzere von f/e · `a`/`A` hex. Gleitkomma\n- `c` einzelnes Zeichen · `s` Zeichenkette (char *)\n- `p` Adresse/Zeiger · `n` keine Ausgabe, speichert Position · `%%` Prozentzeichen',
        moreLabel: 'Tabelle',
      },
      {
        term: 'Datentyp',
        def: 'Legt Wortgröße (wie viele Bytes) und Codierung (Ganzzahl/Festkomma oder Gleitkomma) eines Datenworts fest.',
        ex: "char c = 'A';\ndouble d = 1.5;",
        more: '- Ganzzahlen mit Vorzeichen: `char`, `short`, `int`, `long`, `long long`\n- Vorzeichen explizit: `signed` / `unsigned`\n- einzelne Zeichen: `char`\n- Gleitkomma: `float`, `double`, `long double`',
        moreLabel: 'Typen',
      },
      {
        term: 'Literal',
        def: 'Konstanter Wert, der direkt im Code steht, z. B. `0xffffffff`, `123` oder `\'A\'`.',
        ex: "int n = 123;\nchar c = 'A';",
      },
      {
        term: 'ASCII',
        def: 'Zeichentabelle, die Zeichen Zahlen zuordnet, z. B. \'A\' = 65 = 0x41, \'d\' = 100.',
        calc: '- Zeichen in der ASCII-Tabelle suchen\n- Zeile (oberes Nibble) und Spalte (unteres Nibble) ergeben den Hexwert\n- in C einfach `printf("%d", \'A\');`',
        ex: "printf(\"%d\", 'A');  // 65",
      },
      {
        term: 'Default Argument Promotion',
        def: 'Argumente mit kleiner Wortbreite (z. B. char, short) werden bei printf auf int erweitert (integer promotion), Gleitkommazahlen auf double.',
        calc: 'Ausgabe von printf vorhersagen:\n- ist der Typ kleiner als int → auf int erweitern\n- signed: mit dem MSB auffüllen, unsigned: mit 0 auffüllen\n- erweiterten Wert mit dem Platzhalter (z. B. `%x`) ausgeben',
        ex: "char b = 0xff;\nprintf(\"%x\", b);  // ffffffff",
        more: 'Beispiel `char b = 0xff;` (char ist vorzeichenbehaftet, MSB gesetzt → −1):\n- Erweiterung mit 24 Einsen → `11111111 … 11111111`\n- `%x` gibt `ffffffff` aus, `%u` gibt 4294967295 aus\n\nMit `unsigned char b = 0xff;` (= 255) wird mit 24 Nullen erweitert → `%x` gibt `ff` aus.\n\nAbhilfe: Längenangabe, z. B. `%hhx` → nur die untersten 8 Bit.',
        moreLabel: 'Beispiel',
      },
      {
        term: 'signed vs. unsigned',
        def: '- **signed:** vorzeichenbehaftet, MSB = Vorzeichen (`0xff` als char = −1)\n- **unsigned:** ohne Vorzeichen (`0xff` als unsigned char = 255)',
        calc: 'Wert eines Bytes bestimmen:\n- **unsigned:** Binärwert direkt umrechnen\n- **signed:** MSB = 0 → wie unsigned; MSB = 1 → Wert minus 256 (Zweierkomplement)\n\n`0xff`: unsigned 255, signed −1',
        ex: "signed char a = 0xff;    // -1\nunsigned char b = 0xff;  // 255",
      },
      {
        term: 'Längenangabe',
        def: 'Teil des Platzhalters vor dem Spezifizierer: sagt printf, wie viele Bytes für die Ausgabe verwendet werden sollen.',
        ex: "printf(\"%hhx\", b);  // ff",
        more: '- `hh` char · `h` short\n- `l` long · `ll` long long\n- `L` long double (bei a, e, f, g)\n- `z` size_t · `t` ptrdiff_t\n- `j` intmax_t / uintmax_t\n\nBeispiel: `%hhx` gibt von einem char nur die 8 Bit aus.',
        moreLabel: 'Tabelle',
      },
      {
        term: 'sizeof',
        def: 'Operator (keine Funktion!), der die Größe eines Ausdrucks oder Typs in Byte liefert.\n- wird vom Compiler ausgewertet\n- Ausgabe mit `%zu`',
        calc: '- `sizeof(Typ)` oder `sizeof Ausdruck` schreiben\n- mit `%zu` ausgeben\n- Wert hängt von der Plattform ab (z. B. int meist 4)',
        ex: "printf(\"%zu\", sizeof(int));  // 4",
      },
      {
        term: 'size_t',
        def: 'Vorzeichenloser Ganzzahltyp für die Größe eines Objekts in Byte (z. B. Ergebnis von sizeof).\n- Längenangabe `z`',
        ex: "size_t n = sizeof(double);",
      },
      {
        term: 'Breite (printf)',
        def: 'Mindestanzahl an Stellen der Ausgabe. Ist sie größer als nötig, wird rechtsbündig mit Leerzeichen aufgefüllt, z. B. `[%5d]` → `[   12]`.',
        calc: '- Länge der Ausgabe ohne Breite bestimmen\n- ist sie kleiner als die Breite → links mit Leerzeichen auffüllen\n- sonst unverändert ausgeben',
      },
      {
        term: 'Genauigkeit (printf)',
        def: 'Zahl nach einem Punkt im Platzhalter. Bedeutung hängt vom Typ ab.',
        calc: '- **Gleitkomma:** auf so viele Nachkommastellen runden\n- **Ganzzahl:** vorne mit Nullen auf so viele Ziffern auffüllen\n- **Zeichenkette:** nach so vielen Zeichen abschneiden',
        ex: "printf(\"%.2f\", 1.4142);  // 1.41",
        more: '- Gleitkommazahl: Anzahl Nachkommastellen, `%.2f` → `1.41`\n- Ganzzahl: Mindestanzahl Ziffern, mit 0 aufgefüllt, `%.6d` → `000123`\n- Zeichenkette: maximale Zeichenzahl, `%.2s` → `Ha`',
        moreLabel: 'Methode',
      },
      {
        term: 'Flags (printf)',
        def: 'Zeichen direkt nach dem `%`:\n- `-` linksbündig\n- `+` Vorzeichen immer ausgeben\n- Leerzeichen statt `+`\n- `0` mit Nullen auffüllen\n- `#` `0x` bei hex bzw. `0` bei oktal',
        ex: "printf(\"[%-5d]\", 12);  // [12   ]",
        more: '- `[%-5d]` → `[12   ]`\n- `[%05d]` → `[00012]`\n- `[%+d]` → `[+12]`\n- `[%#x]`, 128 → `[0x80]`\n\nAchtung: `%+08d` zählt das Vorzeichen zur Breite (`+0000012`), `%+.8d` nicht (`+00000012`).',
        moreLabel: 'Beispiele',
      },
      {
        term: 'Zeichenkette (String)',
        def: 'Folge von Zeichen in doppelten Anführungszeichen, z. B. `"Hallo"`.\n- im Speicher nullterminiert',
        ex: "char s[] = \"Hallo\";",
      },
      {
        term: 'Escape-Sequenz',
        def: 'Mit Backslash eingeleitete Zeichenfolge für Sonder- oder Steuerzeichen, z. B. `\\n` (Zeilenumbruch) oder `\\"` (Anführungszeichen).',
        ex: "printf(\"A\\tB\\n\");",
        more: '- `\\\'` `\\"` `\\?` `\\\\` → das jeweilige Zeichen\n- `\\n` newline · `\\t` tab · `\\r` carriage return · `\\a` alert · `\\b` backspace · `\\f` form feed · `\\v` vertical tab\n- `\\0` bis `\\377` → Zeichen mit Oktalwert\n- `\\x` + Hexziffern → Zeichen mit Hexwert (greedy: liest so viele Hexziffern wie möglich; `"\\x61" "bc"` = `"abc"`)\n- `\\u` + 4 bzw. `\\U` + 8 Hexziffern → Universal Character',
        moreLabel: 'Tabelle',
      },
      {
        term: 'Kommentar',
        def: 'Zusatzinformation im Quelltext, die der Compiler ignoriert. Macht Code verständlicher (Erklärungen, Annahmen, Datenformate).',
        ex: "int n = 0;  // Zähler",
      },
      {
        term: 'Blockkommentar',
        def: 'Beginnt mit `/*`, endet mit `*/`.\n- kann mehrere Zeilen umfassen\n- darf nicht verschachtelt werden',
        ex: "/* mehrere\n   Zeilen */",
      },
      {
        term: 'Zeilenkommentar',
        def: 'Beginnt mit `//`; alles bis zum Zeilenende wird ignoriert.\n- kein Verschachtelungsproblem → meist vorzuziehen',
        ex: "x++;  // bis Zeilenende",
      },
      { chapter: '5 Datentypen und Variable', group: 'Skript' },
      {
        term: 'Objekt und Objektbezeichner',
        def: '- **Objekt:** zusammenhängender Speicherbereich, dessen Inhalt einen Wert eines bestimmten Typs darstellt\n- **Objektbezeichner:** Name, über den man das Objekt anspricht, umgangssprachlich **Variable**\n- Register sind auf C-Ebene nicht sichtbar: Laden und Speichern erledigt der Compiler',
      },
      {
        term: 'Was der Datentyp festlegt',
        def: '- **Größe:** wie viele Bytes aus dem Speicher gelesen werden\n- **Codierung:** wie aus den Bits der Wert entsteht\n- daraus folgt der Maschinenbefehl: z. B. `ADD` für Ganzzahlen, `FADD` für Gleitkomma (Exponenten angleichen, Mantisse schieben)',
        ex: 'a = b + c;   // int    → ADD\n             // double → FADD',
      },
      {
        term: 'Definition = Deklaration + Speicher',
        def: '- **Deklaration:** Name mit Typ ankündigen\n- **Definition:** zusätzlich Speicher reservieren (lokal: auf dem Stack)\n- jede Definition ist eine Deklaration, nicht umgekehrt\n- `extern`: Deklaration ohne Definition',
      },
      {
        term: 'Wann geht nur Initialisierung?',
        def: '- **Konstanten** (`const`): Zuweisung danach ist ein Fehler\n- **Arrays und Strukturen:** Initialisierungsliste nur bei der Definition\n- Teil-Initialisierung: Rest wird 0\n- designierte Initialisierung: `[1] = 1` bzw. `.x = 1`',
        ex: 'const int a = 123;   // ok\nconst int b;\nb = 123;             // Fehler\nint c[3] = {1};      // {1, 0, 0}',
      },
      {
        term: 'Little Endian',
        def: 'Das **niederwertigste** Byte steht an der niedrigsten Adresse, also an der Adresse, über die die Zahl angesprochen wird.\n- x86-64 und meist ARM\n- Gegenteil: **Big Endian** (höchstwertiges Byte zuerst)',
        ex: 'int a = 0x12345678;\n// Adresse  +0  +1  +2  +3\n// Inhalt    78  56  34  12',
      },
      {
        term: 'Zeichenkette im Speicher',
        def: '- Array aus `char`, Zeichen direkt hintereinander\n- am Ende die **terminierende Null** `\'\\0\'`\n- `char a[] = "Hallo";` reserviert 6 Byte (Compiler zählt selbst)\n- der Name `a` steht für die **Adresse des ersten Zeichens**',
        ex: '// \'H\' \'a\' \'l\' \'l\' \'o\' \'\\0\'\n//  48  61  6c  6c  6f  00',
      },
      {
        term: 'Basisadresse + Offset',
        def: '- Zugriff auf Array-Elemente: Adresse des ersten Elements + Offset 0, 1, 2 …\n- `a[3]` liest das Zeichen an Adresse `a + 3`\n- eine Adresse, die „auf etwas zeigt“, heißt **Zeiger**',
        ex: 'char a[] = "Hallo";\na[3]   // \'l\' an Adresse a + 3',
      },
      {
        term: 'Warum die terminierende Null?',
        def: '- Funktionen wie `printf` bekommen nur den **Zeiger** auf das erste Zeichen\n- sie lesen weiter, bis sie auf `0` treffen → so kennen sie das Ende\n- 0 ist kein druckbares Zeichen und in Hardware leicht zu erkennen (NOR-Gatter)',
      },
      {
        term: 'Mindestgrößen und ABI',
        def: '- Der Standard nennt nur Mindestgrößen (`<limits.h>`): char 8, short 16, int 16, long 32, long long 64 Bit\n- die echten Größen stehen im **ABI** der Plattform\n- `sizeof(char) ≤ sizeof(short) ≤ sizeof(int) ≤ sizeof(long) ≤ sizeof(long long)`\n- Beispiel: `long` unter Linux 64, unter Windows 32 Bit',
      },
      {
        term: 'Gleitkommazahl: was wird gespeichert?',
        def: '- Binärzahl wird auf die Form $1{,}f$ gebracht (Komma verschieben)\n- gespeichert: **Vorzeichen**, Bruchteil **f** und **Exponent** (+ Offset)\n- Mindestgenauigkeit laut Standard: `float` 6, `double`/`long double` 10 Dezimalstellen, Exponent ±37\n- `sizeof(float) ≤ sizeof(double) ≤ sizeof(long double)`',
      },
      {
        term: 'bool: Entwicklung in C',
        def: '- C89/C90: nur Ganzzahlen (0 = falsch, sonst wahr)\n- C99: Typ `_Bool`, dazu `<stdbool.h>` mit `bool`, `true`, `false`\n- **C23:** `bool`, `true`, `false` sind Schlüsselwörter\n- ältere Voreinstellung im Compiler → mit `-std=c23` übersetzen',
      },
      {
        term: '_BitInt(N): wozu?',
        def: 'Ganzzahl mit genau N Bit (C23), N muss zur Compile-Zeit feststehen.\n- Register mit ungewöhnlicher Breite (z. B. 10-Bit-A/D-Wandler)\n- bitweise definierte Datenstrukturen\n- Kryptographie mit festen Wortbreiten',
      },
      {
        term: '_BitInt(N): was macht der Compiler?',
        def: '- rechnet mit dem nächstgrößeren Standardtyp (8/16/32/64 Bit)\n- fügt Befehle hinzu (z. B. Maskierung mit UND), damit das Ergebnis im N-Bit-Bereich bleibt\n- das konnte man vorher von Hand: `_BitInt` verlagert die Arbeit nur in den Compiler\n- `sizeof` liefert ganze Bytes; bei N > 64 eine Struktur',
        ex: '_BitInt(4) b = 6;\nb = b + 4;   // 1010 → -6\n// von Hand: (6 + 4) & 0xf',
      },
      {
        term: '_Complex im Speicher',
        def: '- Realteil, direkt dahinter Imaginärteil → doppelte Größe des Grundtyps\n- `<complex.h>`: `I`, `cabs` (Betrag), `carg` (Phase), `csin` …\n- seit C11 nur „conditional feature“, also optional',
      },
      {
        term: '_Imaginary',
        def: 'Typ für rein imaginäre Zahlen: nur reserviert, von den meisten Compilern nicht umgesetzt.',
      },
      {
        term: 'Dezimale Gleitkommazahlen: warum?',
        def: '- 1.1 ist binär ein unendlicher Bruch → mit 64 Bit nur genähert\n- `_Decimal32/64/128` (C23) codieren die Dezimalstellen bitweise → exakt\n- ohne eigene Rechenwerke rechnet der Compiler in Software\n- bisher z. B. gcc auf x64-Linux, nicht clang',
        ex: '1.1 * 1.1 == 1.21          // double: falsch\n1.1DD * 1.1DD == 1.21DD    // _Decimal64: wahr',
      },
      {
        term: 'Bezeichner und Unicode (C23)',
        def: '- seit C23 sind Unicode-Zeichen in Namen erlaubt: `int äöüß;`\n- erstes Zeichen aus der Klasse **XID_Start**, Folgezeichen aus **XID_Continue** (Unicode-Anhang 31)\n- zusammengesetzte Zeichen gelten als gleich: à als `C3 A0` oder als a + Akzent `61 CC 80` ist derselbe Name',
      },
      {
        term: 'Bezeichner: wie viele Zeichen zählen?',
        def: '- Länge ist nicht begrenzt\n- unterschieden werden mindestens die ersten **63** Zeichen bei internen Bezeichnern (innerhalb einer Datei)\n- und die ersten **31** bei externen (global, über Dateien hinweg)',
      },
      {
        term: 'Literal',
        def: 'Ein Wert, der als Zeichenfolge direkt im Quelltext steht (lat. *littera* = Buchstabe).\n- Syntaxregeln (Punkt, Präfix, Suffix) legen Typ und Basis fest\n- im Quelltext ASCII-Zeichen, im fertigen Programm Binärzahl',
        ex: 'int a = 123;\n// Quelltext: 31 32 33\n// Programm:  mov w8, #0x7b',
      },
      {
        term: 'Präfix (bei Literalen)',
        def: 'Vorne angeheftete Zeichen (lat. *prae* = vor), die die **Basis** festlegen, z. B. `0x` für hexadezimal.',
      },
      {
        term: 'Suffix (bei Literalen)',
        def: 'Hinten angehängte Zeichen, die die **Typklasse** festlegen, z. B. `u` für unsigned oder `f` für float.',
      },
      {
        term: 'Warum ein Suffix?',
        def: '- **Überlauf:** Der Literal-Typ bestimmt, in welcher Breite gerechnet wird\n- **Portabilität:** Wortbreiten sind ABI-abhängig → `<stdint.h>` mit `int32_t`, `uint64_t` (`_t` = type) und Makros `INT32_C`, `UINT64_C` (`_C` = constant)',
        ex: '0x12345678  * 0x12345678  / 0x12345678   // 0x1\n0x12345678L * 0x12345678L / 0x12345678L  // ok (Linux)',
      },
      {
        term: 'Codepoint',
        def: 'Eindeutige Nummer eines Unicode-Zeichens, 0 bis `0x10FFFF`, z. B. `U+00E4` = ä.',
      },
      {
        term: 'Codeunit',
        def: 'Kleinste Speichereinheit einer Codierung: 8 Bit (UTF-8), 16 Bit (UTF-16), 32 Bit (UTF-32).',
      },
      {
        term: 'UTF-8',
        def: '- variable Länge: 1 bis 4 Byte\n- ASCII (`0x00`–`0x7F`): 1 Byte, MSB = 0\n- erstes Byte: Anzahl führender Einsen = Anzahl Bytes (`110…`, `1110…`, `11110…`)\n- Folgebytes beginnen mit `10`',
        ex: 'a  U+0061  → 61\nä  U+00E4  → C3 A4\nα  U+03B1  → CE B1\n😀 U+1F600 → F0 9F 98 80',
      },
      {
        term: 'UTF-16 und Surrogate-Paare',
        def: '- `U+0000`–`U+D7FF` und `U+E000`–`U+FFFD`: direkt ein 16-Bit-Wort\n- `U+D800`–`U+DFFF` sind reserviert für Surrogate\n- ab `U+10000`: zwei Wörter $W_1$, $W_2$',
        more: '1. $U\' = U - \\mathtt{0x10000}$ (20 Bit)\n2. $W_1 = \\mathtt{0xD800} + (U\' \\gg 10)$\n3. $W_2 = \\mathtt{0xDC00} + (U\' \\,\\&\\, \\mathtt{0x3FF})$\n\nBeispiel 😀 `U+1F600`: $U\' = \\mathtt{0xF600}$, $W_1 = \\mathtt{0xD83D}$, $W_2 = \\mathtt{0xDE00}$ → Little Endian `3D D8 00 DE`',
        moreLabel: 'Berechnung',
      },
      {
        term: 'Byte-Reihenfolge bei Text',
        def: '- Mehrbyte-Codeunits werden in der Endianness der CPU gespeichert (x86-64: Little Endian)\n- ä in UTF-16LE: `E4 00`, in UTF-16BE: `00 E4`\n- Surrogate-Paar: $W_1$ bleibt vor $W_2$, nur die Bytes **innerhalb** jedes Wortes tauschen',
      },
      {
        term: 'Byte Order Mark (BOM): wozu?',
        def: 'Kennung am Dateianfang, an der man Codierung und Byte-Reihenfolge eines Textes erkennt.',
      },
      {
        term: 'BOM für UTF-16 Little Endian',
        def: '`FF FE`',
      },
      {
        term: 'BOM für UTF-16 Big Endian',
        def: '`FE FF`',
      },
      {
        term: 'BOM für UTF-32 Little Endian',
        def: '`FF FE 00 00`',
      },
      {
        term: 'BOM für UTF-32 Big Endian',
        def: '`00 00 FE FF`',
      },
      {
        term: 'Zeichenliteral ohne Präfix',
        def: '- Typ `int` („integer character constant“), 4 Byte\n- `\'abcd\'` ist erlaubt: 4 Zeichen in einem `int`, aber **kein** String\n- `\'ä\'`, `\'α\'`: Fehler „character too large“ (braucht mehr als 1 Byte)',
      },
      {
        term: 'Präfix für ein UTF-8-Zeichen- oder String-Literal',
        def: '`u8`, z. B. `u8\'a\'`\n- Typ `char8_t` (C23), 1 Byte → als Zeichen nur ASCII',
        ex: 'u8\'a\'\nu8"Hallo"',
      },
      {
        term: 'Präfix für ein UTF-16-Zeichen- oder String-Literal',
        def: '`u`, z. B. `u\'ä\'`\n- Typ `char16_t`, 2 Byte (Header `<uchar.h>`)\n- kein Smiley als Zeichen: bräuchte 2 Wörter',
        ex: 'u\'ä\'\nu"ä"   // 4 Byte',
      },
      {
        term: 'Präfix für ein UTF-32-Zeichen- oder String-Literal',
        def: '`U`, z. B. `U\'😀\'`\n- Typ `char32_t`, 4 Byte (Header `<uchar.h>`)\n- jedes Zeichen passt',
        ex: 'U\'😀\'\nU"ä"   // 8 Byte',
      },
      {
        term: 'Präfix für ein wchar_t-Zeichen- oder String-Literal',
        def: '`L`, z. B. `L\'ä\'`\n- Typ `wchar_t` (Header `<wchar.h>`)\n- Linux/macOS 4 Byte, Windows 2 Byte',
        ex: 'L\'ä\'',
      },
      {
        term: 'Größe eines String-Literals',
        def: '(Anzahl Codeunits + 1 für `\'\\0\'`) · Größe einer Codeunit\n- ohne Präfix / `u8`: UTF-8, 1 Byte\n- `u`: UTF-16, 2 Byte\n- `U`: UTF-32, 4 Byte\n- `L`: wie `U` unter Linux',
        ex: 'sizeof "ä"      // 3  (C3 A4 00)\nsizeof u"abcd"  // 10 ((4 + 1) · 2)\nsizeof U"ä"     // 8\nsizeof "😀"      // 5',
      },
      { chapter: 'Grundgerüst und Kommentare', group: 'Syntax' },
      {
        term: 'Grundgerüst eines C-Programms',
        def: '- `#include <datei.h>`: Präprozessor fügt den Header ein (zur Compile-Zeit)\n- `int main(void)`: Einsprungspunkt, Rückgabetyp immer `int`, `void` = keine Parameter\n- `{ … }`: Block, hier der Funktionsrumpf\n- `;` beendet jede Anweisung\n- `return 0;` meldet Erfolg (darf seit C99 fehlen → automatisch 0)\n\nÜbersetzen: `clang -o p p.c` (oder `gcc`), starten: `./p`, Rückgabewert: `echo $?`',
        ex: '#include <stdio.h>\n\nint main(void) {\n    printf("Hallo\\n");\n    return 0;\n}',
      },
      {
        term: 'main mit Kommandozeilen-Argumenten',
        def: '`int main(int argc, char *argv[])`\n- `argc`: Anzahl der Argumente **inklusive** Programmname\n- `argv[0]`: Programmname, `argv[1]` … `argv[argc - 1]`: Argumente als Zeichenketten\n- `argv[argc]` ist `NULL`',
        ex: '// Aufruf: ./p eins zwei  →  argc = 3\nint main(int argc, char *argv[])\n{\n    printf("%s\\n", argv[1]);   // eins\n}',
      },
      {
        term: 'Zeichen, das jede Anweisung beendet',
        def: '`;` (Semikolon)',
        ex: 'int a = 3;\na = a + 1;',
      },
      {
        term: 'Mehrere Anweisungen zu einer zusammenfassen',
        def: 'Block mit geschweiften Klammern `{ … }`\n- z. B. Funktionsrumpf, Schleifenrumpf',
        ex: '{\n    a = a + 1;\n    a = a * 2;\n}',
      },
      {
        term: 'Zeilenkommentar in C',
        def: '`//` – gilt bis zum Zeilenende',
        ex: '// Zeilenkommentar\nint a;   // auch hinter Code',
      },
      {
        term: 'Blockkommentar in C',
        def: '`/* … */`\n- über mehrere Zeilen\n- **nicht schachtelbar**: das erste `*/` beendet ihn\n- der Compiler ersetzt jeden Kommentar durch ein Leerzeichen',
        ex: '/* Blockkommentar:\n   über mehrere Zeilen */\nint/* x */a;    // wird zu: int a;',
      },
      { chapter: 'Variablen und Datentypen', group: 'Syntax' },
      {
        term: 'Wert einer nicht initialisierten lokalen Variable',
        def: 'unbestimmt → vor dem ersten Lesen immer initialisieren',
        ex: 'int i;          // Wert unbestimmt\nint n = 10;     // initialisiert\nint a, b = 2;   // nur b wird initialisiert',
      },
      {
        term: 'Initialisierung vs. Zuweisung',
        def: '- **Initialisierung:** Wert *bei* der Definition: `int a = 1;`\n- **Zuweisung:** Wert für eine *bestehende* Variable: `a = 1;`\n- `const`-Variablen und Arrays bekommen ihren Wert **nur** per Initialisierung\n- Teil-Initialisierung: der Rest wird 0\n- designierte Initialisierung: Elemente gezielt benennen',
        ex: 'int a[3] = {1, 2, 3};   // ok\n// a = {1, 2, 3};  → Fehler\n\nint b[3] = {1};\n// b = {1, 0, 0}\n\nint c[5] = {[1] = 1, [3] = 3};\n// c = {0, 1, 0, 3, 0}',
      },
      {
        term: 'Deklaration ohne Definition (extern)',
        def: '- **Deklaration:** kündigt einen Bezeichner mit Typ an\n- **Definition:** Deklaration **und** Speicher reservieren\n- Jede Definition ist eine Deklaration, aber nicht umgekehrt\n- `extern`: nur deklarieren, die Variable ist in einer anderen Datei definiert',
        ex: '// Datei a.c: nur Deklaration\nextern int zaehler;\n\n// Datei b.c: Definition\nint zaehler = 0;',
      },
      {
        term: 'const',
        def: 'Macht eine Variable unveränderlich; der Compiler meldet jeden Schreibversuch als Fehler.',
        ex: 'const double PI = 3.14159;\nPI = 3;   // Fehler',
      },
      {
        term: 'Datentyp für ein Zeichen (1 Byte)',
        def: '`char`\n- auch kleine Ganzzahl: Wert = Zeichencode\n- ob mit Vorzeichen, ist plattformabhängig (x86: ja)',
        ex: 'char c = \'A\';   // 65',
      },
      {
        term: 'Kurze Ganzzahl (meist 2 Byte)',
        def: '`short`\n- mindestens 16 Bit',
        ex: 'short s = -300;',
      },
      {
        term: 'Ganzzahl – Standardtyp (meist 4 Byte)',
        def: '`int`\n- mindestens 16 Bit, auf dem PC 32 Bit\n- auf dem 8-Bit-Mikrocontroller nur 2 Byte',
        ex: 'int n = 42;',
      },
      {
        term: 'Lange Ganzzahl (Linux 8 Byte, Windows 4 Byte)',
        def: '`long`\n- mindestens 32 Bit\n- Literal-Suffix `L`, Ausgabe mit `%ld`',
        ex: 'long a = 100000L;',
      },
      {
        term: 'Sehr lange Ganzzahl (8 Byte)',
        def: '`long long`\n- mindestens 64 Bit\n- Literal-Suffix `LL`, Ausgabe mit `%lld`',
        ex: 'long long big = 9000000000LL;',
      },
      {
        term: 'Gleitkommazahl einfacher Genauigkeit (4 Byte)',
        def: '`float`\n- ca. 7 Dezimalstellen\n- Literal mit Suffix `f`',
        ex: 'float a = 2.5f;',
      },
      {
        term: 'Gleitkommazahl doppelter Genauigkeit (8 Byte) – Standardtyp',
        def: '`double`\n- ca. 15–16 Dezimalstellen\n- Literale wie `3.14` sind automatisch `double`',
        ex: 'double x = 3.14;',
      },
      {
        term: 'Gleitkommazahl mit erweiterter Genauigkeit',
        def: '`long double`\n- plattformabhängig (x86: 80 Bit in 128 Bit Speicher)\n- Literal-Suffix `L`, Ausgabe mit `%Lf`',
        ex: 'long double y = 1.1L;',
      },
      {
        term: 'Typ für „nichts“',
        def: '`void`\n- kein Rückgabewert: `void f(…)`\n- keine Parameter: `int main(void)`',
        ex: 'void hallo(void) {\n    printf("Hallo\\n");\n}',
      },
      {
        term: 'Ganzzahl ohne Vorzeichen',
        def: '`unsigned`, z. B. `unsigned int`, `unsigned char`\n- nur Werte ≥ 0\n- `unsigned char`: 0 bis 255, `unsigned int` (32 Bit): 0 bis 4294967295',
        ex: 'unsigned int u = 0;\nu = u - 1;   // 4294967295 (Überlauf)',
      },
      {
        term: 'Ganzzahl ausdrücklich mit Vorzeichen',
        def: '`signed`, z. B. `signed char`\n- wichtig bei `char`, dessen Vorzeichen plattformabhängig ist',
        ex: 'signed char s = 0xff;   // -1',
      },
      {
        term: 'Ganzzahl mit genau 8 Bit, ohne Vorzeichen',
        def: '`uint8_t` aus `<stdint.h>`\n- Wertebereich 0 bis 255\n- `_t` = type',
        ex: 'uint8_t reg = 0xff;',
      },
      {
        term: 'Ganzzahl mit genau 32 Bit, mit Vorzeichen',
        def: '`int32_t` aus `<stdint.h>`\n- ebenso `int8_t`, `int16_t`, `int64_t`\n- mit `u` davor ohne Vorzeichen: `uint32_t` …',
        ex: 'int32_t a = -5;\nuint64_t b = UINT64_C(1) << 40;',
      },
      {
        term: 'Wahrheitswert (wahr/falsch)',
        def: '`bool` mit `true` und `false`\n- seit C23 eingebaut, vorher `<stdbool.h>` (C99: `_Bool`)',
        ex: 'bool fertig = false;',
      },
      {
        term: 'Wann gilt eine Zahl als wahr?',
        def: 'Wenn sie ungleich 0 ist: 0 = falsch, alles andere = wahr.',
        ex: 'if (5)   // wahr\nif (0)   // falsch',
      },
      {
        term: 'Wertebereich bei n Bit',
        def: '- ohne Vorzeichen: $0$ bis $2^n - 1$\n- mit Vorzeichen (Zweierkomplement): $-2^{n-1}$ bis $2^{n-1} - 1$\n- 8 Bit: 0…255 bzw. −128…127\n- 16 Bit: 0…65535 bzw. −32768…32767\n- Überlauf: Das Ergebnis „läuft im Kreis“, das oberste Bit fällt weg',
        ex: 'unsigned char u = 255;\nu = u + 1;      // 0\nsigned char s = 127;\ns = s + 1;      // -128 (auf x86)',
      },
      {
        term: 'Wortbreiten: Standard vs. ABI',
        def: '- Der C-Standard schreibt nur **Mindestgrößen** vor: char 8, short 16, int 16, long 32, long long 64 Bit\n- Es gilt `sizeof(char) ≤ sizeof(short) ≤ sizeof(int) ≤ sizeof(long) ≤ sizeof(long long)`\n- Die echten Größen legt das **ABI** der Plattform fest\n- Beispiel: `long` ist unter Linux 64 Bit, unter Windows 32 Bit',
        ex: 'printf("%zu\\n", sizeof(long) * 8);\n// Linux: 64, Windows: 32',
      },
      {
        term: 'Gleitkommazahlen auf Gleichheit prüfen',
        def: 'Nie mit `==`: Zahlen wie 1.1 sind binär ein unendlicher Bruch und nur genähert.\n- stattdessen Abstand mit kleiner Toleranz prüfen',
        ex: 'double a = 1.1;\nif (a * a == 1.21) …   // falsch!\n// a * a = 1.21000000000000018652\nif (fabs(a * a - 1.21) < 1e-9) …   // ok',
      },
      {
        term: 'Dezimale Gleitkommazahl (exakt, C23)',
        def: '`_Decimal32`, `_Decimal64`, `_Decimal128`\n- speichern Dezimalstellen exakt\n- Wozu: Rechnungen, bei denen 1.1 genau 1.1 sein muss (z. B. Geld)\n- bisher nur gcc unter x64-Linux, nicht clang, meist nicht Windows',
        ex: '_Decimal64 a = 1.1DD;\n_Decimal64 b = a * a;\nif (b == 1.21DD)   // wahr\n    printf("Passt\\n");',
      },
      {
        term: 'Ganzzahl mit genau N Bit (C23)',
        def: '`_BitInt(N)`, mit `unsigned` davor ohne Vorzeichen\n- Wozu: Überlauf wie bei N Bit (Register mit 10/12 Bit, Kryptographie)\n- gespeichert im nächstgrößeren Standardtyp → `sizeof` in ganzen Bytes\n- `printf` hat keinen Spezifizierer und es gibt keine Integer Promotion → **immer casten**',
        ex: '_BitInt(4) b = 6;\nb = b + 4;     // 1010 → -6\n\nunsigned _BitInt(12) u = 0x801;\nu = u + u;     // 0x002\n\nprintf("%d\\n", (int) b);\nprintf("%#x\\n", (unsigned int) u);\n// -6\n// 0x2',
      },
      {
        term: 'Komplexe Gleitkommazahl',
        def: '`double _Complex` (auch `float _Complex`, `long double _Complex`)\n- im Speicher Realteil + Imaginärteil → doppelte Größe\n- `<complex.h>`: `I` (imaginäre Einheit), `cabs`, `carg`, `csin` …',
        ex: '#include <complex.h>\n// z = 1 + 2i\ndouble _Complex z = 1.0 + 2.0 * I;\nprintf("%zu\\n", sizeof z);   // 16',
      },
      {
        term: 'Typ für Größen in Byte (Ergebnis von sizeof)',
        def: '`size_t`\n- vorzeichenlos\n- Ausgabe mit `%zu`',
        ex: 'size_t n = sizeof(double);   // 8',
      },
      {
        term: 'sizeof-Operator',
        def: '- liefert die Größe eines Typs oder einer Variable in Byte\n- ist ein **Operator**, keine Funktion: der Compiler setzt den Wert schon beim Übersetzen ein\n- Ergebnistyp `size_t`, Ausgabe mit `%zu`',
        ex: 'short s = 0xffff;\nprintf("%zu\\n", sizeof s);         // 2\nprintf("%zu\\n", sizeof(double));   // 8',
      },
      {
        term: 'Bezeichner: Regeln',
        def: '- erlaubt: Buchstaben, Ziffern, `_`, seit C23 auch Unicode (`äbc`)\n- **erstes Zeichen keine Ziffer**, sonst nicht von Literalen wie `5u` zu unterscheiden\n- nicht erlaubt: `-`, `*`, `?`, Leerzeichen\n- **reserviert:** Beginn mit `__` oder `_` + Großbuchstabe (`__x`, `_Abc`)\n- keine Schlüsselwörter, Groß-/Kleinschreibung zählt',
        ex: 'int _ab_c;   // ok\nint ab4c;    // ok\nint 4abc;    // Fehler\nint _ab-c;   // Fehler\nint __abc;   // reserviert',
      },
      {
        term: 'Schlüsselwörter (C23)',
        def: 'Dürfen nicht als Namen verwendet werden, u. a.:\n- Typen: `void char short int long float double signed unsigned bool _BitInt _Complex _Decimal32/64/128`\n- Steuerung: `if else switch case default for while do break continue goto return`\n- sonst: `const constexpr static extern auto register volatile inline sizeof typedef typeof struct union enum true false nullptr alignas alignof static_assert thread_local`\n- alte Schreibweisen ebenfalls verboten: `_Bool`, `_Alignas`, `_Static_assert` …',
      },
      { chapter: 'Literale und Zeichen', group: 'Syntax' },
      {
        term: 'Präfix für ein hexadezimales Literal',
        def: '`0x`',
        ex: 'int a = 0x7b;   // 123',
      },
      {
        term: 'Präfix für ein oktales Literal',
        def: '`0` (führende Null)\n- Falle: `010` ist 8, nicht 10',
        ex: 'int b = 0173;   // 123\nint c = 010;    // 8',
      },
      {
        term: 'Präfix für ein binäres Literal (C23)',
        def: '`0b`',
        ex: 'int d = 0b01111011;   // 123',
      },
      {
        term: 'Suffix für ein vorzeichenloses Ganzzahl-Literal',
        def: '`u` bzw. `U`',
        ex: 'unsigned int a = 4000000000u;',
      },
      {
        term: 'Suffix für ein long-Literal',
        def: '`l` bzw. `L`',
        ex: 'long a = 100000L;',
      },
      {
        term: 'Suffix für ein long-long-Literal',
        def: '`ll` bzw. `LL`\n- kombinierbar mit `u`: `ull`',
        ex: 'long long c = 0x75b2d0a5LL;\nunsigned long long d = 1ull << 40;',
      },
      {
        term: 'Suffix für ein _BitInt-Literal',
        def: '`wb` (ohne Vorzeichen: `uwb`)\n- Typ `_BitInt(N)` mit dem kleinsten passenden N',
        ex: '_BitInt(12) a = 100wb;',
      },
      {
        term: 'Suffix für ein float-Literal',
        def: '`f` bzw. `F`',
        ex: 'float a = 2.5f;',
      },
      {
        term: 'Suffix für ein long-double-Literal',
        def: '`l` bzw. `L` an einer Gleitkommazahl',
        ex: 'long double y = 1.1L;',
      },
      {
        term: 'Suffix für ein _Decimal32-Literal',
        def: '`df` bzw. `DF`',
        ex: '_Decimal32 a = 1.1DF;',
      },
      {
        term: 'Suffix für ein _Decimal64-Literal',
        def: '`dd` bzw. `DD`',
        ex: '_Decimal64 a = 1.1DD;',
      },
      {
        term: 'Suffix für ein _Decimal128-Literal',
        def: '`dl` bzw. `DL`',
        ex: '_Decimal128 a = 1.1DL;',
      },
      {
        term: 'Literal für ein einzelnes Zeichen',
        def: '`\'A\'` in einfachen Anführungszeichen\n- Typ `int`, Wert = Zeichencode (`\'A\'` = 65)\n- `\'ä\'` geht nicht: zu groß für ein Byte',
        ex: 'int c = \'A\';   // 65',
      },
      {
        term: 'Literal für eine Zeichenkette',
        def: '`"Hallo"` in doppelten Anführungszeichen\n- endet automatisch mit `\'\\0\'`',
        ex: 'sizeof "Hallo"   // 6\nsizeof "ä"       // 3 (C3 A4 00)',
      },
      {
        term: 'Typ eines Ganzzahl-Literals',
        def: '- Der Compiler nimmt den **kleinsten passenden Typ**, beginnend bei `int`\n- Hex/Oktal/Binär dürfen auch vorzeichenlos werden: `0xffffffff` → `unsigned int`\n- Suffixe: `u` unsigned, `l` long, `ll` long long, `wb` `_BitInt(N)` (kombinierbar: `ull`)\n- Gerechnet wird mit den Typen **rechts** vom `=`',
        ex: '// int-Rechnung: Überlauf → 0x1\nint a = 0x12345678 * 0x12345678\n        / 0x12345678;\n\n// mit Suffix LL: richtig\nlong long c = 0x75b2d0a5LL\n            + 0xfc892401LL;\n// c = 0x1723bf4a6',
      },
      {
        term: 'Zifferntrenner (C23)',
        def: '`\'` zwischen den Ziffern, z. B. `1\'000\'000`\n- ohne `-std=c23` hält ein älterer Compiler `\'` für den Beginn eines Zeichenliterals',
        ex: 'int a = 1\'000\'000;   // 1000000',
      },
      {
        term: 'Woran erkennt der Compiler ein Gleitkomma-Literal?',
        def: 'An einem Punkt **oder** einem Exponenten.\n- Standardtyp `double`',
        ex: 'double a = 3.;     // Punkt\ndouble b = 1e3;    // Exponent',
      },
      {
        term: 'Exponent zur Basis 10 in einem Gleitkomma-Literal',
        def: '`e` bzw. `E`',
        ex: 'double e = 1.602176634e-19;',
      },
      {
        term: 'Exponent in einem hexadezimalen Gleitkomma-Literal',
        def: '`p` bzw. `P` – zur Basis **2**, nicht 16',
        ex: 'float a = 0xABC.Dp0;    // 2748.8125\nfloat b = 0xABC.Dp4;    // a · 2^4\ndouble pi = 0x1.921fb54442d18p1;',
      },
      {
        term: 'UTF-8-Codierung',
        def: '- 1 bis 4 Byte pro Zeichen, ASCII (0x00–0x7F) bleibt 1 Byte\n- 2 Byte: `110xxxxx 10xxxxxx` (bis U+07FF)\n- 3 Byte: `1110xxxx 10xxxxxx 10xxxxxx` (bis U+FFFF)\n- 4 Byte: `11110xxx` + drei Folgebytes\n- Folgebytes beginnen immer mit `10`',
        ex: '\'a\'  U+0061 → 61\n\'ä\'  U+00E4 → C3 A4\n\'ß\'  U+00DF → C3 9F\nprintf("%s\\n", "\\xc3\\x9f");   // ß',
      },
      { chapter: 'printf, scanf, Escapes', group: 'Syntax' },
      {
        term: 'printf: Ganzzahl (int) dezimal ausgeben',
        def: '`%d` (gleichwertig: `%i`)',
        ex: 'printf("%d\\n", -42);   // -42',
      },
      {
        term: 'printf: vorzeichenlose Ganzzahl dezimal ausgeben',
        def: '`%u`',
        ex: 'printf("%u\\n", 4000000000u);   // 4000000000',
      },
      {
        term: 'printf: Ganzzahl hexadezimal (Kleinbuchstaben)',
        def: '`%x`',
        ex: 'printf("%x\\n", 123);   // 7b',
      },
      {
        term: 'printf: Ganzzahl hexadezimal (Großbuchstaben)',
        def: '`%X`',
        ex: 'printf("%X\\n", 123);   // 7B',
      },
      {
        term: 'printf: Ganzzahl oktal',
        def: '`%o`',
        ex: 'printf("%o\\n", 123);   // 173',
      },
      {
        term: 'printf: Ganzzahl binär (C23)',
        def: '`%b`',
        ex: 'printf("%b\\n", 5);   // 101',
      },
      {
        term: 'printf: Gleitkommazahl mit Nachkommastellen',
        def: '`%f`\n- Standard: 6 Nachkommastellen\n- für `double`; `float` wird bei der Übergabe zu `double`',
        ex: 'printf("%f\\n", 3.5);   // 3.500000',
      },
      {
        term: 'printf: Gleitkommazahl in Exponentialform',
        def: '`%e`',
        ex: 'printf("%e\\n", 1234.5);   // 1.234500e+03\nprintf("%.9e\\n", 1.602176634e-19);',
      },
      {
        term: 'printf: das Kürzere aus %f und %e',
        def: '`%g`',
        ex: 'printf("%g\\n", 0.5);     // 0.5\nprintf("%g\\n", 1e-10);   // 1e-10',
      },
      {
        term: 'printf: einzelnes Zeichen',
        def: '`%c`',
        ex: 'printf("%c\\n", 65);    // A\nprintf("%c\\n", \'b\');   // b',
      },
      {
        term: 'printf: Zeichenkette',
        def: '`%s`\n- Argument: Adresse des ersten Zeichens\n- liest bis zur terminierenden `\'\\0\'`',
        ex: 'printf("%s\\n", "Hallo");',
      },
      {
        term: 'printf: Adresse (Zeiger)',
        def: '`%p`\n- Argument nach `void *` casten',
        ex: 'int x;\nprintf("%p\\n", (void *) &x);',
      },
      {
        term: 'printf: Wert vom Typ size_t (z. B. sizeof)',
        def: '`%zu` (`z` = Längenangabe für size_t)',
        ex: 'printf("%zu\\n", sizeof(double));   // 8',
      },
      {
        term: 'printf: das Zeichen % selbst ausgeben',
        def: '`%%`',
        ex: 'printf("100 %%\\n");   // 100 %',
      },
      {
        term: 'scanf: Formatspezifizierer für double',
        def: '`%lf` (bei printf genügt `%f`)',
        ex: 'double x;\nscanf("%lf", &x);',
      },
      {
        term: 'printf-Längenangabe für char',
        def: '`hh`, z. B. `%hhx`, `%hhd`',
        ex: 'char b = 0xff;\nprintf("%hhx\\n", b);   // ff',
      },
      {
        term: 'printf-Längenangabe für short',
        def: '`h`, z. B. `%hd`, `%hx`',
        ex: 'short s = -300;\nprintf("%hd\\n", s);   // -300',
      },
      {
        term: 'printf-Längenangabe für long',
        def: '`l`, z. B. `%ld`, `%lx`',
        ex: 'printf("%ld\\n", 100000L);',
      },
      {
        term: 'printf-Längenangabe für long long',
        def: '`ll`, z. B. `%lld`, `%#llx`',
        ex: 'printf("%lld\\n", 5LL);',
      },
      {
        term: 'printf-Längenangabe für long double',
        def: '`L`, z. B. `%Lf`',
        ex: 'printf("%Lf\\n", 1.1L);',
      },
      {
        term: 'printf: Gleitkommazahl mit 2 Nachkommastellen',
        def: '`%.2f`',
        ex: 'printf("%.2f\\n", 1.41421);   // 1.41',
      },
      {
        term: 'printf: höchstens 2 Zeichen eines Strings ausgeben',
        def: '`%.2s`',
        ex: 'printf("[%.2s]\\n", "Hallo");   // [Ha]',
      },
      {
        term: 'printf: Ganzzahl mit mindestens 8 Ziffern (führende Nullen)',
        def: '`%.8d`',
        ex: 'printf("%.8d\\n", 12);   // 00000012',
      },
      {
        term: 'printf: mindestens 5 Zeichen breit, rechtsbündig',
        def: '`%5d` (Breite = Zahl vor dem Spezifizierer)',
        ex: 'printf("[%5d]\\n", 12);   // [   12]',
      },
      {
        term: 'printf: Aufbau eines Platzhalters',
        def: '`%` `[Flags]` `[Breite]` `[.Genauigkeit]` `[Länge]` `Spezifizierer`\n- Reihenfolge fest\n- nur `%` und Spezifizierer sind Pflicht\n- **Flags** gestalten, **Breite** reserviert Platz, **Genauigkeit** regelt den Detailgrad, **Länge** nennt die Größe des Arguments, **Spezifizierer** die Darstellungsart',
        ex: '%#08x  →  %  #0  8  –  –  x\n%+.8d  →  %  +   –  .8 –  d\n%hhx   →  %  –   –  –  hh x',
      },
      {
        term: 'printf-Flag: linksbündig',
        def: '`-`',
        ex: 'printf("[%-5d]\\n", 12);   // [12   ]',
      },
      {
        term: 'printf-Flag: Vorzeichen immer ausgeben',
        def: '`+`',
        ex: 'printf("[%+d]\\n", 12);   // [+12]',
      },
      {
        term: 'printf-Flag: mit Nullen statt Leerzeichen auffüllen',
        def: '`0`',
        ex: 'printf("[%05d]\\n", 12);   // [00012]',
      },
      {
        term: 'printf-Flag: 0x (hex) bzw. 0 (oktal) voranstellen',
        def: '`#`',
        ex: 'printf("%#x\\n", 123);   // 0x7b\nprintf("%#o\\n", 8);     // 010',
      },
      {
        term: 'printf-Flag: Leerzeichen statt + bei positiven Zahlen',
        def: '` ` (Leerzeichen)',
        ex: 'printf("[% d]\\n", 12);    // [ 12]\nprintf("[% d]\\n", -12);   // [-12]',
      },
      {
        term: 'printf: Breite vs. Genauigkeit',
        def: '- **Breite** = Mindestanzahl **aller** Zeichen (inkl. Vorzeichen und `0x`), nie abschneiden\n- **Genauigkeit** zählt nur die **Ziffern** (bei `d x o u`), bei `f` die Nachkommastellen, bei `s` die maximale Zeichenzahl\n- `0x` als Text im Format zählt **nicht** zur Breite, das von `#` erzeugte schon',
        ex: 'printf("%+08d\\n", 12);  // +0000012\nprintf("%+.8d\\n", 12);  // +00000012\nprintf("%#08x\\n", 123);  // 0x00007b\nprintf("%#.8x\\n", 123);  // 0x0000007b\nprintf("0x%08x\\n", 123); // 0x0000007b',
      },
      {
        term: 'Umwandlungsspezifizierer, Typspezifizierer, Cast',
        def: '- **Umwandlungsspezifizierer** (`d`, `x`, …): steht im Format-String, sagt **wie** ausgegeben wird\n- **Typspezifizierer** (`int`, `unsigned`, `_BitInt(12)`): steht in einer Deklaration, legt fest, **was** gespeichert wird\n- **Cast** `(TYP) Wert`: wandelt ein Argument um, steht **außerhalb** des Format-Strings',
        ex: '// Typspezifizierer: unsigned _BitInt(12)\nunsigned _BitInt(12) c = 2;\n\n// Umwandlungsspez.: %#x\n// Cast: (unsigned int)\nprintf("%#x\\n", (unsigned int) c);',
      },
      {
        term: 'printf: %n',
        def: '- gibt **nichts** aus\n- schreibt die Anzahl der bisher ausgegebenen Zeichen in die Variable, deren Adresse übergeben wird (`int *`)\n- Sicherheitslücke bei ungeprüften Format-Strings → unter Windows oft gesperrt',
        ex: 'int a, b;\nprintf("Ha%nllo%n\\n", &a, &b);\n// Ausgabe: Hallo\n// a = 2, b = 5',
      },
      {
        term: 'printf: Rundungsfehler einer Gleitkommazahl sichtbar machen',
        def: 'Viele Nachkommastellen ausgeben, z. B. `%.20lf` (`%lf` = `%f` bei printf)',
        ex: 'printf("%.20lf\\n", 1.1 * 1.1);\n// 1.21000000000000018652',
      },
      {
        term: 'Integer Promotion bei printf',
        def: '`char` und `short` werden an `printf` als `int` übergeben. Ein `char` mit Vorzeichen und Wert `0xff` ist −1 und wird dabei auf 32 Bit erweitert.\n\nAbhilfe: `unsigned char` verwenden oder `%hhx`.',
        ex: 'char b = 0xff;          // -1\nprintf("%x\\n", b);      // ffffffff\nprintf("%hhx\\n", b);    // ff',
      },
      {
        term: 'Escape-Sequenz: Zeilenumbruch',
        def: '`\\n`',
        ex: 'printf("Hallo\\n");',
      },
      {
        term: 'Escape-Sequenz: Tabulator',
        def: '`\\t`',
        ex: 'printf("a\\tb\\n");   // a       b',
      },
      {
        term: 'Escape-Sequenz: Wagenrücklauf (zurück an den Zeilenanfang)',
        def: '`\\r`',
        ex: 'printf("abc\\rX\\n");   // Xbc',
      },
      {
        term: 'Escape-Sequenz: Nullzeichen (Stringende)',
        def: '`\\0`',
        ex: 'char s[] = "ab";   // \'a\' \'b\' \'\\0\'',
      },
      {
        term: 'Escape-Sequenz: Signalton',
        def: '`\\a`',
        ex: 'printf("\\a");',
      },
      {
        term: 'Escape-Sequenz: doppeltes Anführungszeichen',
        def: '`\\"`',
        ex: 'printf("\\"Hallo!\\"\\n");   // "Hallo!"',
      },
      {
        term: 'Escape-Sequenz: Apostroph',
        def: '`\\\'`',
        ex: 'char c = \'\\\'\';',
      },
      {
        term: 'Escape-Sequenz: Backslash',
        def: '`\\\\`',
        ex: 'printf("C:\\\\Code\\n");   // C:\\Code',
      },
      {
        term: 'Escape-Sequenz: Zeichen über seinen Hexwert',
        def: '`\\x41` (= A)\n- „gierig“: liest **alle** folgenden Hexziffern → String bei Bedarf trennen',
        ex: 'printf("\\x61" "bc\\n");   // abc\n// "\\x61bc" wäre ein einziges Zeichen 0x61bc',
      },
      {
        term: 'Escape-Sequenz: Zeichen über seinen Oktalwert',
        def: '`\\101` (= A), höchstens 3 Oktalziffern',
        ex: 'printf("\\101\\n");   // A',
      },
      {
        term: 'scanf',
        def: 'Liest formatierte Eingaben von der Tastatur.\n- braucht die **Adresse** der Variablen (`&n`), sonst bekäme scanf nur eine Kopie\n- `double` braucht `%lf` (bei printf: `%f`)\n- Arrays ohne `&` übergeben, maximale Länge angeben\n- Rückgabewert = Anzahl erfolgreich gelesener Werte',
        ex: 'int n;\ndouble x;\nchar name[20];\nscanf("%d", &n);\nscanf("%lf", &x);\nscanf("%19s", name);   // max. 19 Zeichen + \'\\0\'',
      },
      { chapter: 'Operatoren', group: 'Syntax' },
      {
        term: 'Operator: Rest der Ganzzahldivision',
        def: '`%` (Modulo)',
        ex: '7 % 2     // 1\n-7 % 2    // -1',
      },
      {
        term: 'Ergebnis von / bei zwei Ganzzahlen',
        def: 'Ganzzahl: Nachkommastellen werden abgeschnitten (Richtung 0)',
        ex: '7 / 2      // 3\n7.0 / 2    // 3.5\n-7 / 2     // -3',
      },
      {
        term: 'Operator-Rangfolge',
        def: 'Von stark nach schwach bindend:\n- `()` `[]` `->` `.`, dann unär `!` `~` `++` `--` `-` `*` `&` Cast\n- `*` `/` `%`, dann `+` `-`, dann `<<` `>>`\n- `<` `<=` `>` `>=`, dann `==` `!=`\n- `&`, `^`, `|`, dann `&&`, dann `||`\n- `?:`, dann `=` `+=` …, zuletzt `,`',
        ex: 'int a = 7 - 6 / 3;      // 5\nint b = (7 - 6) / 3;    // 0\nint c = 1 + 2 == 3;     // 1',
        calc: 'Ausdruck auswerten:\n- Klammern zuerst\n- dann nach Rangfolge: Punkt (`*` `/` `%`) vor Strich (`+` `-`)\n- gleich starke Operatoren von links nach rechts (Zuweisung von rechts)\n- bei `/` und `%` mit Ganzzahlen: Nachkommastellen abschneiden\n\n`7 - 6 / 3` → `6 / 3 = 2` → `7 - 2 = 5`',
      },
      {
        term: 'Kurzform für a = a + 3',
        def: '`a += 3`\n- ebenso `-=`, `*=`, `/=`, `%=`, `&=`, `|=` …',
        ex: 'int a = 10;\na += 3;   // 13\na *= 2;   // 26\na %= 5;   // 1',
      },
      {
        term: 'Um 1 erhöhen – der Ausdruck liefert den alten Wert',
        def: '`a++` (Postfix)\n- ebenso `a--` zum Verringern',
        ex: 'int a = 5;\nint b = a++;   // b = 5, a = 6',
      },
      {
        term: 'Um 1 erhöhen – der Ausdruck liefert den neuen Wert',
        def: '`++a` (Präfix)\n- ebenso `--a` zum Verringern',
        ex: 'int a = 5;\nint c = ++a;   // c = 6, a = 6',
      },
      {
        term: 'Operator: auf Gleichheit prüfen',
        def: '`==`\n- nicht mit `=` (Zuweisung) verwechseln',
        ex: 'x == 3\nif (x = 0)   // Fehler: Zuweisung, immer falsch',
      },
      {
        term: 'Operator: auf Ungleichheit prüfen',
        def: '`!=`',
        ex: 'x != 3',
      },
      {
        term: 'Ergebnis eines Vergleichs in C',
        def: '`int`: 1 (wahr) oder 0 (falsch)',
        ex: 'int c = 1 + 2 == 3;   // 1\nint d = 5 < 2;        // 0',
      },
      {
        term: 'Logisches UND',
        def: '`&&`',
        ex: 'if (x > 0 && x < 10) { … }',
      },
      {
        term: 'Logisches ODER',
        def: '`||`',
        ex: 'if (x < 0 || x > 10) { … }',
      },
      {
        term: 'Logisches NICHT',
        def: '`!`',
        ex: '!5   // 0\n!0   // 1',
      },
      {
        term: 'Kurzschlussauswertung bei && und ||',
        def: 'Der rechte Teil wird nur ausgewertet, wenn das Ergebnis noch nicht feststeht.\n- `&&`: links falsch → rechts wird übersprungen\n- `||`: links wahr → rechts wird übersprungen',
        ex: 'if (n == 0 || a / n > 2) { … }   // kein Teilen durch 0',
      },
      {
        term: 'Bitweises UND',
        def: '`&` – Bit ist 1, wenn **beide** Bits 1 sind',
        ex: '0x0C & 0x0A   // 0x08',
      },
      {
        term: 'Bitweises ODER',
        def: '`|` – Bit ist 1, wenn **mindestens ein** Bit 1 ist',
        ex: '0x0C | 0x0A   // 0x0E',
      },
      {
        term: 'Bitweises XOR',
        def: '`^` – Bit ist 1, wenn die Bits **verschieden** sind',
        ex: '0x0C ^ 0x0A   // 0x06',
      },
      {
        term: 'Alle Bits invertieren',
        def: '`~`',
        ex: '~0x0F   // 0xFFFFFFF0 (bei 32-Bit-int)',
      },
      {
        term: 'Bits nach links schieben',
        def: '`<<` – jede Stelle verdoppelt den Wert',
        ex: '1 << 4   // 16',
      },
      {
        term: 'Bits nach rechts schieben',
        def: '`>>` – jede Stelle halbiert den Wert (abgerundet)',
        ex: '80 >> 2   // 20',
      },
      {
        term: 'Bitoperatoren vs. logische Operatoren',
        def: '- **Bitoperatoren** (`&`, `|`, `^`, `~`) verknüpfen jedes Bit einzeln\n- **logische Operatoren** (`&&`, `||`, `!`) nehmen ganze Werte als wahr/falsch und liefern 0 oder 1',
        ex: '6 & 1    // 0\n6 && 1   // 1',
        calc: 'Bitoperation berechnen:\n- beide Operanden binär untereinander schreiben\n- Stelle für Stelle verknüpfen (`&`: beide 1, `|`: mind. eine 1, `^`: verschieden)\n- Ergebnis in Hex/Dezimal zurückwandeln\n\n`0x0C & 0x0A`: `1100 & 1010 = 1000` → `0x08`',
      },
      {
        term: 'Bit n setzen (die anderen bleiben)',
        def: '`x |= (1 << n);`',
        ex: 'x |= (1 << 3);',
      },
      {
        term: 'Bit n löschen (die anderen bleiben)',
        def: '`x &= ~(1 << n);`',
        ex: 'x &= ~(1 << 3);',
      },
      {
        term: 'Bit n umschalten',
        def: '`x ^= (1 << n);`',
        ex: 'x ^= (1 << 3);',
      },
      {
        term: 'Bit n testen',
        def: '`x & (1 << n)` – ungleich 0, wenn das Bit gesetzt ist',
        ex: 'if (x & (1 << 3)) { … }',
      },
      {
        term: 'Bedingter Operator ?:',
        def: '`Bedingung ? Wert1 : Wert2` liefert Wert1, wenn die Bedingung wahr ist, sonst Wert2 – ein `if` als Ausdruck.',
        ex: 'int max = (a > b) ? a : b;',
      },
      {
        term: 'Explizite Typumwandlung (Cast)',
        def: '`(Typ) Ausdruck`\n- `double` → `int` schneidet die Nachkommastellen ab',
        ex: 'int a = 7, b = 2;\ndouble q = (double) a / b;  // 3.5\nint n = (int) 3.9;          // 3',
      },
      {
        term: 'Implizite Typumwandlung bei gemischten Typen',
        def: 'Der Wert wird auf den „größeren“ Typ erweitert: `int` + `double` → `double`.\n- erst nach der Rechnung: `a / b` mit zwei `int` bleibt Ganzzahldivision',
        ex: 'int a = 7, b = 2;\ndouble r = a / b;     // 3.0\ndouble s = a / 2.0;   // 3.5',
      },
      { chapter: 'Kontrollstrukturen', group: 'Syntax' },
      {
        term: 'if / else',
        def: '- Bedingung in runden Klammern\n- `else` optional, `else if` für weitere Fälle\n- geschweifte Klammern auch bei einer Anweisung empfohlen',
        ex: 'if (x > 0) {\n    printf("positiv\\n");\n} else if (x < 0) {\n    printf("negativ\\n");\n} else {\n    printf("null\\n");\n}',
      },
      {
        term: 'switch',
        def: 'Verzweigt nach dem Wert eines Ganzzahl-Ausdrucks:\n- `case Wert:` springt dorthin\n- ohne `break` läuft es in den nächsten `case` weiter\n- `default:` für alle übrigen Werte',
        ex: 'switch (note) {\n    case 1:\n    case 2:  printf("gut\\n"); break;\n    case 3:  printf("ok\\n");  break;\n    default: printf("?\\n");\n}',
      },
      {
        term: 'while-Schleife',
        def: 'Prüft die Bedingung **vor** jedem Durchlauf; ist sie gleich zu Beginn falsch, läuft der Rumpf kein Mal.',
        ex: 'int i = 0;\nwhile (i < 3) {\n    printf("%d ", i);   // 0 1 2\n    i++;\n}',
      },
      {
        term: 'do-while-Schleife',
        def: 'Prüft die Bedingung **nach** jedem Durchlauf – der Rumpf läuft mindestens einmal. Semikolon am Ende!',
        ex: 'int i = 10;\ndo {\n    printf("%d ", i);   // 10\n    i++;\n} while (i < 3);',
      },
      {
        term: 'for-Schleife',
        def: '`for (Init; Bedingung; Schritt)`:\n- Init einmal zu Beginn\n- Bedingung vor jedem Durchlauf\n- Schritt nach jedem Durchlauf',
        ex: 'for (int i = 0; i < 5; i++) {\n    printf("%d ", i);   // 0 1 2 3 4\n}',
        calc: 'Anzahl der Durchläufe bestimmen:\n- Startwert, Endbedingung und Schrittweite ablesen\n- `for (i = a; i < b; i += s)`: $\\lceil (b - a) / s \\rceil$ Durchläufe (0, wenn $a \\ge b$)\n- bei `<=` statt `<`: $\\lfloor (b - a) / s \\rfloor + 1$\n- im Zweifel die ersten und letzten Werte von `i` ausschreiben\n\n`for (i = 0; i < 10; i += 3)` → 0, 3, 6, 9 → 4 Durchläufe',
      },
      {
        term: 'Schleife (oder switch) sofort verlassen',
        def: '`break`',
        ex: 'for (int i = 0; i < 10; i++) {\n    if (i == 5) break;   // Ende bei 5\n}',
      },
      {
        term: 'Sofort zum nächsten Schleifendurchlauf springen',
        def: '`continue` (bei `for` zuerst zum Schritt)',
        ex: 'for (int i = 0; i < 6; i++) {\n    if (i % 2) continue;   // ungerade überspringen\n    printf("%d ", i);      // 0 2 4\n}',
      },
      {
        term: 'Endlosschleife',
        def: 'Schleife ohne Abbruchbedingung – typisch auf dem Mikrocontroller, wo das Programm nie enden soll. Verlassen nur mit `break` oder `return`.',
        ex: 'for (;;) {\n    // läuft für immer\n}\n\nwhile (1) {\n    // ebenso\n}',
      },
      { chapter: 'Funktionen, Arrays, Zeiger, Strukturen', group: 'Syntax' },
      {
        term: 'Funktionen in C',
        def: '- **Prototyp:** Kopf + `;` – die Funktion muss vor ihrem Aufruf deklariert sein\n- **Definition:** Kopf + Rumpf\n- Argumente werden **kopiert** (call by value): die Funktion kann Variablen des Aufrufers nur über Zeiger ändern\n- lokale Variablen gibt es nur innerhalb der Funktion\n- kein Überladen: jeder Funktionsname nur einmal',
        ex: 'double quadrat(double x);       // Prototyp\n\nint main(void)\n{\n    double y = quadrat(3.0);    // Kopie: x = 3.0\n    printf("%f\\n", y);          // 9.000000\n}\n\ndouble quadrat(double x)        // Definition\n{\n    return x * x;\n}',
      },
      {
        term: 'Globale Variable',
        def: 'Außerhalb jeder Funktion definiert: überall sichtbar, lebt bis zum Programmende.',
        ex: 'int zaehler = 0;   // global\n\nvoid f(void) {\n    zaehler++;\n}',
      },
      {
        term: 'Lokale Variable, die ihren Wert zwischen Aufrufen behält',
        def: '`static` vor der lokalen Variable\n- nur in der Funktion sichtbar\n- wird nur einmal initialisiert',
        ex: 'void f(void) {\n    static int n = 0;\n    n++;   // 1, 2, 3 …\n}',
      },
      {
        term: 'Array',
        def: 'Feste Anzahl von Elementen gleichen Typs hintereinander im Speicher.\n- Index von 0 bis $n - 1$\n- keine Prüfung der Grenzen: `a[n]` ist ein Fehler, den der Compiler nicht meldet',
        ex: 'int a[5];                    // Indizes 0 ... 4\nint b[] = {3, 1, 4, 1, 5};   // Größe 5 aus der Initialisierung\nint c[5] = {0};              // alle Elemente 0\na[0] = 7;\nint n = sizeof b / sizeof b[0];   // 5',
        calc: 'Anzahl der Elemente bestimmen:\n- `sizeof a` liefert die Gesamtgröße in Byte\n- durch die Größe eines Elements `sizeof a[0]` teilen\n- funktioniert nur, wo `a` als Array definiert ist (nicht bei einem Zeiger-Parameter)',
      },
      {
        term: 'Zeichenketten in C',
        def: 'Eine Zeichenkette ist ein `char`-Array, das mit `\'\\0\'` endet (nullterminiert).\n- `"Hallo"` belegt 6 Byte\n- aufeinanderfolgende Stringliterale werden verkettet\n- Ausgabe mit `%s`',
        ex: 'char s[] = "Hallo";            // \'H\' \'a\' \'l\' \'l\' \'o\' \'\\0\'\nchar t[] = "Hallo " "Welt!";   // "Hallo Welt!"\nprintf("%s\\n", s);',
      },
      {
        term: 'Länge eines Strings (ohne \\0)',
        def: '`strlen(s)` aus `<string.h>`',
        ex: 'strlen("Hallo")   // 5',
      },
      {
        term: 'String kopieren',
        def: '`strcpy(ziel, quelle)` aus `<string.h>`\n- Ziel muss groß genug sein',
        ex: 'char s[20];\nstrcpy(s, "Hallo");',
      },
      {
        term: 'String anhängen',
        def: '`strcat(ziel, quelle)` aus `<string.h>`',
        ex: 'char s[20] = "Hallo";\nstrcat(s, "!");   // "Hallo!"',
      },
      {
        term: 'Zwei Strings vergleichen',
        def: '`strcmp(a, b)` aus `<string.h>`\n- 0 bei Gleichheit\n- **nie** mit `==`: das vergleicht nur die Adressen',
        ex: 'if (strcmp(s, "Hallo!") == 0) { … }',
      },
      {
        term: 'Zeiger',
        def: 'Variable, die eine Adresse speichert.\n- `int *p;` ist ein Zeiger auf `int`',
        ex: 'int x = 5;\nint *p = &x;   // p zeigt auf x',
      },
      {
        term: 'Adresse einer Variable x',
        def: '`&x` (Adressoperator)',
        ex: 'int *p = &x;\nscanf("%d", &x);',
      },
      {
        term: 'Wert an der Adresse, auf die p zeigt',
        def: '`*p` (Dereferenzieren)',
        ex: 'int *p = &x;\n*p = 7;   // x ist jetzt 7',
      },
      {
        term: 'Zeiger, der auf nichts zeigt',
        def: '`NULL`',
        ex: 'int *p = NULL;\nif (p != NULL) { … }',
      },
      {
        term: 'Zeiger als Parameter',
        def: 'Übergibt man die Adresse statt des Werts (Call by Reference), kann die Funktion die Variable des Aufrufers ändern.',
        ex: 'void tausche(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\ntausche(&x, &y);',
      },
      {
        term: 'Zeiger und Arrays',
        def: '- der Arrayname steht für die Adresse des ersten Elements\n- `a[i]` ist dasselbe wie `*(a + i)`\n- Zeiger + 1 springt um ein ganzes Element weiter (nicht um ein Byte)',
        ex: 'int a[3] = {4, 5, 6};\nint *p = a;      // = &a[0]\n*(p + 1)         // 5\np[2]             // 6',
      },
      {
        term: 'struct',
        def: 'Fasst mehrere Variablen verschiedener Typen zu einem Typ zusammen.',
        ex: 'struct punkt {\n    int x, y;\n};\nstruct punkt p = {1, 2};',
      },
      {
        term: 'Element einer Struktur ansprechen',
        def: '`.` (Punkt)',
        ex: 'p.x = 5;',
      },
      {
        term: 'Element einer Struktur über einen Zeiger ansprechen',
        def: '`->` (gleichbedeutend mit `(*q).y`)',
        ex: 'struct punkt *q = &p;\nq->y = 7;',
      },
      {
        term: 'typedef',
        def: 'Gibt einem vorhandenen Typ einen Kurznamen, z. B. `Punkt` statt `struct punkt`.',
        ex: 'typedef struct punkt Punkt;\n\nPunkt p = {1.0, 2.0};\ntypedef unsigned char byte;',
      },
      {
        term: 'Speicher auf dem Heap anfordern',
        def: '`malloc(Größe)` aus `<stdlib.h>`\n- liefert `NULL` bei Fehlschlag → immer prüfen',
        ex: 'int *arr = malloc(n * sizeof(int));\nif (arr == NULL) {\n    return EXIT_FAILURE;\n}',
      },
      {
        term: 'Speicher auf dem Heap freigeben',
        def: '`free(p)`\n- jedes `malloc` braucht genau ein `free`\n- danach den Zeiger nicht mehr benutzen',
        ex: 'free(arr);\narr = NULL;',
      },
      {
        term: 'Speicherleck',
        def: 'Mit `malloc` angeforderter Speicher wird nie mit `free` freigegeben.',
      },
      { chapter: 'Präprozessor, Header, Werkzeuge', group: 'Syntax' },
      {
        term: 'System-Header einbinden',
        def: '`#include <datei.h>` (spitze Klammern)\n- Präprozessor-Anweisungen enden **ohne** Semikolon',
        ex: '#include <stdio.h>',
      },
      {
        term: 'Eigenen Header einbinden',
        def: '`#include "datei.h"` (Anführungszeichen)',
        ex: '#include "meins.h"',
      },
      {
        term: 'Textersetzung bzw. Konstante festlegen',
        def: '`#define NAME Wert`',
        ex: '#define N 10\nint a[N];',
      },
      {
        term: 'Code nur übersetzen, wenn ein Makro definiert ist',
        def: '`#ifdef NAME` … `#endif` (allgemein: `#if`)',
        ex: '#ifdef DEBUG\n    printf("Test\\n");\n#endif',
      },
      {
        term: 'Präprozessor-Zeile in der nächsten Zeile fortsetzen',
        def: '`\\` am Zeilenende',
        ex: '#define QUAD(x) \\\n    ((x)*(x))',
      },
      {
        term: 'Nur den Präprozessor laufen lassen',
        def: '`clang -E p.c` (bzw. `gcc -E p.c`)',
        ex: 'clang -E p.c > a.txt',
      },
      {
        term: 'Makro mit Parameter',
        def: '`#define` mit Parameter ersetzt Text, rechnet aber nicht wie eine Funktion. Deshalb um jeden Parameter **und** um das Ganze Klammern setzen.',
        ex: '#define QUAD(x) ((x)*(x))\nQUAD(1 + 2)          // ((1 + 2)*(1 + 2)) = 9\n\n#define SCHLECHT(x) x*x\nSCHLECHT(1 + 2)      // 1 + 2*1 + 2 = 5',
      },
      {
        term: 'Header für printf, scanf, puts, getchar, fopen',
        def: '`<stdio.h>`',
        ex: '#include <stdio.h>',
      },
      {
        term: 'Header für malloc, free, exit, EXIT_SUCCESS, rand, atoi',
        def: '`<stdlib.h>`',
        ex: '#include <stdlib.h>',
      },
      {
        term: 'Header für strlen, strcpy, strcmp, memcpy',
        def: '`<string.h>`',
        ex: '#include <string.h>',
      },
      {
        term: 'Header für sqrt, pow, sin, fabs',
        def: '`<math.h>` – unter Linux mit `-lm` linken',
        ex: '#include <math.h>\n// clang -o p p.c -lm',
      },
      {
        term: 'Header für Ganzzahltypen fester Breite (uint8_t, int32_t)',
        def: '`<stdint.h>`',
        ex: '#include <stdint.h>',
      },
      {
        term: 'Header für bool, true, false (vor C23)',
        def: '`<stdbool.h>`',
        ex: '#include <stdbool.h>',
      },
      {
        term: 'Header für komplexe Zahlen (I, cabs)',
        def: '`<complex.h>`',
        ex: '#include <complex.h>',
      },
      {
        term: 'Header mit den Grenzen der Ganzzahltypen (INT_MAX)',
        def: '`<limits.h>`',
        ex: '#include <limits.h>\nprintf("%d\\n", INT_MAX);',
      },
      {
        term: 'Shell: ins übergeordnete Verzeichnis wechseln',
        def: '`cd ..`',
      },
      {
        term: 'Shell: ins Home-Verzeichnis wechseln',
        def: '`cd ~` (oder nur `cd`)',
      },
      {
        term: 'Shell: Inhalt des Verzeichnisses anzeigen',
        def: '`ls`',
      },
      {
        term: 'Shell: aktuellen Pfad anzeigen',
        def: '`pwd`',
      },
      {
        term: 'Shell: Ordner anlegen',
        def: '`mkdir Name`',
        ex: 'mkdir Code',
      },
      {
        term: 'Shell: Programm p mit Argumenten starten',
        def: '`./p eins zwei`',
      },
      {
        term: 'Shell: Rückgabewert des zuletzt beendeten Programms anzeigen',
        def: '`echo $?`',
        ex: '$ ./p\n$ echo $?\n0',
      },
      {
        term: 'Shell: Ausgabe in eine Datei umleiten',
        def: '`>` (überschreibt die Datei)',
        ex: 'clang -E p.c > a.txt',
      },
      {
        term: 'git: alle Änderungen vormerken (Staging-Area)',
        def: '`git add .`',
      },
      {
        term: 'git: vorgemerkte Änderungen lokal speichern',
        def: '`git commit -m "Text"`',
        ex: 'git commit -m "Aufgabe 3 gelöst"',
      },
      {
        term: 'git: neue Aufgaben vom Server holen',
        def: '`git pull --rebase`',
      },
      {
        term: 'gcc/clang: Namen der ausführbaren Datei festlegen',
        def: '`-o name`',
        ex: 'gcc -o p p.c',
      },
      {
        term: 'gcc/clang: C-Standard wählen',
        def: '`-std=c23` (bzw. `-std=c17` …)',
        ex: 'gcc -std=c23 -o p p.c',
      },
      {
        term: 'gcc/clang: alle Warnungen einschalten',
        def: '`-Wall`',
        ex: 'gcc -Wall -o p p.c',
      },
      {
        term: 'gcc/clang: nur den Präprozessor ausführen',
        def: '`-E`',
        ex: 'gcc -E p.c',
      },
      {
        term: 'gcc/clang: Mathe-Bibliothek linken (Linux)',
        def: '`-lm`',
        ex: 'gcc -o p p.c -lm',
      },
      {
        term: 'Compiler-Version anzeigen',
        def: '`gcc --version`\n- ab gcc 15 ist C23 der Standard',
      },
      {
        term: 'git: Namen und E-Mail einmalig einrichten',
        def: '`git config --global user.name "Name"`\n`git config --global user.email "Mail"`',
      },
      {
        term: 'git: geänderte Dateien anzeigen',
        def: '`git status`',
      },
      {
        term: 'git: alles anzeigen, was von der Vorlage auf dem Server abweicht',
        def: '`git diff --stat @{u}`',
      },
      {
        term: 'git: Verlauf kurz anzeigen',
        def: '`git log --oneline`',
      },
      {
        term: 'git: Blätteransicht verlassen',
        def: '`q`',
      },
      {
        term: 'VS Code: Datei speichern',
        def: 'Strg + S',
      },
      {
        term: 'VS Code: Zeile markieren',
        def: 'Strg + L',
      },
      {
        term: 'VS Code: Zeile auskommentieren',
        def: 'Strg + # (Strg + Shift + 7)',
      },
      {
        term: 'VS Code: Befehlspalette öffnen (z. B. für den Hex Editor)',
        def: 'Strg + Shift + P',
      },
      {
        term: 'VS Code: Erweiterungen öffnen',
        def: 'Strg + Shift + X',
      },
      {
        term: 'VS Code: Terminal öffnen',
        def: 'Strg + ö',
      },
      { chapter: 'Typische Fehler und Begriffe', group: 'Syntax' },
      {
        term: 'Fehler: `;` direkt nach `for (…)` oder `if (…)`',
        def: 'Leerer Rumpf: Die folgende Anweisung gehört nicht mehr dazu und läuft nur einmal (bzw. immer).',
        ex: 'for (int i = 0; i < 3; i++);  // leerer Rumpf!\n    printf("x");              // nur einmal',
      },
      {
        term: 'Fehler: `if (x = 0)`',
        def: 'Zuweisung statt Vergleich: x wird 0, die Bedingung ist immer falsch. Richtig: `==`.',
      },
      {
        term: 'Fehler: `1 / 2` ergibt 0',
        def: 'Ganzzahldivision. Richtig: `1.0 / 2` = 0.5.',
      },
      {
        term: 'Fehler: `printf("%d", 3.5)`',
        def: 'Falscher Spezifizierer: gibt Unsinn aus. Für `double` gehört `%f`.',
      },
      {
        term: 'Fehler: `scanf("%d", n)`',
        def: '`&` vergessen: scanf bekommt den Wert statt der Adresse → Absturz oder Unsinn. Richtig: `&n`.',
      },
      {
        term: 'Fehler: `for (i = 0; i <= n; i++)` über ein Array mit n Elementen',
        def: 'Array-Grenze überschritten: `a[n]` gibt es nicht. Richtig: `i < n`.',
      },
      {
        term: 'Fehler: printf ohne `#include <stdio.h>`',
        def: 'printf ist nicht deklariert → Fehler bzw. Warnung beim Übersetzen.',
      },
      {
        term: 'Fehler: Variable lesen, bevor sie einen Wert bekommen hat',
        def: 'Lokale Variable ohne Initialisierung hat einen unbestimmten Wert.',
      },
      {
        term: 'Fehler: `break` im `switch` vergessen',
        def: 'Die Ausführung läuft in den nächsten `case` weiter.',
      },
      {
        term: 'Fehler: Überlauf, obwohl das Ergebnis in eine `long long`-Variable geht',
        def: 'Literale ohne Suffix sind `int` bzw. `unsigned int` → gerechnet wird vorher in 32 Bit. Abhilfe: Suffix `LL`.',
        ex: 'long long a = 0x75b2d0a5 + 0xfc892401;     // Überlauf\nlong long c = 0x75b2d0a5LL + 0xfc892401LL; // 0x1723bf4a6',
      },
      {
        term: 'Fehler: `long a = 1.5;`',
        def: 'Ganzzahltyp für eine Kommazahl: gespeichert wird 1.',
      },
      {
        term: 'Fehler: `_BitInt`-Variable direkt an printf übergeben',
        def: 'printf hat keinen Spezifizierer dafür und es gibt keine Integer Promotion → vorher casten, z. B. `(int) b`.',
      },
      {
        term: 'Fehler: `printf("%s", \'a\')`',
        def: '`%s` erwartet die Adresse eines Strings; ein Zeichen führt zum Absturz. Für ein Zeichen: `%c`.',
      },
      {
        term: 'Token',
        def: 'Kleinste bedeutungstragende Einheit des Quelltexts, z. B. Schlüsselwort, Identifier, Zahl, Operator, `;`. Der Lexer zerlegt den Quelltext in Token.',
        ex: 'int a = 7-6/3;\n// int | a | = | 7 | - | 6 | / | 3 | ;',
        calc: 'Quelltext in Token zerlegen:\n- von links nach rechts lesen\n- Schlüsselwörter und Identifier: zusammenhängende Buchstaben/Ziffern/`_`\n- Zahlen: zusammenhängende Ziffern\n- Operatoren und Satzzeichen (`=`, `-`, `;`, `(`) einzeln\n- Leerzeichen und Kommentare trennen nur, sind selbst kein Token',
      },
      {
        term: 'Schlüsselwort vs. Identifier',
        def: '- **Schlüsselwort:** reserviertes Wort der Sprache, z. B. `int`, `void`, `return`, `if`, `while`\n- **Identifier:** selbst gewählter Name für Variable oder Funktion; beginnt mit Buchstabe oder `_`, danach auch Ziffern; Groß-/Kleinschreibung zählt',
        ex: 'int summe_2 = 0;   // int: Schlüsselwort\n                   // summe_2: Identifier\nint 2summe;        // Fehler: beginnt mit Ziffer',
      },
      {
        term: 'Abstrakter Syntax-Baum (AST)',
        def: 'Der Parser setzt die Token nach den Syntaxregeln zu einem Baum zusammen:\n- Wurzel oben, Blätter unten (Literale, Variablen)\n- zeigt, welche Operation auf welche Operanden wirkt',
        ex: 'int a = 7-6/3;\n\nVarDecl a\n└─ -\n   ├─ 7\n   └─ /\n      ├─ 6\n      └─ 3',
      },
      {
        term: 'Produktionsregel',
        def: 'Form, in der der C-Standard die Syntax festlegt: Ein Element wird aus anderen Elementen aufgebaut (auch rekursiv).',
        ex: 'multiplicative-expression:\n    cast-expression\n    multiplicative-expression * cast-expression\n    multiplicative-expression / cast-expression\n    multiplicative-expression % cast-expression',
      },
      {
        term: 'Semantische Analyse',
        def: 'Prüft nach dem Parsen, ob der Syntax-Baum nach den Sprachregeln Sinn ergibt, und annotiert jeden Knoten mit seinem Datentyp.\n- sinnvoll: zwei `int` addieren\n- Fehler: Zahl zu einer Zeichenkette addieren',
      },
    ],
  },
];
