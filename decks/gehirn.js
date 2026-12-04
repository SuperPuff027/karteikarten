/* Lernset Gehirn – Anatomie im Medianschnitt (Sagittalschnitt).
 * Begriffe aus der Schemazeichnung „Gehirn, Medianschnitt“ (Cortex bis Rückenmark).
 * Format wie in decks.js: def = Lage + Funktion, more = Vertiefung.
 */
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: 'gehirn-anatomie',
  name: 'Gehirn',
  color: 'sage',
  description: 'Anatomie im Medianschnitt: Großhirn, Kommissuren, Zwischenhirn, Hirnstamm, Kleinhirn, Rückenmark – je Lage und Funktion.',
  cards: [
    { chapter: '1 Großhirn' },
    {
      term: 'Cortex',
      def: 'Großhirnrinde (Cortex cerebri): äußere Schicht aus grauer Substanz (Nervenzellkörper), ca. 2–4 mm dick, stark gefaltet in Windungen (Gyri) und Furchen (Sulci).\n- **Lage:** außen, überzieht beide Hemisphären\n- **Funktion:** bewusste Wahrnehmung, Willkürmotorik, Sprache, Denken, Gedächtnis',
      more: 'Gliederung in Lappen:\n- **Frontallappen:** Willkürmotorik (Gyrus praecentralis), Planung, Handlungssteuerung, Broca-Areal (Sprachproduktion)\n- **Parietallappen:** Körperwahrnehmung (Gyrus postcentralis), räumliche Orientierung\n- **Temporallappen:** Hören, Wernicke-Areal (Sprachverständnis), Gedächtnis (Hippocampus an der Innenseite)\n- **Okzipitallappen:** Sehen (primäre Sehrinde)\n\nDer Neocortex ist aus 6 Zellschichten aufgebaut.',
      moreLabel: 'Lappen',
    },
    {
      term: 'Gyrus cinguli',
      def: 'Gürtelwindung: Windung an der Innenseite der Hemisphäre, die bogenförmig über dem Corpus callosum verläuft.\n- **Lage:** direkt oberhalb des Balkens, getrennt durch den Sulcus corporis callosi\n- **Funktion:** Teil des limbischen Systems – Emotionen, Motivation, Schmerzbewertung, Gedächtnis',
    },

    { chapter: '2 Faserbahnen (Kommissuren)' },
    {
      term: 'Corpus callosum',
      def: 'Balken: größte Kommissur des Gehirns – eine Platte aus weißer Substanz (ca. 200 Mio. Nervenfasern), die die beiden Großhirnhälften verbindet.\n- **Lage:** in der Tiefe zwischen den Hemisphären, im Medianschnitt als breiter, nach vorn umgebogener Bogen\n- **Funktion:** Informationsaustausch zwischen linker und rechter Hemisphäre',
      more: 'Abschnitte von vorn nach hinten:\n- **Rostrum** (Schnabel)\n- **Genu** (Knie)\n- **Truncus** (Stamm)\n- **Splenium** (verdicktes hinteres Ende)\n\nNach Durchtrennung (Kallosotomie, früher bei schwerer Epilepsie) entsteht das **Split-Brain-Syndrom**: Informationen, die nur eine Hemisphäre erreichen, stehen der anderen nicht zur Verfügung.',
      moreLabel: 'Aufbau',
    },
    {
      term: 'Fornix',
      def: 'Gewölbe: bogenförmiges Faserbündel, die wichtigste Ausgangsbahn des Hippocampus.\n- **Lage:** unterhalb des Corpus callosum, zieht bogenförmig nach vorn-unten zu den Corpora mamillaria\n- **Funktion:** verbindet Hippocampus mit Corpus mamillare (und Septum) → Teil des Papez-Kreises, wichtig für das Gedächtnis',
    },
    {
      term: 'Commissura anterior',
      def: 'Vordere Kommissur: kleines, quer verlaufendes Faserbündel.\n- **Lage:** in der vorderen Wand des 3. Ventrikels, vor den Säulen des Fornix\n- **Funktion:** verbindet beide Hemisphären, v. a. Temporallappen und Riechhirn (olfaktorische Anteile)',
    },

    { chapter: '3 Zwischenhirn' },
    {
      term: 'Thalamus',
      def: 'Größter Teil des Zwischenhirns (Diencephalon), paarig angelegt.\n- **Lage:** beidseits des 3. Ventrikels, oberhalb des Hypothalamus\n- **Funktion:** Umschaltstation für fast alle sensorischen Bahnen auf dem Weg zum Cortex (Ausnahme: Riechbahn) – Filter, „Tor zum Bewusstsein“; auch Verschaltung motorischer Schleifen (Basalganglien, Kleinhirn)',
    },
    {
      term: 'Adhaesio interthalamica',
      def: 'Massa intermedia: Gewebebrücke aus grauer Substanz zwischen rechtem und linkem Thalamus.\n- **Lage:** quer durch den 3. Ventrikel\n- **Funktion:** keine wesentliche bekannt; fehlt bei einem Teil der Menschen ohne Krankheitswert',
    },
    {
      term: 'Hypothalamus',
      def: 'Unterster Teil des Zwischenhirns; oberstes Steuerzentrum des vegetativen Nervensystems und des Hormonsystems.\n- **Lage:** unterhalb des Thalamus, bildet Boden und untere Seitenwände des 3. Ventrikels\n- **Funktion:** Homöostase – Körpertemperatur, Hunger, Durst, Wasserhaushalt, Schlaf-Wach-Rhythmus, Sexualverhalten; steuert die Hypophyse',
      more: 'Verbindung zur Hypophyse:\n- **Adenohypophyse:** Hypothalamus gibt Releasing- und Inhibiting-Hormone (z. B. CRH, TRH, GnRH) über ein Pfortadersystem an den Hypophysenvorderlappen ab\n- **Neurohypophyse:** ADH und Oxytocin werden im Hypothalamus (Nucleus supraopticus, Nucleus paraventricularis) gebildet und in Axonen zum Hinterlappen transportiert\n\nDer **Nucleus suprachiasmaticus** ist der zentrale Taktgeber des Tagesrhythmus.',
      moreLabel: 'Hormonsteuerung',
    },
    {
      term: 'Hypophyse',
      def: 'Hirnanhangsdrüse: zentrale Hormondrüse, über den Hypophysenstiel (Infundibulum) am Hypothalamus aufgehängt.\n- **Lage:** an der Hirnunterseite, im Türkensattel (Sella turcica) des Keilbeins\n- **Funktion:** schüttet Hormone aus, die viele andere Hormondrüsen steuern',
      more: 'Zwei Anteile:\n- **Adenohypophyse (Vorderlappen):** bildet selbst ACTH, TSH, FSH, LH, Wachstumshormon (GH) und Prolaktin\n- **Neurohypophyse (Hinterlappen):** speichert und sezerniert ADH (Wasserrückresorption in der Niere) und Oxytocin (Wehen, Milchejektion) – beide werden im Hypothalamus gebildet',
      moreLabel: 'Hormone',
    },
    {
      term: 'Corpus mamillare',
      def: 'Mamillarkörper: paarige, kugelige Erhebung an der Unterseite des Hypothalamus.\n- **Lage:** hinter dem Hypophysenstiel, Endpunkt des Fornix\n- **Funktion:** Teil des Papez-Kreises (Hippocampus → Fornix → Corpus mamillare → Thalamus → Gyrus cinguli → Hippocampus) – Gedächtnisbildung',
      more: 'Klinik: Beim **Korsakow-Syndrom** (Vitamin-B1-Mangel, häufig bei chronischem Alkoholkonsum) gehen die Corpora mamillaria zugrunde → schwere Störung der Merkfähigkeit, Lücken werden mit Konfabulationen gefüllt.',
      moreLabel: 'Klinik',
    },
    {
      term: 'Glandula pinealis',
      def: 'Zirbeldrüse (Epiphyse): kleine, zapfenförmige Hormondrüse, Teil des Epithalamus.\n- **Lage:** hinten am Dach des 3. Ventrikels, oberhalb der Colliculi superiores\n- **Funktion:** bildet bei Dunkelheit **Melatonin** (aus Serotonin) → Taktgeber für Schlaf-Wach- und Tagesrhythmus',
    },

    { chapter: '4 Hirnstamm' },
    {
      term: 'Hirnstamm',
      def: 'Truncus encephali: Übergang zwischen Großhirn/Zwischenhirn und Rückenmark.\n- **Gliederung:** Mittelhirn, Pons, Medulla oblongata (von oben nach unten)\n- **Funktion:** enthält die Kerne der Hirnnerven III–XII, lebenswichtige Zentren für Atmung und Kreislauf, die Formatio reticularis (Wachheit) und alle auf- und absteigenden Bahnen zwischen Gehirn und Rückenmark',
    },
    {
      term: 'Mittelhirn',
      def: 'Mesencephalon: oberster Abschnitt des Hirnstamms.\n- **Lage:** zwischen Zwischenhirn und Pons; enthält den Aquaeductus mesencephali (Verbindung 3. → 4. Ventrikel)\n- **Funktion:** Seh- und Hörreflexe (Vierhügelplatte), Steuerung der Motorik (Substantia nigra, Nucleus ruber), Kerne der Hirnnerven III und IV (Augenbewegungen)',
      more: 'Gliederung (von hinten nach vorn):\n- **Tectum** (Dach) = Vierhügelplatte mit Colliculi superiores und inferiores\n- **Tegmentum** (Haube) mit Nucleus ruber und Hirnnervenkernen\n- **Crura cerebri** (Hirnschenkel) mit absteigenden Bahnen, dazwischen die Substantia nigra\n\nKlinik: Untergang der dopaminergen Neurone der Substantia nigra → **Morbus Parkinson**.',
      moreLabel: 'Aufbau',
    },
    {
      term: 'Colliculus superior',
      def: 'Oberer Hügel der Vierhügelplatte (paarig).\n- **Lage:** Dach (Tectum) des Mittelhirns, oben-hinten, unterhalb der Glandula pinealis\n- **Funktion:** Teil des Sehsystems – Reflexzentrum für Blick- und Kopfbewegungen zu visuellen Reizen (Ausrichten der Augen auf ein auftauchendes Objekt)',
    },
    {
      term: 'Colliculus inferior',
      def: 'Unterer Hügel der Vierhügelplatte (paarig).\n- **Lage:** Dach (Tectum) des Mittelhirns, unterhalb der Colliculi superiores\n- **Funktion:** Station der Hörbahn – leitet über das Corpus geniculatum mediale (Thalamus) zur Hörrinde weiter; Schallortung, akustische Reflexe (Zuwenden zu einem Geräusch)',
    },
    {
      term: 'Pons',
      def: 'Brücke: vorgewölbter mittlerer Abschnitt des Hirnstamms.\n- **Lage:** zwischen Mittelhirn und Medulla oblongata, vor dem Kleinhirn\n- **Funktion:** Umschaltung von Bahnen der Großhirnrinde auf das Kleinhirn (Brückenkerne → mittlerer Kleinhirnstiel); Kerne der Hirnnerven V–VIII; beteiligt an der Atemregulation',
    },
    {
      term: 'Medulla oblongata',
      def: 'Verlängertes Mark: unterster Abschnitt des Hirnstamms.\n- **Lage:** zwischen Pons und Rückenmark; geht auf Höhe des Foramen magnum ins Rückenmark über\n- **Funktion:** lebenswichtige Zentren für **Atmung** und **Kreislauf**; Schutzreflexe (Schlucken, Husten, Niesen, Erbrechen); Kerne der Hirnnerven IX–XII; hier kreuzt die Pyramidenbahn (Pyramidenkreuzung) auf die Gegenseite',
    },

    { chapter: '5 Kleinhirn und Rückenmark' },
    {
      term: 'Kleinhirn',
      def: 'Cerebellum: zweitgrößter Hirnteil, mit feinen, parallelen Windungen (Folia).\n- **Lage:** in der hinteren Schädelgrube, hinter Pons und Medulla oblongata, bildet das Dach des 4. Ventrikels; über drei Kleinhirnstiele mit dem Hirnstamm verbunden\n- **Funktion:** Koordination und Feinabstimmung der Bewegungen, Gleichgewicht, Muskeltonus, motorisches Lernen',
      more: 'Im Medianschnitt zeigt die weiße Substanz ein baumartiges Muster: **Arbor vitae** („Lebensbaum“).\n\nKlinik – Schädigung führt zu Störungen auf derselben Körperseite:\n- **Ataxie** (unkoordinierte Bewegungen, breitbeiniger, schwankender Gang)\n- **Intentionstremor** (Zittern, das bei Annäherung an ein Ziel zunimmt)\n- **Dysmetrie** (Bewegungen schießen über das Ziel hinaus)',
      moreLabel: 'Aufbau und Klinik',
    },
    {
      term: 'Rückenmark',
      def: 'Medulla spinalis: Teil des Zentralnervensystems im Wirbelkanal.\n- **Lage:** schließt am Foramen magnum an die Medulla oblongata an, endet beim Erwachsenen etwa auf Höhe des 1./2. Lendenwirbels (Conus medullaris)\n- **Funktion:** leitet Signale zwischen Gehirn und Körper; Schaltzentrum für Reflexe (z. B. Kniesehnenreflex)',
      more: 'Aufbau im Querschnitt:\n- **graue Substanz** innen (schmetterlingsförmig): Vorderhorn (motorisch), Hinterhorn (sensibel), Seitenhorn (vegetativ, nur in Teilen)\n- **weiße Substanz** außen: auf- und absteigende Bahnen\n\n31 Segmente mit je einem Spinalnervenpaar: 8 zervikal, 12 thorakal, 5 lumbal, 5 sakral, 1 kokzygeal.',
      moreLabel: 'Aufbau',
    },
  ],
});
