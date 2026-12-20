// Abschlussquiz – 30 Fragen aus allen 8 Leveln.
// Aufgabentypen wie in den Mini-Tests aus dem Unterricht:
// mc = Multiple Choice, tf = Richtig/Falsch, gap = Lückentext, match = Zuordnung, case = Fallbeispiel mit Begründung
// answer = Index der richtigen Option, level = zugehöriges Level (für „Das solltest du wiederholen“)

export const PASS_PERCENT = 80

const TF = ['Richtig', 'Falsch']

export const QUIZ = [
  // Level 1
  { type: 'mc', level: 1, q: 'Was ist ein Bedarf?', options: ['Ein Mangelgefühl ohne Kaufkraft', 'Ein Bedürfnis, das mit Kaufkraft gedeckt werden kann', 'Ein Kauf am Markt', 'Ein freies Gut'], answer: 1, why: 'Bedarf = Bedürfnis + Kaufkraft.' },
  { type: 'gap', level: 1, q: 'Wenn ein Bedarf am Markt wirksam wird, spricht man von ____.', options: ['Knappheit', 'Nachfrage', 'Bedürfnis', 'Angebot'], answer: 1, why: 'Nachfrage = der Bedarf wird durch einen Kauf am Markt wirksam.' },
  { type: 'tf', level: 1, q: 'Knappheit bedeutet, dass die verfügbaren Mittel nicht ausreichen, um alle Bedürfnisse zu befriedigen.', options: TF, answer: 0, why: 'Genau das ist die Definition von Knappheit.' },

  // Level 2
  { type: 'match', level: 2, q: 'Ordne zu: „Nach einem Werbespot will Tom plötzlich einen Fitness-Tracker.“', options: ['Akutes Bedürfnis', 'Latentes Bedürfnis', 'Existenzbedürfnis', 'Kollektivbedürfnis'], answer: 1, why: 'Ein unbewusstes Bedürfnis wurde durch Werbung geweckt.' },
  { type: 'mc', level: 2, q: 'Welches Beispiel ist ein Kollektivbedürfnis?', options: ['Eine neue Sporthose', 'Ein Krankenhaus in der Stadt', 'Ein Abendessen', 'Ein Kinoticket'], answer: 1, why: 'Ein Krankenhaus entsteht aus dem Zusammenleben und wird gemeinsam befriedigt.' },
  { type: 'tf', level: 2, q: 'Die Grenzen zwischen Kultur- und Luxusbedürfnissen sind immer klar und für alle Menschen gleich.', options: TF, answer: 1, why: 'Falsch – die Grenzen sind fließend und hängen von Person und Zeit ab.' },

  // Level 3
  { type: 'mc', level: 3, q: 'Welche Stufe liegt bei Maslow ganz unten?', options: ['Sicherheitsbedürfnisse', 'Physiologische Bedürfnisse', 'Soziale Bedürfnisse', 'Wertschätzung'], answer: 1, why: 'Stufe 1: Hunger, Durst, Schlaf.' },
  { type: 'match', level: 3, q: 'Ordne zu: „Patienten loben die Praxis öffentlich im Internet.“', options: ['Soziale Bedürfnisse', 'Wertschätzung', 'Selbstverwirklichung', 'Sicherheitsbedürfnisse'], answer: 1, why: 'Anerkennung von außen gehört zur Stufe Wertschätzung.' },
  { type: 'gap', level: 3, q: 'Die oberste Stufe der Pyramide, die nie ganz befriedigt werden kann, heißt ____.', options: ['Wertschätzung', 'Selbstverwirklichung', 'Sicherheit', 'Zugehörigkeit'], answer: 1, why: 'Selbstverwirklichung ist ein Wachstumsbedürfnis.' },

  // Level 4
  { type: 'mc', level: 4, q: 'Welches Beispiel ist ein immaterielles Gut?', options: ['Medikament', 'Krankenhausbett', 'Ärztliche Untersuchung', 'Verband'], answer: 2, why: 'Eine Untersuchung ist eine Dienstleistung – nicht greifbar.' },
  { type: 'mc', level: 4, q: 'Wann spricht man von einem Produktionsgut?', options: ['Wenn es kostenlos ist', 'Wenn es zur Herstellung anderer Güter dient', 'Wenn es nur einmal verwendet werden kann', 'Wenn es direkt ein Bedürfnis befriedigt'], answer: 1, why: 'Produktionsgüter dienen der Herstellung anderer Güter oder Leistungen.' },
  { type: 'match', level: 4, q: 'Ordne zu: Drucker und Druckerpatrone', options: ['Substitutionsgüter', 'Komplementärgüter', 'Homogene Güter', 'Freie Güter'], answer: 1, why: 'Komplementär = zusammen.' },
  { type: 'match', level: 4, q: 'Ordne zu: Butter und Margarine', options: ['Substitutionsgüter', 'Komplementärgüter', 'Heterogene Güter', 'Rechte'], answer: 0, why: 'Substitution = ersetzen.' },
  { type: 'tf', level: 4, q: 'Freie Güter sind immer knapp und müssen deshalb bezahlt werden.', options: TF, answer: 1, why: 'Falsch – freie Güter sind in ausreichender Menge vorhanden und normalerweise kostenlos.' },
  { type: 'gap', level: 4, q: 'Eine Waschmaschine, die viele Jahre genutzt wird, ist ein ____.', options: ['Verbrauchsgut', 'Gebrauchsgut', 'Freies Gut', 'Recht'], answer: 1, why: 'Gebrauchsgüter werden mehrfach und über längere Zeit genutzt.' },

  // Level 5
  { type: 'mc', level: 5, q: 'Was beschreibt das Minimalprinzip?', options: ['Mit festen Mitteln ein möglichst großes Ergebnis', 'Ein festes Ziel mit möglichst geringem Mitteleinsatz', 'Mit möglichst wenig Mitteln möglichst viel', 'Möglichst wenig arbeiten'], answer: 1, why: 'Festes Ziel (Output), minimaler Input.' },
  { type: 'case', level: 5, case: 'Irem hat 300 € für Kleingeräte und möchte damit möglichst viele sinnvolle Geräte kaufen.', q: 'Welches Prinzip wendet sie an?', options: ['Minimalprinzip', 'Maximalprinzip', 'Uno-actu-Prinzip', 'Kein ökonomisches Prinzip'], answer: 1, why: 'Feste Mittel (300 €), möglichst großes Ergebnis.' },
  { type: 'tf', level: 5, q: '„Mit möglichst wenig Mitteln möglichst viel erreichen“ ist eine Form des ökonomischen Prinzips.', options: TF, answer: 1, why: 'Falsch – Input und Output können nicht gleichzeitig optimiert werden.' },

  // Level 6
  { type: 'mc', level: 6, q: 'Welche Sektoren umfasst der einfache Wirtschaftskreislauf?', options: ['Haushalte und Unternehmen', 'Staat und Banken', 'Alle fünf Sektoren', 'Unternehmen und Ausland'], answer: 0, why: 'Der einfache Kreislauf hat nur Haushalte und Unternehmen.' },
  { type: 'match', level: 6, q: 'Ordne zu: Eine Familie erhält Kindergeld.', options: ['Subvention', 'Transferzahlung', 'Steuer', 'Kredit'], answer: 1, why: 'Staatliche Zahlung an Haushalte ohne Gegenleistung.' },
  { type: 'gap', level: 6, q: 'Zahlungen des Staates an Unternehmen nennt man ____.', options: ['Transferzahlungen', 'Subventionen', 'Zinsen', 'Konsumausgaben'], answer: 1, why: 'Subventionen gehen vom Staat an Unternehmen.' },
  { type: 'case', level: 6, case: 'Die Praxis kauft eine Therapieliege bei einem Hersteller in Italien.', q: 'Was liegt aus deutscher Sicht vor?', options: ['Export', 'Import', 'Subvention', 'Sparen'], answer: 1, why: 'Güter werden aus dem Ausland eingeführt = Import.' },

  // Level 7
  { type: 'gap', level: 7, q: 'Herstellung und Nutzung einer Gesundheitsdienstleistung finden gleichzeitig statt. Das nennt man ____.', options: ['Nichtlagerfähigkeit', 'Uno-actu-Prinzip', 'Informationsasymmetrie', 'Präferenz'], answer: 1, why: 'Uno actu = in einem Akt, gleichzeitig.' },
  { type: 'tf', level: 7, q: 'Eine Dienstleistung kann wie ein Auto auf Vorrat produziert und gelagert werden.', options: TF, answer: 1, why: 'Falsch – Dienstleistungen sind nicht lagerfähig.' },
  { type: 'case', level: 7, case: 'Ein Patient weiß nicht, welche Behandlung für sein Knie notwendig ist, und verlässt sich ganz auf seine Physiotherapeutin.', q: 'Welche Eigenschaft wird deutlich?', options: ['Existenz von Präferenzen', 'Informationsasymmetrie', 'Geringe Rationalisierbarkeit', 'Zukunftsgut'], answer: 1, why: 'Die Therapeutin hat deutlich mehr Fachwissen – Informationsasymmetrie.' },
  { type: 'case', level: 7, case: 'Während einer Grippewelle steigt die Zahl der Patienten stark. Das Krankenhaus kann nicht sofort zusätzliche Pflegekräfte und Betten bereitstellen.', q: 'Welche Eigenschaft liegt vor?', options: ['Geringe Kapazitätselastizität', 'Nichtlagerfähigkeit', 'Kollektivgut', 'Uno-actu-Prinzip'], answer: 0, why: 'Das Angebot kann nicht schnell an die plötzlich steigende Nachfrage angepasst werden.' },
  { type: 'mc', level: 7, q: 'Warum ist eine Vorsorgeuntersuchung ein Zukunftsgut?', options: ['Weil sie nur in Zukunft angeboten wird', 'Weil der Aufwand heute entsteht und der wichtige Nutzen später', 'Weil sie gelagert werden kann', 'Weil sie immer kostenlos ist'], answer: 1, why: 'Zukunftsgut: Aufwand heute → Nutzen später.' },
  { type: 'mc', level: 7, q: 'Was beschreibt ein meritorisches Gut am besten?', options: ['Es wird grundsätzlich nur vom Staat hergestellt', 'Es ist unbegrenzt vorhanden', 'Es wird freiwillig möglicherweise zu wenig genutzt, obwohl es gesellschaftlich wichtig ist', 'Sein Nutzen betrifft immer nur eine Person'], answer: 2, why: 'Meritorisch: freiwillig zu wenig genutzt → gesellschaftlich gefördert.' },
  { type: 'tf', level: 7, q: 'Eine Impfung kann gleichzeitig Zukunftsgut, Kollektivgut und meritorisches Gut sein.', options: TF, answer: 0, why: 'Richtig – Nutzen später, auch andere profitieren und sie wird gefördert.' },

  // Level 8 – Anwendung
  { type: 'case', level: 8, case: 'Eine Physiotherapeutin hat von 10:00 bis 10:30 Uhr einen Termin. Der Patient erscheint nicht. Sie kann die 30 Minuten nicht „speichern“, um morgen mehr Zeit zu haben.', q: 'Welcher Fachbegriff passt – Achtung, Verwechslungsgefahr!', options: ['Uno-actu-Prinzip', 'Nichtlagerfähigkeit', 'Geringe Kapazitätselastizität', 'Informationsasymmetrie'], answer: 1, why: 'Ungenutzte Kapazität kann nicht gelagert werden. (Uno-actu wäre: Behandlung findet statt und wird gleichzeitig genutzt.)' },
]
