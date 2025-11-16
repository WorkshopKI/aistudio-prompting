
import type { Module } from '../types';
import { HomeIcon } from '../components/icons/HomeIcon';
import { BriefcaseIcon } from '../components/icons/BriefcaseIcon';
import { BeakerIcon } from '../components/icons/BeakerIcon';
import { GlobeAltIcon } from '../components/icons/GlobeAltIcon';

export const courseModules: Module[] = [
  {
    id: 'module-1',
    title: 'Grundlagen: Der Alltagshelfer',
    level: 'Stufe 1',
    description: 'Lerne, wie du die KI vom einfachen Frage-Antwort-Spiel zu einem präzisen Alltagshelfer machst. Der Schlüssel liegt darin, Kontext zu geben – klare Rahmenbedingungen, die zu maßgeschneiderten und nützlichen Ergebnissen führen.',
    icon: HomeIcon,
    prompts: [
      { category: 'Rezepte finden', text: 'Suche ein Rezept für ein vegetarisches Abendessen für 4 Personen mit Zutaten, die ich bereits zu Hause habe. Liste: Tomaten, Pasta, Hähnchenbrust.' },
      { category: 'Urlaubsplanung', text: 'Erstelle eine Reiseroute für einen 7-tägigen Urlaub in Italien mit den Schwerpunkten Kultur und Natur.' },
      { category: 'Geschenke finden', text: 'Finde ein Geschenk für meine Mutter zum Geburtstag, das ihr gefällt und nicht mehr als 50 Euro kostet.' },
      { category: 'Gesundheit und Fitness', text: 'Erstelle einen einfachen 30-minütigen Trainingsplan für zu Hause ohne Ausrüstung.' },
      { category: 'Hobbygärtnerei', text: 'Wie pflege ich einen Bonsaibaum richtig?' },
      { category: 'Sprachenlernen', text: 'Wie kann ich Grundkenntnisse in Spanisch in einem Monat erwerben?' },
    ],
  },
  {
    id: 'module-2',
    title: 'Im Beruf: Der Junior-Assistent',
    level: 'Stufe 2',
    description: 'Entdecke, wie die KI zu deinem unentbehrlichen Junior-Assistenten im Job wird. Delegiere die Vorarbeit, überwinde das "Blank Page Syndrome" und starte direkt im Bearbeitungsmodus statt im Denkmodus.',
    icon: BriefcaseIcon,
    prompts: [
      { category: 'Marketing-Ideen', text: 'Liste 10 kreative Ideen für eine neue Marketingkampagne für unser Produkt X.' },
      { category: 'Meeting-Agenda', text: 'Wie kann ich eine effektive Agenda für ein Teammeeting erstellen?' },
      { category: 'Feedback geben', text: 'Wie formuliere ich ein Feedback, das konstruktiv und positiv ist?' },
      { category: 'Präsentation verbessern', text: 'Wie kann ich meine Präsentationsfähigkeiten verbessern?' },
      { category: 'Virtuelles Onboarding', text: 'Wie führe ich ein virtuelles Onboarding für neue Mitarbeiter durch?' },
      { category: 'Vertragserstellung', text: 'Was muss ich beachten, wenn ich einen Vertrag für Freelancer aufsetze?' },
    ],
  },
  {
    id: 'module-3',
    title: 'Meisterklasse: Deep Research',
    level: 'Stufe 3',
    description: 'Steige in die Königsdisziplin auf und nutze die KI als deinen persönlichen Forschungs- und Analyse-Assistenten. Hier geht es nicht mehr um einfache Fragen, sondern um das Beauftragen komplexer, strukturierter Analysen.',
    icon: BeakerIcon,
    prompts: [
      { category: 'Entscheidungsmatrix', text: 'Ich überlege, ein E-Auto zu kaufen. Analysiere die Modelle VW ID.3, Tesla Model 3 und Renault Mégane E-Tech (2025er Modelle) hinsichtlich Reichweite, Gesamtkosten über 5 Jahre, Ladeinfrastruktur-Kompatibilität und Restwert. Gib eine gewichtete Entscheidungsmatrix (Gewichte: Reichweite 30 %, Kosten 30 %, Infrastruktur 20 %, Restwert 20 %) aus und erkläre dein Endergebnis.' },
      { category: 'Vergleichsstudie', text: 'Vergleiche Offshore- mit Onshore-Windkraft in Europa hinsichtlich Kosten/MWh, Umweltauswirkungen, Genehmigungsdauer und Akzeptanz in der Bevölkerung. Bitte strukturiere als Tabelle, diskutiere Vor- und Nachteile in Fließtext und zitiere mindestens vier aktuelle Studien (Jahr ≥ 2022).' },
      { category: 'Strategiepapier', text: 'Erstelle ein detailliertes Konzept (ca. 1200 Wörter) für die Digitalisierung der Patientenakten in einer mittelgroßen Arztpraxis: Stakeholder-Analyse, Zeitplan, Kostenabschätzung, Change-Management-Maßnahmen, Risiken & Gegenmaßnahmen. Füge am Ende eine Prioritäten-Roadmap in Stichpunkten an.' },
      { category: 'Business-Model-Canvas', text: 'Entwirf einen vollständigen Business-Model-Canvas für einen Online-Marktplatz, der handgemachte Upcycling-Möbel anbietet. Schreibe zu jedem Feld 2–3 konkrete Punkte, füge eine SWOT-Analyse an und identifiziere drei Key-Risiken.' },
    ],
  },
  {
    id: 'module-4',
    title: 'Power-Up: Die Websuche',
    level: 'Spezial',
    description: 'Die meisten KI-Modelle haben einen Wissensstichtag. Lerne, wie du diesen umgehst, indem du die KI explizit anweist, das Web nach aktuellen und verlässlichen Informationen zu durchsuchen und Quellen zu nennen.',
    icon: GlobeAltIcon,
    prompts: [
      { category: 'Tagesnews', text: 'Nutze die Websuche und liste die drei wichtigsten deutschsprachigen Nachrichten des heutigen Tages (Kurzfassung + Quelle).', useWebSearch: true },
      { category: 'Aktuelle Statistiken', text: 'Bitte verwende die Websuche, um die neuesten Inflationszahlen für Deutschland (letzter verfügbarer Monat) zu finden, nenne Quelle und Veröffentlichungsdatum.', useWebSearch: true },
      { category: 'Lokale Tipps', text: 'Recherchiere per Websuche drei gut bewertete italienische Restaurants in Köln – jeweils mit Adresse, Preisspanne und einem aktuellen Gäste-Kommentar.', useWebSearch: true },
      { category: 'Live-Sport', text: 'Mit Websuche: Wer führt aktuell die Bundesliga-Tabelle an? Gib mir die Top 5 Teams + Punkte.', useWebSearch: true },
      { category: 'Preisvergleich', text: 'Suche im Web nach dem günstigsten Online-Preis für ein Samsung Galaxy A55 (128 GB) und zeige die drei besten Angebote mit Datum des Angebots.', useWebSearch: true },
      { category: 'Veranstaltungen', text: 'Welche kulturellen Highlights finden nächstes Wochenende (Fr–So) in Berlin statt? Websuche nutzen, Links angeben.', useWebSearch: true },
    ],
  },
];
