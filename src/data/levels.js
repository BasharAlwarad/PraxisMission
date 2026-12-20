// Lerninhalte der 8 Level.
// Begriffe und Definitionen orientieren sich an den Unterrichtsmaterialien (LF4):
// „Güter als Mittel der Bedürfnisbefriedigung“, „Gesundheit – (k)ein Gut wie jedes andere?!“ und der Fachwörter-Liste.
//
// Übungstypen:
//   assign  – Aussagen einer Kategorie zuordnen (Kategorien pro Übung oder pro Aufgabe)
//   order   – Elemente in die richtige Reihenfolge bringen
//   budget  – Budget-Challenge (Maximalprinzip)
//   circuit – Klickbarer Wirtschaftskreislauf (Erkunden)
//   mc      – Multiple Choice / Fallbeispiele mit Musterbegründung

export const LEVELS = [
  // ───────────────────────────────── LEVEL 1
  {
    id: 1,
    title: 'Der erste Patient',
    topic: 'Bedürfnis, Bedarf und Nachfrage',
    color: 'rosa',
    icon: 'target',
    story: {
      speaker: 'Begüm',
      text: 'Unser erster Patient ist Herr Yilmaz. Er hat seit Wochen Rückenschmerzen. Aber wann wird aus seinem Wunsch eigentlich ein Termin bei uns?',
    },
    intro:
      'Bevor Begüm und Irem ihre Praxis eröffnen, müssen sie verstehen, warum Menschen überhaupt zu ihnen kommen. Am Anfang steht immer ein Bedürfnis.',
    terms: [
      {
        term: 'Bedürfnis',
        def: 'Ein Gefühl des Mangels, verbunden mit dem Wunsch, diesen Mangel zu beseitigen.',
        example: 'Herr Yilmaz hat Rückenschmerzen und wünscht sich, wieder schmerzfrei zu sein.',
      },
      {
        term: 'Kaufkraft',
        def: 'Die finanziellen Mittel, mit denen eine Person Güter kaufen kann.',
        example: 'Herr Yilmaz hat ein Einkommen und ist krankenversichert.',
      },
      {
        term: 'Bedarf',
        def: 'Der Teil der Bedürfnisse, der mit vorhandener Kaufkraft befriedigt werden kann. Bedürfnis + Kaufkraft = Bedarf.',
        example: 'Herr Yilmaz kann sich die Behandlung leisten, z. B. mit einem Rezept seiner Ärztin.',
      },
      {
        term: 'Nachfrage',
        def: 'Der Bedarf, der am Markt wirksam wird: Man kauft das Gut oder die Leistung tatsächlich.',
        example: 'Herr Yilmaz bucht einen Termin bei Begüm und Irem.',
      },
      {
        term: 'Knappheit',
        def: 'Die verfügbaren Mittel (Geld, Zeit, Güter) reichen nicht aus, um alle Bedürfnisse zu befriedigen.',
        example: 'Die Praxis hat 40 Termine pro Woche, aber 60 Patienten möchten einen Termin.',
      },
    ],
    merksatz: 'Bedürfnis → + Kaufkraft → Bedarf → Kauf am Markt → Nachfrage',
    examples: [
      { title: 'Nur ein Bedürfnis', text: 'Lisa wünscht sich eine Massage, hat aber diesen Monat kein Geld übrig. Es bleibt beim Bedürfnis.' },
      { title: 'Bedarf', text: 'Ein Sportler möchte Kinesio-Tape und hat genug Geld dafür. Er hat einen Bedarf, kauft aber noch nicht.' },
      { title: 'Nachfrage', text: 'Er geht in die Apotheke und kauft das Tape. Jetzt wird der Bedarf zur Nachfrage.' },
    ],
    exercises: [
      {
        type: 'assign',
        title: 'Bedürfnis, Bedarf oder Nachfrage?',
        prompt: 'Ordne jede Situation dem passenden Begriff zu.',
        categories: ['Bedürfnis', 'Bedarf', 'Nachfrage'],
        items: [
          { text: 'Herr Yilmaz hat Rückenschmerzen und wünscht sich, dass sie verschwinden.', answer: 'Bedürfnis', why: 'Es gibt nur den Mangel und den Wunsch – von Geld oder Kauf ist keine Rede.' },
          { text: 'Herr Yilmaz hat ein Rezept und kann sich die Physiotherapie leisten.', answer: 'Bedarf', why: 'Das Bedürfnis ist jetzt mit Kaufkraft verbunden.' },
          { text: 'Herr Yilmaz ruft in der Praxis an und bucht einen Termin.', answer: 'Nachfrage', why: 'Der Bedarf wird am Markt wirksam: Er fragt die Leistung tatsächlich nach.' },
          { text: 'Lisa möchte gern eine Massage, hat aber kein Geld dafür.', answer: 'Bedürfnis', why: 'Ohne Kaufkraft bleibt es ein Bedürfnis.' },
          { text: 'Ein Sportler hat 20 € für Kinesio-Tape eingeplant.', answer: 'Bedarf', why: 'Bedürfnis + Kaufkraft, aber noch kein Kauf.' },
          { text: 'Der Sportler kauft das Tape in der Apotheke.', answer: 'Nachfrage', why: 'Der Kauf macht den Bedarf zur Nachfrage.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 2
  {
    id: 2,
    title: 'Was brauchen Menschen?',
    topic: 'Bedürfnisarten',
    color: 'lila',
    icon: 'users',
    story: {
      speaker: 'Irem',
      text: 'Unsere Patienten haben ganz unterschiedliche Bedürfnisse. Lass sie uns sortieren – dann wissen wir, was wir anbieten sollten!',
    },
    intro:
      'Bedürfnisse kann man nach verschiedenen Merkmalen einteilen: nach der Dringlichkeit, nach dem Träger, nach dem Gegenstand und danach, ob sie bewusst sind.',
    terms: [
      { term: 'Existenzbedürfnisse', def: 'Lebensnotwendige Bedürfnisse, die zum Überleben befriedigt werden müssen (Primärbedürfnisse).', example: 'Essen, Trinken, Schlafen, Kleidung, Wohnung.' },
      { term: 'Kulturbedürfnisse', def: 'Bedürfnisse, die durch Kultur und Gesellschaft geprägt sind (Sekundärbedürfnisse).', example: 'Bücher, Kino, ein Handy, Urlaub.' },
      { term: 'Luxusbedürfnisse', def: 'Entbehrliche Bedürfnisse, die den Lebensstandard deutlich erhöhen (Sekundärbedürfnisse).', example: 'Designer-Handtasche, Sportwagen, Luxusreise.' },
      { term: 'Primärbedürfnisse', def: 'Andere Bezeichnung für die lebensnotwendigen Existenzbedürfnisse.', example: 'Hunger und Durst stillen.' },
      { term: 'Sekundärbedürfnisse', def: 'Bedürfnisse, die über das Lebensnotwendige hinausgehen: Kultur- und Luxusbedürfnisse.', example: 'Ein Fitnessstudio-Abo.' },
      { term: 'Individualbedürfnisse', def: 'Bedürfnisse einzelner Personen, die sie selbst befriedigen können.', example: 'Eine neue Laufjacke für mich.' },
      { term: 'Kollektivbedürfnisse', def: 'Bedürfnisse, die aus dem Zusammenleben in der Gesellschaft entstehen und meist gemeinsam befriedigt werden.', example: 'Krankenhäuser, Schulen, Straßen, Polizei.' },
      { term: 'Materielle Bedürfnisse', def: 'Bedürfnisse nach greifbaren Gegenständen.', example: 'Ein neues Smartphone.' },
      { term: 'Immaterielle Bedürfnisse', def: 'Bedürfnisse nach nicht greifbaren Dingen.', example: 'Anerkennung, Liebe, Sicherheit, Bildung.' },
      { term: 'Akute Bedürfnisse', def: 'Bedürfnisse, die bewusst wahrgenommen werden.', example: 'Ich habe jetzt Durst.' },
      { term: 'Latente Bedürfnisse', def: 'Unbewusste Bedürfnisse, die z. B. durch Werbung geweckt werden.', example: 'Nach einem Werbespot will ich plötzlich eine Massagepistole.' },
    ],
    note: 'Die Grenzen zwischen Existenz-, Kultur- und Luxusbedürfnissen sind fließend: Was für die eine Person Luxus ist, ist für die andere Kultur – und das ändert sich auch mit der Zeit (früher war ein Handy Luxus).',
    examples: [
      { title: 'Patientin mit Bandscheibenvorfall', text: 'Sie hat starke Schmerzen und braucht Hilfe – ein akutes, individuelles und immaterielles Bedürfnis (Gesundheit).' },
      { title: 'Rückenkurs für die Stadt', text: 'Viele Menschen in Hannover sollen gesund bleiben – ein Kollektivbedürfnis.' },
    ],
    exercises: [
      {
        type: 'assign',
        title: 'Bedürfniskarten sortieren',
        prompt: 'Jede Karte hat eigene Antwortmöglichkeiten. Wähle das passende Merkmal.',
        items: [
          { text: 'Essen und Trinken', categories: ['Existenzbedürfnis', 'Kulturbedürfnis', 'Luxusbedürfnis'], answer: 'Existenzbedürfnis', why: 'Ohne Essen und Trinken kann man nicht überleben.' },
          { text: 'Ein Kinobesuch mit Freunden', categories: ['Existenzbedürfnis', 'Kulturbedürfnis', 'Luxusbedürfnis'], answer: 'Kulturbedürfnis', why: 'Nicht lebensnotwendig, aber durch Kultur und Gesellschaft geprägt.' },
          { text: 'Eine Designer-Handtasche für 2.000 €', categories: ['Existenzbedürfnis', 'Kulturbedürfnis', 'Luxusbedürfnis'], answer: 'Luxusbedürfnis', why: 'Entbehrlich und erhöht den Lebensstandard deutlich.' },
          { text: 'Eine neue Laufjacke für mich', categories: ['Individualbedürfnis', 'Kollektivbedürfnis'], answer: 'Individualbedürfnis', why: 'Eine einzelne Person befriedigt es selbst.' },
          { text: 'Ein gutes Krankenhausnetz in Hannover', categories: ['Individualbedürfnis', 'Kollektivbedürfnis'], answer: 'Kollektivbedürfnis', why: 'Entsteht aus dem Zusammenleben und wird gemeinsam befriedigt.' },
          { text: 'Ein neues Smartphone', categories: ['Materielles Bedürfnis', 'Immaterielles Bedürfnis'], answer: 'Materielles Bedürfnis', why: 'Ein greifbarer Gegenstand.' },
          { text: 'Anerkennung im Team', categories: ['Materielles Bedürfnis', 'Immaterielles Bedürfnis'], answer: 'Immaterielles Bedürfnis', why: 'Anerkennung kann man nicht anfassen.' },
          { text: 'Ich habe Durst und will sofort etwas trinken.', categories: ['Akutes Bedürfnis', 'Latentes Bedürfnis'], answer: 'Akutes Bedürfnis', why: 'Das Bedürfnis wird bewusst wahrgenommen.' },
          { text: 'Nach einer Werbung will ich plötzlich eine Massagepistole.', categories: ['Akutes Bedürfnis', 'Latentes Bedürfnis'], answer: 'Latentes Bedürfnis', why: 'Das Bedürfnis war unbewusst und wurde durch Werbung geweckt.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 3
  {
    id: 3,
    title: 'Die Bedürfnispyramide',
    topic: 'Maslow',
    color: 'blau',
    icon: 'triangle',
    story: {
      speaker: 'Begüm',
      text: 'Der Psychologe Abraham Maslow hat Bedürfnisse in eine Rangfolge gebracht. Erst wenn die unteren Stufen erfüllt sind, werden die oberen wichtig.',
    },
    intro:
      'Maslows Bedürfnispyramide hat fünf Stufen. Unten stehen die Grundbedürfnisse, oben die Selbstverwirklichung.',
    // Stufe 1 = unten
    pyramid: [
      { level: 1, name: 'Physiologische Bedürfnisse', short: 'Hunger, Durst, Schlaf', example: 'Begüm schläft vor der Eröffnung genug und isst regelmäßig.' },
      { level: 2, name: 'Sicherheitsbedürfnisse', short: 'Schutz, Gesundheit, Arbeitsplatz', example: 'Ein unbefristeter Mietvertrag für die Praxisräume.' },
      { level: 3, name: 'Soziale Bedürfnisse', short: 'Freundschaft, Zugehörigkeit', example: 'Ein gemeinsamer Teamabend mit allen Mitarbeitenden.' },
      { level: 4, name: 'Wertschätzung', short: 'Anerkennung, Status', example: 'Patienten loben die Praxis in einer Online-Bewertung.' },
      { level: 5, name: 'Selbstverwirklichung', short: 'Eigene Ziele und Talente', example: 'Irem bildet sich zur Sporttherapeutin weiter, weil es sie erfüllt.' },
    ],
    terms: [
      { term: 'Bedürfnispyramide', def: 'Modell von Abraham Maslow, das Bedürfnisse in fünf aufeinander aufbauende Stufen ordnet.', example: 'Wer hungrig ist, denkt zuerst ans Essen, nicht an Anerkennung.' },
      { term: 'Physiologische Bedürfnisse', def: 'Stufe 1: körperliche Grundbedürfnisse.', example: 'Hunger, Durst, Schlaf.' },
      { term: 'Sicherheitsbedürfnisse', def: 'Stufe 2: Schutz und Sicherheit.', example: 'Gesundheit, Wohnung, sicherer Arbeitsplatz.' },
      { term: 'Soziale Bedürfnisse', def: 'Stufe 3: Zugehörigkeit und Beziehungen.', example: 'Freundschaft, Familie, Team.' },
      { term: 'Wertschätzung', def: 'Stufe 4: Anerkennung durch andere und Selbstachtung.', example: 'Lob, Status, Erfolg.' },
      { term: 'Selbstverwirklichung', def: 'Stufe 5: die eigenen Fähigkeiten und Ziele voll entfalten.', example: 'Eine eigene Praxis gründen.' },
      // Hinweis: Viele Lehrbücher zählen Stufe 1–4 zu den Defizitbedürfnissen. Bei Abweichung im Unterrichtsmaterial hier anpassen.
      { term: 'Defizitbedürfnisse', def: 'Stufe 1–4: Ihr Fehlen wird als Mangel empfunden. Sind sie befriedigt, verlieren sie an Antrieb.', example: 'Wer satt ist, hat keinen Hunger mehr.' },
      { term: 'Wachstumsbedürfnisse', def: 'Stufe 5: Sie können nie ganz befriedigt werden und treiben uns immer weiter an.', example: 'Immer neue Weiterbildungen machen.' },
    ],
    examples: [],
    exercises: [
      {
        type: 'order',
        title: 'Baue die Pyramide',
        prompt: 'Bringe die Stufen in die richtige Reihenfolge – von unten (1) nach oben (5).',
        // richtige Reihenfolge = Reihenfolge in diesem Array
        items: ['Physiologische Bedürfnisse', 'Sicherheitsbedürfnisse', 'Soziale Bedürfnisse', 'Wertschätzung', 'Selbstverwirklichung'],
      },
      {
        type: 'assign',
        title: 'Welche Stufe?',
        prompt: 'Ordne jede Situation aus der Praxis einer Stufe zu.',
        categories: ['Physiologisch', 'Sicherheit', 'Sozial', 'Wertschätzung', 'Selbstverwirklichung'],
        items: [
          { text: 'Begüm schläft vor der Eröffnung genug und isst regelmäßig.', answer: 'Physiologisch', why: 'Schlaf und Essen sind körperliche Grundbedürfnisse.' },
          { text: 'Ein unbefristeter Mietvertrag für die Praxisräume.', answer: 'Sicherheit', why: 'Der Vertrag gibt Planungssicherheit.' },
          { text: 'Ein gemeinsamer Teamabend mit allen Mitarbeitenden.', answer: 'Sozial', why: 'Es geht um Zugehörigkeit und Gemeinschaft.' },
          { text: 'Patienten loben die Praxis in einer Online-Bewertung.', answer: 'Wertschätzung', why: 'Anerkennung von außen.' },
          { text: 'Irem bildet sich zur Sporttherapeutin weiter, weil es sie erfüllt.', answer: 'Selbstverwirklichung', why: 'Sie entfaltet ihre eigenen Talente und Ziele.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 4
  {
    id: 4,
    title: 'Die Praxis ausstatten',
    topic: 'Güter und Güterarten',
    color: 'rosa',
    icon: 'box',
    story: {
      speaker: 'Irem',
      text: 'Liegen, Desinfektionsmittel, ein Computer … wir brauchen so viel! Aber welche Güter sind das eigentlich genau?',
    },
    intro:
      'Güter sind Mittel zur Befriedigung von Bedürfnissen: Bedürfnis → Gut → Bedürfnisbefriedigung (z. B. Hunger → Brot → satt). Man kann Güter nach vielen Merkmalen unterscheiden.',
    terms: [
      { term: 'Güter', def: 'Mittel zur Befriedigung von Bedürfnissen.', example: 'Hunger → Brot → Hunger wird gestillt.' },
      { term: 'Freie Güter', def: 'Güter, die in ausreichender Menge vorhanden und normalerweise kostenlos nutzbar sind.', example: 'Luft, Sand, Meerwasser.' },
      { term: 'Wirtschaftliche Güter', def: 'Knappe Güter, die nur begrenzt vorhanden sind, hergestellt werden müssen und einen Preis haben. Auch: ökonomische Güter.', example: 'Therapieliege, Medikamente, Kleidung.' },
      { term: 'Materielle Güter', def: 'Körperliche, greifbare Güter (Sachgüter).', example: 'Computer, Therapieliege, Jacke.' },
      { term: 'Immaterielle Güter', def: 'Nicht greifbare Güter: Dienstleistungen und Rechte.', example: 'Physiotherapie, ein Patent.' },
      { term: 'Sachgüter', def: 'Andere Bezeichnung für materielle Güter.', example: 'Ein Gymnastikball.' },
      { term: 'Dienstleistungen', def: 'Immaterielle Leistungen, die für andere erbracht werden. Sie entstehen meist im Moment der Nutzung.', example: 'Massage, Arztbesuch, Friseurbesuch.' },
      { term: 'Rechte', def: 'Immaterielle Güter wie Eigentums- und Besitzrechte oder Patente.', example: 'Patent auf ein neues Therapiegerät.' },
      { term: 'Konsumgüter', def: 'Güter, die direkt zur Bedürfnisbefriedigung dienen.', example: 'Mineralwasser zum Trinken, Kühlschrank zu Hause.' },
      { term: 'Produktionsgüter', def: 'Güter, die zur Herstellung anderer Güter oder Leistungen dienen.', example: 'Trainingsgeräte in der Praxis, Backofen in der Bäckerei.' },
      { term: 'Gebrauchsgüter', def: 'Güter, die mehrfach und über längere Zeit genutzt werden können.', example: 'Therapieliege, Waschmaschine, Auto.' },
      { term: 'Verbrauchsgüter', def: 'Güter, die bei der Nutzung verbraucht werden.', example: 'Desinfektionsmittel, Massageöl, Benzin.' },
      { term: 'Reproduzierbare Güter', def: 'Güter, die sich durch natürliche Wachstumsprozesse erneuern, wenn man sie verantwortungsvoll nutzt.', example: 'Holz, Fische, Obst, Getreide.' },
      { term: 'Nicht reproduzierbare Güter', def: 'Güter, die nach dem Verbrauch nicht in den Wirtschaftskreislauf zurückkehren.', example: 'Kohle, Erdöl, Benzin.' },
      { term: 'Komplementärgüter', def: 'Güter, die sich gegenseitig ergänzen und meist zusammen genutzt werden.', example: 'Drucker und Druckerpatrone, Massageliege und Liegenauflage.' },
      { term: 'Substitutionsgüter', def: 'Güter, die sich gegenseitig ersetzen können.', example: 'Butter und Margarine, Wärmekissen und Fangopackung.' },
      { term: 'Homogene Güter', def: 'Güter, die der Verbraucher als gleichartig wahrnimmt.', example: 'Mehl eines bestimmten Typs.' },
      { term: 'Heterogene Güter', def: 'Güter, die sich in Qualität oder Beschaffenheit unterscheiden.', example: 'Benzin und Diesel.' },
    ],
    merksatz: 'Gleiches Gut, andere Verwendung: Ein Kühlschrank zu Hause ist ein Konsumgut, in einer Eisdiele ein Produktionsgut. Entscheidend ist der Verwendungszweck!',
    examples: [
      { title: 'Freie Güter können knapp werden', text: 'Durch Umweltbelastung kann aus einem freien Gut ein wirtschaftliches Gut werden – z. B. sauberes Wasser.' },
      { title: 'Komplementär = zusammen', text: 'Ohne Druckerpatrone nützt der Drucker nichts.' },
      { title: 'Substitution = ersetzen', text: 'Statt Butter kann man Margarine kaufen.' },
    ],
    exercises: [
      {
        type: 'assign',
        title: 'Der Güter-Check',
        prompt: 'Begüm und Irem gehen einkaufen. Ordne jedes Gut richtig ein.',
        items: [
          { text: 'Die Atemluft im Behandlungsraum', categories: ['Freies Gut', 'Wirtschaftliches Gut'], answer: 'Freies Gut', why: 'Luft ist unbegrenzt vorhanden und kostenlos.' },
          { text: 'Eine Therapieliege', categories: ['Gebrauchsgut', 'Verbrauchsgut'], answer: 'Gebrauchsgut', why: 'Sie wird jahrelang immer wieder genutzt.' },
          { text: 'Desinfektionsmittel', categories: ['Gebrauchsgut', 'Verbrauchsgut'], answer: 'Verbrauchsgut', why: 'Es wird bei der Nutzung verbraucht.' },
          { text: 'Eine Massage für Frau Weber', categories: ['Sachgut', 'Dienstleistung', 'Recht'], answer: 'Dienstleistung', why: 'Eine immaterielle Leistung für eine andere Person.' },
          { text: 'Ein Patent auf ein neues Therapiegerät', categories: ['Sachgut', 'Dienstleistung', 'Recht'], answer: 'Recht', why: 'Patente sind Rechte und damit immaterielle Güter.' },
          { text: 'Trainingsgeräte, mit denen die Praxis Therapien anbietet', categories: ['Konsumgut', 'Produktionsgut'], answer: 'Produktionsgut', why: 'Sie dienen der Herstellung einer Leistung (der Therapie).' },
          { text: 'Mineralwasser, das Irem zu Hause trinkt', categories: ['Konsumgut', 'Produktionsgut'], answer: 'Konsumgut', why: 'Es befriedigt direkt ein Bedürfnis (Durst).' },
          { text: 'Drucker und Druckerpatrone', categories: ['Komplementärgüter', 'Substitutionsgüter'], answer: 'Komplementärgüter', why: 'Sie ergänzen sich und werden zusammen genutzt.' },
          { text: 'Wärmekissen und Fangopackung', categories: ['Komplementärgüter', 'Substitutionsgüter'], answer: 'Substitutionsgüter', why: 'Beide spenden Wärme und können sich ersetzen.' },
          { text: 'Holz für die Praxismöbel', categories: ['Reproduzierbar', 'Nicht reproduzierbar'], answer: 'Reproduzierbar', why: 'Bäume wachsen bei verantwortungsvoller Nutzung nach.' },
          { text: 'Erdöl für die Heizung', categories: ['Reproduzierbar', 'Nicht reproduzierbar'], answer: 'Nicht reproduzierbar', why: 'Erdöl kann nach dem Verbrauch nicht wiederhergestellt werden.' },
          { text: 'Benzin und Diesel', categories: ['Homogene Güter', 'Heterogene Güter'], answer: 'Heterogene Güter', why: 'Sie unterscheiden sich in ihrer Beschaffenheit.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 5
  {
    id: 5,
    title: 'Die Budget-Challenge',
    topic: 'Ökonomisches Prinzip',
    color: 'gruen',
    icon: 'wallet',
    story: {
      speaker: 'Begüm',
      text: 'Wir haben 5.000 € für die Ausstattung. Das reicht nicht für alles. Wir müssen wirtschaftlich entscheiden!',
    },
    intro:
      'Weil Güter knapp sind, müssen Menschen und Unternehmen wirtschaften: Sie setzen ihre Mittel planvoll ein. Dabei hilft das ökonomische Prinzip.',
    terms: [
      { term: 'Wirtschaften', def: 'Planvolle Beschaffung und Verwendung knapper Güter, um Bedürfnisse möglichst gut zu befriedigen.', example: 'Begüm und Irem planen, welche Geräte sie kaufen.' },
      { term: 'Ökonomisches Prinzip', def: 'Ein möglichst günstiges Verhältnis zwischen Mitteleinsatz (Input) und Ergebnis (Output) erreichen. Es tritt als Minimal- oder Maximalprinzip auf.', example: 'Nicht verschwenden, sondern klug einsetzen.' },
      { term: 'Minimalprinzip', def: 'Ein vorgegebenes Ziel (Output) mit möglichst geringem Mitteleinsatz (Input) erreichen.', example: 'Eine bestimmte Therapieliege beim günstigsten Anbieter kaufen.' },
      { term: 'Maximalprinzip', def: 'Mit vorgegebenen Mitteln (Input) ein möglichst großes Ergebnis (Output) erzielen.', example: 'Mit 5.000 € eine möglichst gut ausgestattete Praxis einrichten.' },
      { term: 'Input', def: 'Die eingesetzten Mittel, z. B. Geld, Zeit, Material, Arbeitskraft.', example: '5.000 € Budget.' },
      { term: 'Output', def: 'Das erzielte Ergebnis.', example: 'Eine fertig eingerichtete Praxis.' },
      { term: 'Ressourcen', def: 'Die verfügbaren Mittel zur Leistungserbringung.', example: 'Geld, Personal, Räume, Zeit, Geräte.' },
    ],
    note: 'Achtung Falle: „Mit möglichst wenig Mitteln möglichst viel erreichen“ ist KEIN ökonomisches Prinzip – das ist unmöglich, weil Input und Output nicht gleichzeitig optimiert werden können.',
    examples: [
      { title: 'Minimalprinzip', text: 'Ziel: 20 Gymnastikbälle. Irem vergleicht drei Shops und kauft beim günstigsten.' },
      { title: 'Maximalprinzip', text: 'Budget: 300 € für Kleingeräte. Begüm kauft damit so viele sinnvolle Geräte wie möglich.' },
    ],
    exercises: [
      {
        type: 'budget',
        title: 'Die 5.000-€-Challenge',
        prompt: 'Wähle die Ausstattung. Pflicht-Geräte müssen dabei sein. Bleib im Budget und hol den größten Nutzen heraus (Maximalprinzip)!',
        budget: 5000,
        items: [
          { id: 'liege', name: 'Therapieliege', price: 1800, value: 0, required: true, good: 'Gebrauchsgut' },
          { id: 'pc', name: 'Computer mit Terminsoftware', price: 750, value: 0, required: true, good: 'Gebrauchsgut' },
          { id: 'material', name: 'Verbrauchsmaterial (Öl, Tape, Desinfektion)', price: 450, value: 0, required: true, good: 'Verbrauchsgut' },
          { id: 'training', name: 'Trainingsgeräte', price: 1200, value: 8, good: 'Produktionsgut' },
          { id: 'moebel', name: 'Möbel fürs Wartezimmer', price: 950, value: 6, good: 'Gebrauchsgut' },
          { id: 'fango', name: 'Fango-Wärmegerät', price: 900, value: 5, good: 'Gebrauchsgut' },
          { id: 'massage', name: 'Massagepistole', price: 300, value: 3, good: 'Gebrauchsgut' },
          { id: 'deko', name: 'Pflanzen & Deko', price: 250, value: 2, good: 'Gebrauchsgut' },
        ],
      },
      {
        type: 'mc',
        title: 'Minimal- oder Maximalprinzip?',
        questions: [
          { q: 'Begüm will eine ganz bestimmte Therapieliege kaufen und sucht den günstigsten Anbieter.', options: ['Minimalprinzip', 'Maximalprinzip', 'Kein ökonomisches Prinzip'], answer: 0, why: 'Das Ziel (diese Liege) steht fest, der Mitteleinsatz soll möglichst gering sein.' },
          { q: 'Mit 2.000 € wollen Begüm und Irem möglichst viele sinnvolle Trainingsgeräte kaufen.', options: ['Minimalprinzip', 'Maximalprinzip', 'Kein ökonomisches Prinzip'], answer: 1, why: 'Die Mittel (2.000 €) stehen fest, das Ergebnis soll möglichst groß sein.' },
          { q: '„Wir wollen mit möglichst wenig Geld die bestmögliche Praxis Hannovers bauen.“', options: ['Minimalprinzip', 'Maximalprinzip', 'Kein ökonomisches Prinzip'], answer: 2, why: 'Input und Output können nicht gleichzeitig optimiert werden – das ist unmöglich.' },
          { q: 'Was ist bei der Budget-Challenge der Input?', options: ['Die eingerichtete Praxis', 'Das Budget von 5.000 €', 'Der Nutzen der Geräte'], answer: 1, why: 'Input = eingesetzte Mittel. Die fertige Praxis ist der Output.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 6
  {
    id: 6,
    title: 'Wohin fließt das Geld?',
    topic: 'Wirtschaftskreislauf',
    color: 'blau',
    icon: 'refresh',
    story: {
      speaker: 'Irem',
      text: 'Patienten bezahlen uns, wir zahlen Gehälter, Steuern und den Kredit. Unsere Praxis ist mit der ganzen Wirtschaft verbunden!',
    },
    intro:
      'Der Wirtschaftskreislauf ist ein Modell. Er zeigt, wie Geld und Güter zwischen den Wirtschaftssektoren fließen. Jedem Güterstrom steht ein Geldstrom in Gegenrichtung gegenüber.',
    terms: [
      { term: 'Wirtschaftskreislauf', def: 'Modell, das die Geld- und Güterströme zwischen den Wirtschaftssektoren vereinfacht darstellt.', example: 'Patient zahlt – Praxis behandelt.' },
      { term: 'Geldstrom', def: 'Fluss von Geld zwischen den Sektoren.', example: 'Lohn, Konsumausgaben, Steuern.' },
      { term: 'Güterstrom', def: 'Fluss von Gütern, Dienstleistungen und Arbeitsleistung zwischen den Sektoren.', example: 'Behandlung, Arbeitskraft.' },
      { term: 'Private Haushalte', def: 'Sektor der Verbraucher. Sie bieten Arbeitskraft an und konsumieren Güter.', example: 'Die Familie von Herrn Yilmaz.' },
      { term: 'Unternehmen', def: 'Sektor, der Güter und Dienstleistungen herstellt und anbietet.', example: 'Die Physiotherapiepraxis von Begüm und Irem.' },
      { term: 'Staat', def: 'Sektor aus Bund, Ländern und Gemeinden. Er erhebt Steuern und erbringt öffentliche Leistungen.', example: 'Finanzamt, Stadt Hannover.' },
      { term: 'Banken', def: 'Sektor, der Ersparnisse sammelt und Kredite vergibt (Kapitalsammelstellen).', example: 'Die Bank, die den Gründungskredit gibt.' },
      { term: 'Ausland', def: 'Sektor aller Wirtschaftsteilnehmer außerhalb des eigenen Landes.', example: 'Ein Gerätehersteller in Italien.' },
      { term: 'Einfacher Wirtschaftskreislauf', def: 'Modell mit nur zwei Sektoren: private Haushalte und Unternehmen.', example: 'Arbeit gegen Lohn, Konsum gegen Güter.' },
      { term: 'Erweiterter Wirtschaftskreislauf', def: 'Der einfache Kreislauf ergänzt um Staat und Banken.', example: 'Mit Steuern, Subventionen, Sparen und Krediten.' },
      { term: 'Vollständiger Wirtschaftskreislauf', def: 'Modell mit allen fünf Sektoren: Haushalte, Unternehmen, Staat, Banken und Ausland.', example: 'Mit Import und Export.' },
      { term: 'Arbeitsleistung', def: 'Haushalte stellen Unternehmen ihre Arbeitskraft zur Verfügung (Güterstrom).', example: 'Eine Physiotherapeutin arbeitet in der Praxis.' },
      { term: 'Einkommen', def: 'Lohn bzw. Gehalt, das Haushalte für ihre Arbeitsleistung erhalten (Geldstrom).', example: 'Monatsgehalt der Angestellten.' },
      { term: 'Konsumausgaben', def: 'Geld, das Haushalte für Güter und Dienstleistungen ausgeben.', example: 'Eine Patientin zahlt für eine Massage.' },
      { term: 'Steuern', def: 'Zahlungen an den Staat ohne direkte Gegenleistung.', example: 'Einkommensteuer, Umsatzsteuer.' },
      { term: 'Transferzahlungen', def: 'Zahlungen des Staates an private Haushalte ohne direkte Gegenleistung.', example: 'Kindergeld, Bürgergeld, BAföG.' },
      { term: 'Subventionen', def: 'Zahlungen oder Förderungen des Staates an Unternehmen.', example: 'Ein Gründungszuschuss für die Praxis.' },
      { term: 'Sparen', def: 'Der Teil des Einkommens, der nicht ausgegeben, sondern zur Bank gebracht wird.', example: '100 € pro Monat auf das Sparkonto.' },
      { term: 'Kredite', def: 'Geld, das Banken an Haushalte oder Unternehmen verleihen.', example: 'Die Bank leiht der Praxis 20.000 €.' },
      { term: 'Investitionen', def: 'Ausgaben von Unternehmen für Produktionsgüter, die langfristig genutzt werden.', example: 'Kauf neuer Trainingsgeräte.' },
      { term: 'Zinsen', def: 'Preis für geliehenes Geld bzw. Ertrag für gespartes Geld.', example: 'Monatliche Zinszahlung für den Kredit.' },
      { term: 'Import', def: 'Einfuhr von Gütern aus dem Ausland.', example: 'Die Praxis kauft eine Liege aus Italien.' },
      { term: 'Export', def: 'Ausfuhr von Gütern ins Ausland.', example: 'Ein Hersteller aus Hannover verkauft Geräte nach Österreich.' },
    ],
    // Pfeile des klickbaren Kreislaufs
    flows: [
      { from: 'haushalte', to: 'unternehmen', label: 'Konsumausgaben', kind: 'geld', text: 'Haushalte bezahlen Güter und Dienstleistungen – z. B. eine Patientin zahlt für ihre Behandlung.' },
      { from: 'unternehmen', to: 'haushalte', label: 'Güter & Dienstleistungen', kind: 'gut', text: 'Unternehmen liefern Güter und Leistungen – die Praxis behandelt ihre Patienten.' },
      { from: 'haushalte', to: 'unternehmen', label: 'Arbeitsleistung', kind: 'gut', text: 'Haushalte stellen ihre Arbeitskraft zur Verfügung – eine Therapeutin arbeitet in der Praxis.' },
      { from: 'unternehmen', to: 'haushalte', label: 'Löhne / Einkommen', kind: 'geld', text: 'Für ihre Arbeit erhalten Haushalte Einkommen – die Praxis zahlt Gehälter.' },
      { from: 'haushalte', to: 'staat', label: 'Steuern', kind: 'geld', text: 'Haushalte zahlen z. B. Einkommensteuer an den Staat.' },
      { from: 'staat', to: 'haushalte', label: 'Transferzahlungen', kind: 'geld', text: 'Der Staat zahlt z. B. Kindergeld, Bürgergeld oder BAföG – ohne direkte Gegenleistung.' },
      { from: 'unternehmen', to: 'staat', label: 'Steuern', kind: 'geld', text: 'Auch Unternehmen zahlen Steuern, z. B. Einkommen- oder Umsatzsteuer.' },
      { from: 'staat', to: 'unternehmen', label: 'Subventionen', kind: 'geld', text: 'Der Staat fördert Unternehmen – z. B. mit einem Gründungszuschuss.' },
      { from: 'haushalte', to: 'banken', label: 'Sparen', kind: 'geld', text: 'Haushalte bringen einen Teil ihres Einkommens zur Bank.' },
      { from: 'banken', to: 'unternehmen', label: 'Kredite', kind: 'geld', text: 'Banken verleihen das Geld an Unternehmen – z. B. für Investitionen in neue Geräte.' },
      { from: 'unternehmen', to: 'banken', label: 'Zinsen & Tilgung', kind: 'geld', text: 'Unternehmen zahlen den Kredit mit Zinsen zurück.' },
      { from: 'unternehmen', to: 'ausland', label: 'Export', kind: 'gut', text: 'Inländische Unternehmen verkaufen Güter ins Ausland. Dafür fließt Geld ins Inland.' },
      { from: 'ausland', to: 'unternehmen', label: 'Import', kind: 'gut', text: 'Güter kommen aus dem Ausland – z. B. eine Therapieliege aus Italien. Dafür fließt Geld ins Ausland.' },
    ],
    examples: [],
    exercises: [
      { type: 'circuit', title: 'Erkunde den Kreislauf', prompt: 'Tippe auf jeden Strom, um ihn zu erkunden. Hast du alle gesehen, geht es weiter.' },
      {
        type: 'assign',
        title: 'Welcher Strom ist das?',
        prompt: 'Ordne jede Situation dem passenden Fachbegriff zu.',
        categories: ['Konsumausgaben', 'Einkommen', 'Steuern', 'Transferzahlungen', 'Subventionen', 'Sparen', 'Kredit', 'Zinsen', 'Import', 'Export'],
        items: [
          { text: 'Eine Patientin bezahlt 30 € für eine Massage.', answer: 'Konsumausgaben', why: 'Ein Haushalt gibt Geld für eine Dienstleistung aus.' },
          { text: 'Irem überweist der Angestellten ihr Monatsgehalt.', answer: 'Einkommen', why: 'Lohn für Arbeitsleistung: Geldstrom von Unternehmen zu Haushalt.' },
          { text: 'Die Praxis zahlt Steuern an das Finanzamt.', answer: 'Steuern', why: 'Zahlung an den Staat ohne direkte Gegenleistung.' },
          { text: 'Eine Familie erhält Kindergeld.', answer: 'Transferzahlungen', why: 'Der Staat zahlt an Haushalte ohne Gegenleistung.' },
          { text: 'Die Stadt unterstützt die Praxisgründung mit einem Zuschuss.', answer: 'Subventionen', why: 'Förderung des Staates an ein Unternehmen.' },
          { text: 'Ein Patient legt jeden Monat 100 € auf sein Sparkonto.', answer: 'Sparen', why: 'Nicht ausgegebenes Einkommen fließt zur Bank.' },
          { text: 'Die Bank leiht Begüm und Irem 20.000 € für die Einrichtung.', answer: 'Kredit', why: 'Die Bank verleiht Geld an ein Unternehmen.' },
          { text: 'Für den Kredit zahlt die Praxis monatlich zusätzlich Geld an die Bank.', answer: 'Zinsen', why: 'Zinsen sind der Preis für geliehenes Geld.' },
          { text: 'Die Praxis kauft eine Therapieliege aus Italien.', answer: 'Import', why: 'Güter werden aus dem Ausland eingeführt.' },
          { text: 'Ein Gerätehersteller aus Hannover verkauft Trainingsgeräte nach Österreich.', answer: 'Export', why: 'Güter werden ins Ausland ausgeführt.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 7
  {
    id: 7,
    title: 'Gesundheit ist besonders',
    topic: 'Gesundheitsgüter',
    color: 'lila',
    icon: 'heart',
    story: {
      speaker: 'Begüm',
      text: 'Eine Behandlung ist kein Paar Schuhe! Gesundheitsleistungen haben neun besondere Eigenschaften. Gesundheit – (k)ein Gut wie jedes andere?!',
    },
    intro:
      'Gesundheitsgüter und Gesundheitsdienstleistungen verhalten sich wirtschaftlich anders als normale Güter. Für die Klausur gilt: Fachbegriff → Merkmal aus der Definition → Bezug zum Fall.',
    terms: [
      { term: 'Uno-actu-Prinzip', def: 'Herstellung und Nutzung einer Dienstleistung finden gleichzeitig statt.', example: 'Irem massiert – Frau Weber erhält die Massage im selben Moment.' },
      { term: 'Informationsasymmetrie', def: 'Ungleich verteiltes Wissen: Ärzte und Therapeuten wissen mehr als Patienten. Vertrauen, Beratung und verständliche Informationen sind daher besonders wichtig.', example: 'Ein Patient weiß nicht, welche Therapie er braucht.' },
      { term: 'Nichtlagerfähigkeit', def: 'Dienstleistungen können nicht auf Vorrat produziert und gelagert werden. Ungenutzte Kapazität geht verloren.', example: 'Ein abgesagter Termin um 10 Uhr kann nicht für morgen aufgehoben werden.' },
      { term: 'Geringe Rationalisierbarkeit', def: 'Persönliche Untersuchung, Gespräch und Betreuung lassen sich nur begrenzt durch Maschinen ersetzen.', example: 'Ein Computer hilft bei Terminen, ersetzt aber nicht die Behandlung.' },
      { term: 'Geringe Kapazitätselastizität', def: 'Das Angebot kann nicht schnell an eine plötzlich steigende Nachfrage angepasst werden.', example: 'Bei einer Grippewelle können nicht sofort neue Fachkräfte ausgebildet werden.' },
      { term: 'Existenz von Präferenzen', def: 'Patienten bevorzugen bestimmte Ärzte, Therapeuten, Praxen oder Methoden – nicht nur nach dem Preis.', example: '„Ich möchte zu dieser Therapeutin, weil ich ihr vertraue.“' },
      { term: 'Zukunftsgüter', def: 'Der Aufwand entsteht heute, der wichtige Nutzen erst später. Frage: WANN kommt der Nutzen?', example: 'Impfung, Vorsorgeuntersuchung, Rückenschule.' },
      { term: 'Kollektivgüter', def: 'Nicht nur die einzelne Person profitiert, sondern auch andere Menschen bzw. die Gesellschaft. Frage: WER profitiert?', example: 'Infektionsschutz durch Impfungen.' },
      { term: 'Meritorische Güter', def: 'Güter, die freiwillig möglicherweise zu wenig genutzt werden, obwohl sie gesellschaftlich als wichtig gelten. Der Staat kann sie fördern, finanzieren oder teilweise verpflichtend machen. Frage: Wird es GENUG genutzt?', example: 'Vorsorgeuntersuchungen werden von der Krankenkasse bezahlt.' },
    ],
    merksatz: 'Zukunftsgut → WANN kommt der Nutzen? · Kollektivgut → WER profitiert? · Meritorisches Gut → Wird es GENUG genutzt?',
    examples: [
      { title: 'Eine Impfung ist alles drei', text: 'Zukunftsgut (Schutz später), Kollektivgut (auch andere sind geschützt) und meritorisches Gut (wird freiwillig zu wenig genutzt, daher gefördert).' },
      { title: 'Uno-actu ↔ Nichtlagerfähigkeit', text: 'Weil Herstellung und Nutzung gleichzeitig passieren (Uno-actu), kann man die Leistung nicht lagern (Nichtlagerfähigkeit). Verwechslungsgefahr!' },
    ],
    exercises: [
      {
        type: 'mc',
        title: 'Neun Situationen aus der Praxis',
        prompt: 'Welche besondere Eigenschaft wird deutlich? Lies danach die Musterbegründung.',
        optionsAll: ['Uno-actu-Prinzip', 'Informationsasymmetrie', 'Nichtlagerfähigkeit', 'Geringe Rationalisierbarkeit', 'Geringe Kapazitätselastizität', 'Existenz von Präferenzen', 'Zukunftsgut', 'Kollektivgut', 'Meritorisches Gut'],
        questions: [
          { q: 'Irem massiert den Rücken von Frau Weber. Die Massage entsteht genau in dem Moment, in dem Frau Weber sie erhält.', answer: 'Uno-actu-Prinzip', why: 'Es handelt sich um das Uno-actu-Prinzip, weil Herstellung und Nutzung der Massage gleichzeitig stattfinden.' },
          { q: 'Herr Koch weiß nicht, ob Krankengymnastik oder Manuelle Therapie für sein Knie besser ist. Er verlässt sich auf Begüms Fachwissen.', answer: 'Informationsasymmetrie', why: 'Es liegt Informationsasymmetrie vor, weil Begüm deutlich mehr Fachwissen hat als Herr Koch und er auf ihre Beratung vertrauen muss.' },
          { q: 'Ein Patient sagt seinen 9-Uhr-Termin kurzfristig ab. Die freie halbe Stunde kann nicht für morgen aufgehoben werden.', answer: 'Nichtlagerfähigkeit', why: 'Das zeigt die Nichtlagerfähigkeit, weil die ungenutzte Behandlungszeit nicht gespeichert werden kann und verloren geht.' },
          { q: 'Ein neues Online-Buchungssystem spart am Empfang viel Zeit. Die Behandlung selbst kann es aber nicht übernehmen.', answer: 'Geringe Rationalisierbarkeit', why: 'Es handelt sich um geringe Rationalisierbarkeit, weil Technik zwar unterstützt, die persönliche Behandlung aber nicht vollständig ersetzen kann.' },
          { q: 'Nach einem Stadtlauf kommen plötzlich doppelt so viele verletzte Läufer. Begüm und Irem können nicht sofort neue Therapeuten einstellen.', answer: 'Geringe Kapazitätselastizität', why: 'Es liegt geringe Kapazitätselastizität vor, weil das Angebot (Personal, Räume) nicht schnell an die plötzlich steigende Nachfrage angepasst werden kann.' },
          { q: 'Frau Schulz wartet lieber zwei Wochen auf einen Termin bei Irem, obwohl andere Praxen früher frei hätten – sie vertraut ihr.', answer: 'Existenz von Präferenzen', why: 'Das zeigt die Existenz von Präferenzen, weil Frau Schulz eine bestimmte Therapeutin bevorzugt und nicht nur nach Zeit oder Preis entscheidet.' },
          { q: 'Ein Rückenkurs kostet heute Zeit und Mühe. Der Nutzen zeigt sich erst Jahre später: weniger Rückenschmerzen.', answer: 'Zukunftsgut', why: 'Der Rückenkurs ist ein Zukunftsgut, weil der Aufwand heute entsteht, der wichtige Nutzen aber erst später eintritt.' },
          { q: 'Begüm lässt sich gegen Grippe impfen. Dadurch schützt sie nicht nur sich selbst, sondern auch ihre Patienten vor Ansteckung.', answer: 'Kollektivgut', why: 'Die Impfung ist hier ein Kollektivgut, weil nicht nur Begüm, sondern auch andere Menschen vom geringeren Infektionsrisiko profitieren.' },
          { q: 'Viele Menschen besuchen freiwillig keinen Präventionskurs, obwohl er sinnvoll wäre. Deshalb bezuschussen die Krankenkassen solche Kurse.', answer: 'Meritorisches Gut', why: 'Der Kurs ist ein meritorisches Gut, weil er freiwillig zu wenig genutzt wird, obwohl er gesellschaftlich als wichtig gilt – deshalb wird er gefördert.' },
        ],
      },
    ],
  },

  // ───────────────────────────────── LEVEL 8
  {
    id: 8,
    title: 'Die große Praxiseröffnung',
    topic: 'Anwendung aller Fachbegriffe',
    color: 'gelb',
    icon: 'store',
    story: {
      speaker: 'Irem',
      text: 'Morgen ist die Eröffnung! Lass uns noch einmal alles durchgehen, was wir gelernt haben – Schritt für Schritt.',
    },
    intro:
      'Begüm und Irem stehen kurz vor der Eröffnung ihrer Praxis in Hannover. Wende alle Fachbegriffe auf ihre Situation an. (Dies ist die Anwendung – das Abschlussquiz kommt separat.)',
    terms: [],
    examples: [],
    exercises: [
      {
        type: 'mc',
        title: 'Der Eröffnungstag',
        prompt: 'Lies jede Situation vom Eröffnungstag und wähle die beste Antwort.',
        questions: [
          { q: 'Auf dem Flyer steht „Schmerzfrei durch den Alltag“. Frau Neumann hat Nackenschmerzen und hat noch nie über Physiotherapie nachgedacht – bis sie den Flyer sieht. Welches Bedürfnis wurde geweckt?', options: ['Akutes Bedürfnis', 'Latentes Bedürfnis', 'Luxusbedürfnis', 'Kollektivbedürfnis'], answer: 1, why: 'Das Bedürfnis war unbewusst und wurde durch Werbung geweckt.' },
          { q: 'Frau Neumann ruft an und bucht einen Termin. Das ist …', options: ['ein Bedürfnis', 'ein Bedarf', 'Nachfrage', 'Knappheit'], answer: 2, why: 'Der Bedarf wird durch die Buchung am Markt wirksam.' },
          { q: 'Für die Eröffnungsfeier kaufen die beiden Sekt und Gläser. Wie hängen Sekt und Sektgläser zusammen?', options: ['Substitutionsgüter', 'Komplementärgüter', 'Homogene Güter', 'Freie Güter'], answer: 1, why: 'Sie werden zusammen genutzt und ergänzen sich.' },
          { q: 'Die Kinesio-Tapes im Regal sind für die Praxis …', options: ['Gebrauchsgüter', 'Verbrauchsgüter', 'Freie Güter', 'Rechte'], answer: 1, why: 'Tapes werden bei der Behandlung verbraucht.' },
          { q: 'Begüm will das Wartezimmer mit genau 8 Stühlen ausstatten und vergleicht Preise. Welches Prinzip?', options: ['Maximalprinzip', 'Minimalprinzip', 'Uno-actu-Prinzip'], answer: 1, why: 'Festes Ziel (8 Stühle), möglichst geringer Mitteleinsatz.' },
          { q: 'Für die Einrichtung haben die beiden einen Kredit aufgenommen. Zwischen welchen Sektoren fließt er?', options: ['Staat → Haushalte', 'Banken → Unternehmen', 'Unternehmen → Ausland', 'Haushalte → Staat'], answer: 1, why: 'Banken vergeben Kredite an Unternehmen – die Praxis ist ein Unternehmen.' },
          { q: 'Am Nachmittag kommen 30 Besucher gleichzeitig zum kostenlosen Haltungs-Check. Begüm und Irem schaffen nur 10 pro Stunde. Welche Eigenschaft wird deutlich?', options: ['Informationsasymmetrie', 'Geringe Kapazitätselastizität', 'Existenz von Präferenzen', 'Kollektivgut'], answer: 1, why: 'Das Angebot kann nicht schnell an die plötzlich hohe Nachfrage angepasst werden.' },
          { q: 'Die Praxis bietet einen Rückenkurs an, den die Krankenkasse bezahlt, weil viele Menschen sonst keinen Kurs besuchen würden. Welche Güterart steht im Vordergrund?', options: ['Meritorisches Gut', 'Freies Gut', 'Produktionsgut', 'Homogenes Gut'], answer: 0, why: 'Freiwillig zu wenig genutzt, gesellschaftlich gewünscht – deshalb gefördert.' },
          { q: 'Zum Abschluss: Die eigene Praxis zu gründen, erfüllt für Begüm und Irem welche Stufe nach Maslow?', options: ['Sicherheitsbedürfnisse', 'Soziale Bedürfnisse', 'Selbstverwirklichung', 'Physiologische Bedürfnisse'], answer: 2, why: 'Sie verwirklichen ihre eigenen Ziele und Talente – die höchste Stufe.' },
        ],
      },
    ],
  },
]

export const levelById = (id) => LEVELS.find((l) => l.id === Number(id))

// Alle Fachbegriffe für das Glossar (alphabetisch, ohne Dubletten)
export function allTerms() {
  const map = new Map()
  for (const lvl of LEVELS) {
    for (const t of lvl.terms) {
      if (!map.has(t.term)) map.set(t.term, { ...t, level: lvl.id, levelTitle: lvl.title })
    }
  }
  return [...map.values()].sort((a, b) => a.term.localeCompare(b.term, 'de'))
}
