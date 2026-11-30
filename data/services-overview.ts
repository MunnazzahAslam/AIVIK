import type { Localised } from "@/data/use-cases";
import type { IconName } from "@/app/components/services/Icon";
import type { Service } from "@/data/services";

/** Content of the services overview (/services, /de/leistungen). */

const L = (en: string, de: string): Localised => ({ en, de });

/** Each service's icon, a short name, and what it does in a few words. */
export const SERVICE_ROLES: Record<Service["id"], { icon: IconName; role: Localised; short: Localised }> = {
  software: { icon: "code-xml", role: L("builds the tools you work with", "baut die Werkzeuge, mit denen Sie arbeiten"), short: L("Software", "Software") },
  ai: { icon: "brain-circuit", role: L("takes over routine work", "übernimmt Routinearbeit"), short: L("AI automation", "KI-Automatisierung") },
  cloud: { icon: "cloud", role: L("keeps everything running", "hält alles am Laufen"), short: L("Cloud", "Cloud") },
  data: { icon: "chart-column", role: L("shows what's working", "zeigt, was funktioniert"), short: L("Data", "Daten") },
  marketing: { icon: "megaphone", role: L("brings customers in", "bringt Kunden zu Ihnen"), short: L("Marketing", "Marketing") },
};

export const OVERVIEW = {
  heading: L("Software, AI and cloud services for businesses", "Software, KI und Cloud für Unternehmen"),
  lead: L(
    "Five areas, one team of engineers. Start with the one that solves today's problem. The others are there when you need them.",
    "Fünf Bereiche, ein Team aus Entwicklern. Starten Sie mit dem Bereich, der Ihr Problem von heute löst. Die anderen sind da, wenn Sie sie brauchen.",
  ),

  index: {
    heading: L("Five services. Find yours by the problem you have.", "Fünf Leistungen. Finden Sie Ihre über das Problem, das Sie haben."),
    rows: [
      { service: "software", problem: L("Our tools don't fit how we work, and we patch the gaps with spreadsheets.", "Unsere Werkzeuge passen nicht zu unseren Abläufen, und die Lücken füllen wir mit Tabellen.") },
      { service: "ai", problem: L("My team spends hours on the same requests, emails and documents.", "Mein Team verbringt Stunden mit denselben Anfragen, E-Mails und Dokumenten.") },
      { service: "cloud", problem: L("Releases are risky and we're not sure our backups would work.", "Releases sind riskant, und wir wissen nicht, ob unsere Backups funktionieren würden.") },
      { service: "data", problem: L("We have plenty of data, but every report shows different numbers.", "Wir haben viele Daten, aber jeder Bericht zeigt andere Zahlen.") },
      { service: "marketing", problem: L("We spend on marketing but can't tell what brings enquiries.", "Wir investieren in Marketing, wissen aber nicht, was Anfragen bringt.") },
    ] as { service: Service["id"]; problem: Localised }[],
  },

  /** How a project in each service usually starts. */
  firstStep: {
    label: L("First step", "Erster Schritt"),
    rows: {
      software: L("A session on the problem, the users and the systems involved", "Ein Gespräch über das Problem, die Nutzer und die beteiligten Systeme"),
      ai: L("Choosing one process where the benefit is easy to see", "Einen Prozess auswählen, bei dem der Nutzen leicht zu erkennen ist"),
      cloud: L("A review of what you run today and where the risks are", "Eine Prüfung, was Sie heute betreiben und wo die Risiken liegen"),
      data: L("One business question you want answered", "Eine Geschäftsfrage, die Sie beantwortet haben möchten"),
      marketing: L("Agreeing measurable goals and setting up the tracking", "Messbare Ziele festlegen und das Tracking einrichten"),
    } as Record<Service["id"], Localised>,
  },

  together: {
    heading: L("One team instead of three agencies.", "Ein Team statt drei Agenturen."),
    text: L(
      "Because the same engineers build, automate, host and measure, nothing gets lost between agencies, and every part fits the others.",
      "Weil dieselben Entwickler bauen, automatisieren, betreiben und messen, geht nichts zwischen Agenturen verloren, und alle Teile passen zusammen.",
    ),
    points: [
      { icon: "handshake" as IconName, name: L("One contact for everything", "Ein Ansprechpartner für alles"), text: L("No handovers between a web agency, an IT provider and a marketing agency.", "Keine Übergaben zwischen Webagentur, IT-Dienstleister und Marketingagentur.") },
      { icon: "route" as IconName, name: L("Start small, add later", "Klein starten, später erweitern"), text: L("Book one service. Add others when there is a reason to, not before.", "Buchen Sie eine Leistung. Weitere kommen dazu, wenn es einen Grund gibt, nicht vorher.") },
      { icon: "key-round" as IconName, name: L("Everything stays yours", "Alles bleibt Ihres"), text: L("Code, cloud accounts, data and ad accounts belong to you.", "Code, Cloud-Konten, Daten und Werbekonten gehören Ihnen.") },
      { icon: "users" as IconName, name: L("Engineers, not account managers", "Entwickler statt Kundenberater"), text: L("You talk directly to the people doing the work.", "Sie sprechen direkt mit den Menschen, die die Arbeit machen.") },
    ],
  },

  casesText: L("Concept builds that show what the services look like in practice.", "Konzept-Builds, die zeigen, wie die Leistungen in der Praxis aussehen."),

  faq: [
    { q: L("Do we have to book several services?", "Müssen wir mehrere Leistungen buchen?"), a: L("No. Most clients start with one. If another service would help later, we'll suggest it and explain why.", "Nein. Die meisten Kunden starten mit einer. Wenn später eine weitere helfen würde, schlagen wir sie vor und erklären, warum.") },
    { q: L("Can you work with our existing IT team or agency?", "Arbeiten Sie mit unserem bestehenden IT-Team oder unserer Agentur zusammen?"), a: L("Yes. We can take over a clearly defined part and work alongside the people you already have.", "Ja. Wir können einen klar abgegrenzten Teil übernehmen und mit den Menschen zusammenarbeiten, die Sie schon haben.") },
    { q: L("How does a project start?", "Wie beginnt ein Projekt?"), a: L("With a no-commitment conversation about the problem. Afterwards you get an honest assessment of what it would take, or a recommendation not to do it.", "Mit einem unverbindlichen Gespräch über das Problem. Danach erhalten Sie eine ehrliche Einschätzung, was es braucht, oder die Empfehlung, es nicht zu tun.") },
    { q: L("Do you work in German and English?", "Arbeiten Sie auf Deutsch und Englisch?"), a: L("Yes, in both, including the software, websites and content we create for you.", "Ja, in beiden Sprachen, auch bei Software, Websites und Inhalten, die wir für Sie erstellen.") },
  ],

  cta: {
    heading: L("Not sure where to start?", "Nicht sicher, wo Sie anfangen sollen?"),
    text: L("Tell us the problem. We'll tell you which service fits, or if none does.", "Erzählen Sie uns von Ihrem Problem. Wir sagen Ihnen, welche Leistung passt, oder ob keine passt."),
  },
};
