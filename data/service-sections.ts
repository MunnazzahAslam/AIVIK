import type { Localised } from "@/data/use-cases";
import type { IconName } from "@/app/components/services/Icon";
import type { Service } from "@/data/services";

/**
 * The richer sections of each service page, added on top of the basics in data/services.ts.
 * Keep claims to what AIXIK can back up: tools are examples of what we connect to or build with,
 * logs and dashboards in visuals are clearly labelled sample data.
 */

type Point = { icon: IconName; name: Localised; text: Localised };
/** A status in a sample log: done automatically, confirmed, or waiting for / handed to a person. */
export type LogStatus = "auto" | "ok" | "hand";

export type ServiceSections = {
  /** Icons for the four items in data/services.ts, in the same order. */
  itemIcons: [IconName, IconName, IconName, IconName];
  offeringsHeading: Localised;
  problem: { heading: Localised; text: Localised; before: Localised[]; afterTitle: Localised; after: Localised[] };
  flow?: { heading: Localised; text: Localised; steps: Point[] };
  /** Tools grouped by kind. Ids in BRAND_ICONS get their logo; anything else is shown as a name. */
  tools: {
    layout: "hub" | "grid";
    heading: Localised;
    text: Localised;
    note?: Localised;
    groups: { icon: IconName; name: Localised; tools: string[] }[];
    checks?: Localised[];
  };
  options?: { heading: Localised; text: Localised; cards: Point[] };
  control: {
    heading: Localised;
    log: { title: Localised; rows: { time: string; text: Localised; status: LogStatus; label: Localised }[] };
    points: Point[];
  };
  areas?: { heading: Localised; items: Point[] };
  /** Asked on this page in addition to the questions in data/services.ts. */
  extraFaq: { q: Localised; a: Localised }[];
  cta: { heading: Localised; text: Localised };
};

const L = (en: string, de: string): Localised => ({ en, de });

export const SERVICE_SECTIONS: Record<Service["id"], ServiceSections> = {
  /* ------------------------------------------------------------------ software */
  software: {
    itemIcons: ["smartphone", "globe", "history", "layout-dashboard"],
    offeringsHeading: L("What we build", "Was wir entwickeln"),
    problem: {
      heading: L("When standard software no longer fits", "Wenn Standardsoftware nicht mehr ausreicht"),
      text: L(
        "Many companies run on tools that don't talk to each other. Manual steps fill the day, and the features you actually need are missing.",
        "Viele Unternehmen arbeiten mit Anwendungen, die nicht miteinander sprechen. Manuelle Schritte bestimmen den Alltag, und wichtige Funktionen fehlen.",
      ),
      before: [
        L("Features that only roughly fit", "Funktionen, die nur ungefähr passen"),
        L("Data copied between systems by hand", "Daten, die von Hand übertragen werden"),
        L("Costly workarounds for every change", "Teure Umwege bei jeder Anpassung"),
        L("Separate tools with no shared view", "Getrennte Tools ohne gemeinsamen Überblick"),
      ],
      afterTitle: L("With custom software", "Mit individueller Software"),
      after: [
        L("Features built for how you work", "Funktionen, die zu Ihren Abläufen passen"),
        L("Processes that run on their own", "Abläufe, die automatisch laufen"),
        L("Systems connected through clean interfaces", "Systeme, sauber über Schnittstellen verbunden"),
        L("Room to grow without starting over", "Erweiterbar, ohne neu anzufangen"),
      ],
    },
    options: {
      heading: L("Build new, connect or modernise?", "Neu entwickeln, verbinden oder modernisieren?"),
      text: L("We look at what you have and recommend the smallest step that solves the problem.", "Wir sehen uns Ihre Ausgangslage an und empfehlen den kleinsten Schritt, der das Problem löst."),
      cards: [
        { icon: "box", name: L("Build new software", "Neue Software entwickeln"), text: L("When no standard product covers what you need, we build an application with exactly the features that matter.", "Wenn kein Standardprodukt abdeckt, was Sie brauchen, entwickeln wir eine Anwendung mit genau den Funktionen, die zählen.") },
        { icon: "plug", name: L("Connect existing systems", "Bestehende Systeme verbinden"), text: L("We link the tools you already use through APIs and small add-ons, so data is entered once and stays in sync.", "Wir verbinden Ihre vorhandenen Werkzeuge über Schnittstellen und kleine Erweiterungen, damit Daten nur einmal erfasst werden.") },
        { icon: "refresh-cw", name: L("Modernise what you have", "Vorhandenes modernisieren"), text: L("We extend or gradually replace an older application while your business keeps running on it.", "Wir erweitern eine ältere Anwendung oder lösen sie schrittweise ab, während Ihr Betrieb weiterläuft.") },
      ],
    },
    tools: {
      layout: "grid",
      heading: L("Modern technology, chosen for your project", "Moderne Technologie, passend zu Ihrem Projekt"),
      text: L("Proven tools that your own team or another provider can work with later.", "Bewährte Werkzeuge, mit denen später auch Ihr eigenes Team oder ein anderer Anbieter arbeiten kann."),
      groups: [
        { icon: "layout-dashboard", name: L("Web and mobile", "Web und Mobil"), tools: ["react", "nextdotjs", "angular", "typescript"] },
        { icon: "server", name: L("Backend and data", "Backend und Daten"), tools: ["nodedotjs", "nestjs", "python", "postgresql"] },
        { icon: "rocket", name: L("Delivery", "Auslieferung"), tools: ["docker", "githubactions", "vercel", "supabase"] },
      ],
      checks: [
        L("Every change reviewed before it ships", "Jede Änderung wird vor dem Release geprüft"),
        L("Automated tests for the critical paths", "Automatisierte Tests für die kritischen Abläufe"),
        L("Documented, maintainable code", "Dokumentierter, wartbarer Code"),
        L("Security and privacy planned from the start", "Sicherheit und Datenschutz von Anfang an"),
      ],
    },
    control: {
      heading: L("You see progress every week", "Sie sehen jede Woche Fortschritt"),
      log: {
        title: L("Release history", "Release-Verlauf"),
        rows: [
          { time: "Mo", text: L("Customer portal: order overview", "Kundenportal: Auftragsübersicht"), status: "ok", label: L("Live", "Live") },
          { time: "Mo", text: L("Automated tests", "Automatisierte Tests"), status: "ok", label: L("All passed", "Alle bestanden") },
          { time: "Di", text: L("Security updates for dependencies", "Sicherheitsupdates für Abhängigkeiten"), status: "auto", label: L("Applied", "Eingespielt") },
          { time: "Mi", text: L("Request: export orders as CSV", "Wunsch: Aufträge als CSV exportieren"), status: "hand", label: L("Planned", "Geplant") },
          { time: "Do", text: L("Nightly backup", "Nächtliches Backup"), status: "auto", label: L("Completed", "Erledigt") },
        ],
      },
      points: [
        { icon: "rocket", name: L("Working software early", "Früh lauffähige Software"), text: L("You use a first version within weeks, not at the end of the project.", "Sie nutzen eine erste Version nach Wochen, nicht erst am Projektende.") },
        { icon: "git-pull-request", name: L("Reviewed changes", "Geprüfte Änderungen"), text: L("Nothing reaches your users without a review and passing tests.", "Nichts erreicht Ihre Nutzer ohne Review und bestandene Tests.") },
        { icon: "code", name: L("Your code, your repository", "Ihr Code, Ihr Repository"), text: L("The source code belongs to you from the first commit.", "Der Quellcode gehört Ihnen ab dem ersten Commit.") },
        { icon: "life-buoy", name: L("Support after launch", "Betreuung nach dem Launch"), text: L("Updates, fixes and new features once the software is live.", "Updates, Fehlerbehebungen und neue Funktionen nach dem Go-live.") },
      ],
    },
    areas: {
      heading: L("Software for different industries", "Software für unterschiedliche Branchen"),
      items: [
        { icon: "store", name: L("E-commerce", "E-Commerce"), text: L("Shops, product configurators and customer portals.", "Shops, Produktkonfiguratoren und Kundenportale.") },
        { icon: "building-2", name: L("Real estate", "Immobilien"), text: L("Listings, search and property management.", "Objekte, Suche und Objektverwaltung.") },
        { icon: "briefcase", name: L("Service businesses", "Dienstleistungen"), text: L("Bookings, client portals and internal tools.", "Buchungen, Kundenportale und interne Werkzeuge.") },
        { icon: "settings", name: L("Internal operations", "Interne Abläufe"), text: L("Dashboards and tools that replace spreadsheets.", "Dashboards und Werkzeuge, die Tabellen ablösen.") },
      ],
    },
    extraFaq: [
      { q: L("How long does custom software take?", "Wie lange dauert die Entwicklung individueller Software?"), a: L("It depends on the scope. A first usable version is often ready within weeks, and we build on it in short iterations, so you see working software early instead of at the end.", "Das hängt vom Umfang ab. Eine erste nutzbare Version steht oft nach wenigen Wochen, und wir bauen sie in kurzen Schritten aus. So sehen Sie früh laufende Software statt erst am Ende.") },
      { q: L("Does the software need every feature from the start?", "Muss die Software von Anfang an alle Funktionen enthalten?"), a: L("No. We start with the features that matter most, put them into use and add the rest based on real feedback.", "Nein. Wir starten mit den wichtigsten Funktionen, bringen sie in den Einsatz und ergänzen den Rest auf Basis echter Rückmeldungen.") },
      { q: L("Can you modernise our existing software?", "Kann AIXIK bestehende Software modernisieren?"), a: L("Yes. We can extend, refactor or gradually replace an existing application, so your business keeps running while it changes.", "Ja. Wir können eine bestehende Anwendung erweitern, überarbeiten oder schrittweise ablösen, während Ihr Betrieb weiterläuft.") },
    ],
    cta: {
      heading: L("What should your software do that it can't today?", "Was soll Ihre Software können, was sie heute nicht kann?"),
      text: L("Describe the problem. We'll suggest the smallest useful first version.", "Beschreiben Sie das Problem. Wir schlagen Ihnen die kleinste sinnvolle erste Version vor."),
    },
  },

  /* ------------------------------------------------------------------ ai */
  ai: {
    itemIcons: ["messages-square", "workflow", "file-pen-line", "headphones"],
    offeringsHeading: L("What we build for you", "Was wir für Sie entwickeln"),
    problem: {
      heading: L("When routine work becomes the bottleneck", "Wenn Routinearbeit zum Engpass wird"),
      text: L(
        "A big part of the working day goes to the same questions, to data moving from one system to the next, and to documents someone has to read.",
        "Ein großer Teil des Arbeitstags vergeht mit denselben Fragen, mit Daten, die von einem System ins nächste wandern, und mit Dokumenten, die jemand lesen muss.",
      ),
      before: [
        L("The same customer questions, answered by hand every day", "Dieselben Kundenfragen, jeden Tag von Hand beantwortet"),
        L("Data typed from one system into another", "Daten zwischen Systemen abgetippt"),
        L("Requests waiting in a shared inbox", "Anfragen warten im gemeinsamen Postfach"),
        L("No one can see what happened to a case", "Niemand sieht, was mit einem Fall passiert ist"),
      ],
      afterTitle: L("With AI automation", "Mit KI-Automatisierung"),
      after: [
        L("Common requests answered around the clock", "Häufige Anfragen rund um die Uhr beantwortet"),
        L("Systems that update each other", "Systeme, die sich gegenseitig aktualisieren"),
        L("Every request lands in the right place", "Jede Anfrage landet an der richtigen Stelle"),
        L("Every step logged and traceable", "Jeder Schritt nachvollziehbar protokolliert"),
      ],
    },
    flow: {
      heading: L("How a request moves through", "So läuft eine Anfrage durch"),
      text: L("From the moment it arrives to the finished task. Where it matters, your team decides.", "Vom Eingang bis zur erledigten Aufgabe. Wo es nötig ist, entscheidet Ihr Team."),
      steps: [
        { icon: "mail-open", name: L("A request arrives", "Anfrage kommt an"), text: L("By email, form or chat", "Per E-Mail, Formular oder Chat") },
        { icon: "brain-circuit", name: L("The need is recognised", "Anliegen wird erkannt"), text: L("The AI understands what it's about", "Die KI versteht, worum es geht") },
        { icon: "database", name: L("Data is looked up", "Daten werden abgerufen"), text: L("From your CRM, calendar or documents", "Aus CRM, Kalender oder Dokumenten") },
        { icon: "file-pen-line", name: L("An action is prepared", "Aktion wird vorbereitet"), text: L("A reply, booking or ticket", "Antwort, Buchung oder Ticket") },
        { icon: "user-check", name: L("Your team approves", "Ihr Team gibt frei"), text: L("Or it runs on its own, if you choose", "Oder es läuft automatisch, wenn Sie das wollen") },
      ],
    },
    tools: {
      layout: "hub",
      heading: L("Works inside the tools you already use", "Arbeitet in den Werkzeugen, die Sie schon nutzen"),
      text: L("We connect the automation to your existing systems instead of adding yet another tool.", "Wir binden die Automatisierung an Ihre bestehenden Systeme an, statt ein weiteres Tool einzuführen."),
      note: L("It needs an interface (API). We check whether your systems have one before the project starts.", "Voraussetzung ist eine Schnittstelle (API). Ob Ihre Systeme eine haben, prüfen wir vor Projektstart."),
      groups: [
        { icon: "layers-2", name: L("CRM and ERP", "CRM und ERP"), tools: ["hubspot", "sap", "Salesforce"] },
        { icon: "calendar-check", name: L("Calendars", "Kalender"), tools: ["googlecalendar", "Outlook"] },
        { icon: "ticket", name: L("Email and support", "E-Mail und Support"), tools: ["gmail", "whatsapp", "zendesk"] },
        { icon: "database", name: L("Data and documents", "Daten und Dokumente"), tools: ["notion", "googlesheets", "postgresql"] },
      ],
    },
    control: {
      heading: L("Transparent and under your control", "Transparent und unter Ihrer Kontrolle"),
      log: {
        title: L("Activity log", "Aktivitätsprotokoll"),
        rows: [
          { time: "09:14", text: L("Question about opening hours answered", "Frage zu Öffnungszeiten beantwortet"), status: "auto", label: L("Automatic", "Automatisch") },
          { time: "09:31", text: L("Appointment change for S. Krüger", "Terminänderung für S. Krüger"), status: "ok", label: L("Approved by team", "Vom Team freigegeben") },
          { time: "10:02", text: L("Refund requested", "Rückerstattung angefragt"), status: "hand", label: L("Handed to team", "An Team übergeben") },
          { time: "10:47", text: L("Question with no verified answer", "Frage ohne belegbare Antwort"), status: "hand", label: L("Handed to team", "An Team übergeben") },
          { time: "11:20", text: L("Invoice sent from the ERP", "Rechnung aus dem ERP verschickt"), status: "auto", label: L("Automatic", "Automatisch") },
        ],
      },
      points: [
        { icon: "file-search", name: L("Answers only from your data", "Antworten nur aus Ihren Daten"), text: L("What the system can't back up, it doesn't say. It hands over to your team.", "Was das System nicht belegen kann, sagt es nicht. Es übergibt an Ihr Team.") },
        { icon: "lock-keyhole", name: L("Clear limits", "Klare Grenzen"), text: L("What it must never say or do is defined and tested.", "Was es nie sagen oder tun darf, wird festgelegt und getestet.") },
        { icon: "user-check", name: L("Approval for sensitive steps", "Freigabe für Sensibles"), text: L("You decide which steps a person has to confirm.", "Sie entscheiden, welche Schritte ein Mensch bestätigen muss.") },
        { icon: "shield-check", name: L("Planned for GDPR", "DSGVO-konform geplant"), text: L("Model provider, processing location and storage are agreed with you up front.", "Modellanbieter, Verarbeitungsort und Speicherung legen wir vorab mit Ihnen fest.") },
      ],
    },
    areas: {
      heading: L("Where AI automation saves your team time", "Wo KI-Automatisierung Ihrem Team Zeit spart"),
      items: [
        { icon: "headphones", name: L("Customer service", "Kundenservice"), text: L("Answer common questions instantly and keep the team free for hard cases.", "Häufige Fragen sofort beantworten, das Team für schwierige Fälle frei halten.") },
        { icon: "trending-up", name: L("Sales", "Vertrieb"), text: L("Qualify enquiries, add them to the CRM and follow up.", "Anfragen qualifizieren, ins CRM übernehmen und nachfassen.") },
        { icon: "receipt", name: L("Admin and back office", "Verwaltung und Backoffice"), text: L("Read invoices, forms and documents and pass the data on.", "Rechnungen, Formulare und Dokumente auslesen und weiterverarbeiten.") },
        { icon: "building-2", name: L("Real estate", "Immobilien"), text: L("Answer questions about listings and schedule viewings.", "Anfragen zu Objekten beantworten und Besichtigungen planen.") },
      ],
    },
    extraFaq: [
      { q: L("What's the difference between workflow automation and AI agents?", "Was ist der Unterschied zwischen Workflow-Automatisierung und KI-Agenten?"), a: L("Workflow automation follows fixed rules: when X happens, do Y. An AI agent can read unstructured input such as an email, decide which steps are needed and carry them out within limits you set. Most projects combine both.", "Workflow-Automatisierung folgt festen Regeln: Wenn X passiert, tue Y. Ein KI-Agent kann unstrukturierte Eingaben wie eine E-Mail lesen, entscheiden, welche Schritte nötig sind, und sie innerhalb der von Ihnen gesetzten Grenzen ausführen. Die meisten Projekte kombinieren beides.") },
      { q: L("Which business processes can be automated with AI?", "Welche Geschäftsprozesse lassen sich mit KI automatisieren?"), a: L("Good candidates are frequent, repetitive and text-heavy: answering common questions, sorting and routing requests, reading invoices and forms, updating records across systems and drafting replies. We start with the one that costs your team the most time.", "Gut geeignet sind häufige, wiederkehrende und textlastige Aufgaben: Standardfragen beantworten, Anfragen sortieren und weiterleiten, Rechnungen und Formulare auslesen, Daten systemübergreifend pflegen und Antworten entwerfen. Wir starten mit der Aufgabe, die Ihr Team die meiste Zeit kostet.") },
      { q: L("Is AI automation worth it for small and mid-sized companies?", "Lohnt sich KI-Automatisierung auch für kleine und mittelständische Unternehmen?"), a: L("Often, because the start is small: one process, built on tools you already use. If the time saved doesn't justify the cost, we'll tell you before you commit.", "Oft ja, weil der Einstieg klein ist: ein Prozess, aufgebaut auf Werkzeugen, die Sie schon nutzen. Wenn die gesparte Zeit die Kosten nicht rechtfertigt, sagen wir Ihnen das, bevor Sie sich festlegen.") },
    ],
    cta: {
      heading: L("Which process costs your team the most time?", "Welcher Prozess kostet Ihr Team die meiste Zeit?"),
      text: L("Tell us about it. We'll tell you honestly whether and how it can be automated.", "Erzählen Sie uns davon. Wir sagen Ihnen ehrlich, ob und wie er sich automatisieren lässt."),
    },
  },

  /* ------------------------------------------------------------------ cloud */
  cloud: {
    itemIcons: ["server", "database", "cloud-upload", "shield-check"],
    offeringsHeading: L("What we set up and run", "Was wir einrichten und betreiben"),
    problem: {
      heading: L("Common problems with cloud infrastructure", "Typische Probleme im Cloud-Betrieb"),
      text: L("Many teams run into the same issues as their infrastructure grows.", "Viele Teams stoßen beim Wachstum ihrer Infrastruktur auf dieselben Probleme."),
      before: [
        L("Manual deployments that break and can't be repeated", "Manuelle Deployments, fehleranfällig und nicht wiederholbar"),
        L("No one knows who is responsible for what", "Unklare Zuständigkeiten"),
        L("Problems noticed by customers first", "Probleme fallen zuerst Kunden auf"),
        L("Backups that have never been restored", "Backups, die nie wiederhergestellt wurden"),
      ],
      afterTitle: L("With structured infrastructure", "Mit strukturierter Infrastruktur"),
      after: [
        L("Infrastructure documented and versioned", "Infrastruktur dokumentiert und versioniert"),
        L("Automated, repeatable releases", "Automatisierte, wiederholbare Releases"),
        L("Alerts before users notice", "Warnungen, bevor Nutzer etwas merken"),
        L("Restores tested on a schedule", "Regelmäßig getestete Wiederherstellung"),
      ],
    },
    flow: {
      heading: L("Cloud migration without unnecessary downtime", "Cloud-Migration ohne unnötige Ausfallzeit"),
      text: L("Planned so your application keeps running, with a way back at every step.", "So geplant, dass Ihre Anwendung weiterläuft, mit einem Rückweg bei jedem Schritt."),
      steps: [
        { icon: "search-check", name: L("Review what you run", "Bestand prüfen"), text: L("Systems, data and dependencies", "Systeme, Daten und Abhängigkeiten") },
        { icon: "map", name: L("Plan target and fallback", "Ziel und Rückweg planen"), text: L("Architecture and a safe way back", "Architektur und sicherer Rückweg") },
        { icon: "arrow-right-left", name: L("Move step by step", "Schrittweise umziehen"), text: L("Small, controlled moves", "In kleinen, kontrollierten Schritten") },
        { icon: "badge-check", name: L("Verify and hand over", "Prüfen und übergeben"), text: L("Tested and fully documented", "Getestet und vollständig dokumentiert") },
      ],
    },
    tools: {
      layout: "grid",
      heading: L("The right platform for your situation", "Die passende Plattform für Ihre Situation"),
      text: L("We recommend a provider based on your requirements, budget and where your data has to stay, not on a partnership.", "Wir empfehlen einen Anbieter nach Ihren Anforderungen, Ihrem Budget und dem Ort, an dem Ihre Daten bleiben müssen, nicht nach Partnerschaften."),
      groups: [
        { icon: "server", name: L("Cloud providers", "Cloud-Anbieter"), tools: ["AWS", "Azure", "googlecloud", "hetzner"] },
        { icon: "box", name: L("Containers and infrastructure as code", "Container und Infrastructure as Code"), tools: ["docker", "kubernetes", "terraform", "githubactions"] },
        { icon: "activity", name: L("Monitoring and edge", "Monitoring und Edge"), tools: ["grafana", "prometheus", "cloudflare"] },
      ],
    },
    options: {
      heading: L("Build it, run it together, or hand it over", "Aufbauen, gemeinsam betreiben oder übergeben"),
      text: L("You choose how much you want to run yourself. It can change later.", "Sie entscheiden, wie viel Sie selbst betreiben möchten. Das lässt sich später ändern."),
      cards: [
        { icon: "life-buoy", name: L("We run it for you", "Wir betreiben sie für Sie"), text: L("Monitoring, updates, backups and support from us.", "Monitoring, Updates, Backups und Support von uns.") },
        { icon: "users", name: L("Together with your IT team", "Gemeinsam mit Ihrem IT-Team"), text: L("We take agreed areas, your team handles the rest.", "Wir übernehmen festgelegte Bereiche, Ihr Team den Rest.") },
        { icon: "key-round", name: L("Handed over to your team", "Übergabe an Ihr Team"), text: L("Everything documented as code. The infrastructure is yours.", "Alles als Code dokumentiert. Die Infrastruktur gehört Ihnen.") },
      ],
    },
    control: {
      heading: L("Security and recovery built in", "Sicherheit und Wiederherstellung eingebaut"),
      log: {
        title: L("Operations log", "Betriebsprotokoll"),
        rows: [
          { time: "08:02", text: L("Release v2.4.1 to production", "Release v2.4.1 in Produktion"), status: "ok", label: L("Successful", "Erfolgreich") },
          { time: "09:30", text: L("Weekly restore test", "Wöchentlicher Wiederherstellungstest"), status: "ok", label: L("Passed", "Bestanden") },
          { time: "11:12", text: L("High load on the API", "Hohe Last auf der API"), status: "auto", label: L("Scaled up", "Hochskaliert") },
          { time: "13:45", text: L("New admin access requested", "Neuer Admin-Zugang angefragt"), status: "hand", label: L("Awaiting approval", "Wartet auf Freigabe") },
          { time: "23:00", text: L("TLS certificate renewed", "TLS-Zertifikat erneuert"), status: "auto", label: L("Automatic", "Automatisch") },
        ],
      },
      points: [
        { icon: "users", name: L("Roles and permissions", "Rollen und Berechtigungen"), text: L("Each person gets only the access they need.", "Jede Person erhält nur die Zugriffe, die sie braucht.") },
        { icon: "lock-keyhole", name: L("Encryption", "Verschlüsselung"), text: L("Data encrypted in transit and at rest.", "Daten bei der Übertragung und im Ruhezustand verschlüsselt.") },
        { icon: "activity", name: L("Logging and monitoring", "Logging und Monitoring"), text: L("Alerts reach us before your users notice.", "Warnungen erreichen uns, bevor Ihre Nutzer etwas merken.") },
        { icon: "refresh-cw", name: L("Tested restores", "Getestete Wiederherstellung"), text: L("Backups are restored on a schedule to prove they work.", "Backups werden regelmäßig wiederhergestellt, um zu zeigen, dass sie funktionieren.") },
      ],
    },
    extraFaq: [
      { q: L("What does cloud infrastructure include?", "Was gehört zur Cloud-Infrastruktur?"), a: L("Everything your application runs on: servers or containers, databases, networking, backups, deployment pipelines, monitoring and access control.", "Alles, worauf Ihre Anwendung läuft: Server oder Container, Datenbanken, Netzwerk, Backups, Deployment-Pipelines, Monitoring und Zugriffskontrolle.") },
      { q: L("How are backups checked?", "Wie werden Backups überprüft?"), a: L("We restore them on a schedule to prove they work, not just check that they exist, and we document how long a restore takes.", "Wir stellen sie regelmäßig wieder her, um zu zeigen, dass sie funktionieren, statt nur zu prüfen, ob sie existieren. Und wir dokumentieren, wie lange eine Wiederherstellung dauert.") },
      { q: L("Can we take over the infrastructure later?", "Können wir die Infrastruktur später selbst übernehmen?"), a: L("Yes. Everything is defined as code in a repository you own and is documented, so your team or another provider can take over at any time.", "Ja. Alles ist als Code in einem Repository definiert, das Ihnen gehört, und dokumentiert. So kann Ihr Team oder ein anderer Anbieter jederzeit übernehmen.") },
    ],
    cta: {
      heading: L("Would your infrastructure survive a bad day?", "Übersteht Ihre Infrastruktur einen schlechten Tag?"),
      text: L("We'll look at what you run today and tell you where the risks are.", "Wir sehen uns an, was Sie heute betreiben, und zeigen Ihnen, wo die Risiken liegen."),
    },
  },

  /* ------------------------------------------------------------------ data */
  data: {
    itemIcons: ["trending-up", "database", "lock-keyhole", "chart-column"],
    offeringsHeading: L("What we deliver", "Was wir liefern"),
    problem: {
      heading: L("When the data is there but the answers aren't", "Wenn Daten da sind, aber keine Antworten liefern"),
      text: L("Most companies have enough data. It's just scattered, incomplete and defined differently in every team.", "Die meisten Unternehmen haben genug Daten. Sie liegen nur verteilt, unvollständig und in jedem Team anders definiert vor."),
      before: [
        L("Data spread across spreadsheets and systems", "Daten verteilt auf Tabellen und Systeme"),
        L("Reports rebuilt by hand every month", "Berichte jeden Monat von Hand erstellt"),
        L("Different numbers in every department", "Unterschiedliche Zahlen je nach Abteilung"),
        L("Decisions made on gut feeling", "Entscheidungen aus dem Bauch heraus"),
      ],
      afterTitle: L("With reliable data", "Mit verlässlichen Daten"),
      after: [
        L("One shared source of truth", "Eine gemeinsame Datenbasis"),
        L("Dashboards that update themselves", "Dashboards, die sich selbst aktualisieren"),
        L("One metric, one definition", "Eine Kennzahl, eine Definition"),
        L("Decisions backed by data", "Entscheidungen auf Basis von Daten"),
      ],
    },
    flow: {
      heading: L("From scattered data to a dashboard", "Von verstreuten Daten zum Dashboard"),
      text: L("Quality is checked where the data comes in, so the numbers at the end can be trusted.", "Die Qualität wird dort geprüft, wo die Daten hereinkommen. So stimmen die Zahlen am Ende."),
      steps: [
        { icon: "plug", name: L("Connect sources", "Quellen anbinden"), text: L("CRM, ERP, spreadsheets, databases", "CRM, ERP, Tabellen, Datenbanken") },
        { icon: "filter", name: L("Clean and check", "Bereinigen und prüfen"), text: L("Errors caught at the source", "Fehler an der Quelle abfangen") },
        { icon: "merge", name: L("Combine", "Zusammenführen"), text: L("One model, clear definitions", "Ein Modell, klare Definitionen") },
        { icon: "trending-up", name: L("Analyse", "Auswerten"), text: L("Trends, forecasts, outliers", "Trends, Prognosen, Auffälligkeiten") },
        { icon: "layout-dashboard", name: L("Report", "Berichten"), text: L("Dashboards your team understands", "Dashboards, die Ihr Team versteht") },
      ],
    },
    tools: {
      layout: "grid",
      heading: L("We work with the data you already have", "Wir arbeiten mit den Daten, die Sie schon haben"),
      text: L("And with the reporting tools your team already uses, where that makes sense.", "Und mit den Reporting-Tools, die Ihr Team bereits nutzt, wo das sinnvoll ist."),
      groups: [
        { icon: "layers-2", name: L("Business systems", "Geschäftssysteme"), tools: ["hubspot", "sap", "googlesheets", "Excel"] },
        { icon: "database", name: L("Databases", "Datenbanken"), tools: ["postgresql", "mysql", "supabase", "python"] },
        { icon: "chart-column", name: L("Reporting", "Reporting"), tools: ["looker", "metabase", "grafana", "Power BI"] },
      ],
    },
    control: {
      heading: L("Numbers you can trust", "Zahlen, denen Sie vertrauen können"),
      log: {
        title: L("Data quality checks", "Datenqualitätsprüfung"),
        rows: [
          { time: "06:00", text: L("Order import: 12,480 rows checked", "Auftragsimport: 12.480 Zeilen geprüft"), status: "ok", label: L("Passed", "Bestanden") },
          { time: "06:02", text: L("Duplicate customers merged", "Doppelte Kunden zusammengeführt"), status: "auto", label: L("14 merged", "14 zusammengeführt") },
          { time: "06:03", text: L("Missing VAT IDs found", "Fehlende USt-IDs gefunden"), status: "hand", label: L("For review", "Zur Prüfung") },
          { time: "06:05", text: L("Sales dashboard refreshed", "Vertriebs-Dashboard aktualisiert"), status: "auto", label: L("Automatic", "Automatisch") },
          { time: "09:40", text: L("Access to payroll data requested", "Zugriff auf Gehaltsdaten angefragt"), status: "hand", label: L("Awaiting approval", "Wartet auf Freigabe") },
        ],
      },
      points: [
        { icon: "filter", name: L("Checked at the source", "An der Quelle geprüft"), text: L("Errors are caught before they reach a report.", "Fehler werden abgefangen, bevor sie in einem Bericht landen.") },
        { icon: "list-checks", name: L("One definition per metric", "Eine Definition pro Kennzahl"), text: L("Everyone means the same thing by 'revenue'.", "Alle meinen dasselbe, wenn sie „Umsatz“ sagen.") },
        { icon: "key-round", name: L("Access by role", "Zugriff nach Rolle"), text: L("People see the data their job requires.", "Jede Person sieht die Daten, die ihre Aufgabe erfordert.") },
        { icon: "shield-check", name: L("Careful with personal data", "Sorgfältig mit Personendaten"), text: L("Personal data minimised or pseudonymised in line with GDPR.", "Personenbezogene Daten DSGVO-gerecht minimiert oder pseudonymisiert.") },
      ],
    },
    areas: {
      heading: L("Data analysis for every department", "Datenanalyse für jede Abteilung"),
      items: [
        { icon: "trending-up", name: L("Sales", "Vertrieb"), text: L("Pipeline, win rates and forecasts.", "Pipeline, Abschlussquoten und Prognosen.") },
        { icon: "wallet", name: L("Finance", "Finanzen"), text: L("Revenue, costs and cash flow at a glance.", "Umsatz, Kosten und Liquidität im Blick.") },
        { icon: "truck", name: L("Operations", "Betrieb"), text: L("Capacity, stock and processes.", "Auslastung, Lager und Abläufe.") },
        { icon: "megaphone", name: L("Marketing", "Marketing"), text: L("Compare campaigns and channels.", "Kampagnen und Kanäle vergleichen.") },
      ],
    },
    extraFaq: [
      { q: L("What is AI-supported data analysis?", "Was ist KI-gestützte Datenanalyse?"), a: L("Using machine learning on top of clean data, for example to forecast demand, spot unusual transactions or group customers. It only works when the data underneath is reliable, so that's where we start.", "Maschinelles Lernen auf Basis sauberer Daten, zum Beispiel um Nachfrage vorherzusagen, ungewöhnliche Transaktionen zu erkennen oder Kunden zu gruppieren. Das funktioniert nur mit verlässlichen Daten, deshalb beginnen wir dort.") },
      { q: L("What do we need to get started?", "Was brauchen wir für den Start?"), a: L("Access to the systems where your data lives, such as your CRM, ERP or spreadsheets, and one clear question you want answered.", "Zugriff auf die Systeme, in denen Ihre Daten liegen, etwa CRM, ERP oder Tabellen, und eine klare Frage, die Sie beantwortet haben möchten.") },
      { q: L("How soon do we get a first dashboard?", "Wann gibt es ein erstes Dashboard?"), a: L("For a focused question, often within a few weeks. It depends mostly on how many sources need to be connected and how clean they are.", "Für eine klar umrissene Frage oft nach wenigen Wochen. Es hängt vor allem davon ab, wie viele Quellen angebunden werden müssen und wie sauber sie sind.") },
    ],
    cta: {
      heading: L("Which question can't your data answer yet?", "Welche Frage können Ihre Daten noch nicht beantworten?"),
      text: L("Tell us. We'll tell you what it takes to answer it reliably.", "Erzählen Sie uns davon. Wir sagen Ihnen, was es braucht, um sie verlässlich zu beantworten."),
    },
  },

  /* ------------------------------------------------------------------ marketing */
  marketing: {
    itemIcons: ["search", "megaphone", "share-2", "chart-line"],
    offeringsHeading: L("What we take care of", "Was wir übernehmen"),
    problem: {
      heading: L("When marketing costs a lot and brings few enquiries", "Wenn Marketing viel kostet und wenig Anfragen bringt"),
      text: L("Many companies invest in campaigns without knowing which of them actually lead to enquiries.", "Viele Unternehmen investieren in Kampagnen, ohne zu wissen, welche davon wirklich zu Anfragen führen."),
      before: [
        L("Campaigns without a clear goal", "Kampagnen ohne klares Ziel"),
        L("Tracking with gaps", "Lückenhaftes Tracking"),
        L("A website that brings few enquiries", "Eine Website mit wenigen Anfragen"),
        L("Reports full of numbers but no conclusions", "Berichte voller Zahlen, aber ohne Aussage"),
      ],
      afterTitle: L("With structured marketing", "Mit strukturiertem Marketing"),
      after: [
        L("A measurable goal for every activity", "Ein messbares Ziel für jede Maßnahme"),
        L("Clean, consent-based tracking", "Sauberes, einwilligungsbasiertes Tracking"),
        L("Budget moved to what brings enquiries", "Budget dort, wo Anfragen entstehen"),
        L("Reports in plain language", "Berichte in klarer Sprache"),
      ],
    },
    tools: {
      layout: "grid",
      heading: L("The right channels for your audience", "Die richtigen Kanäle für Ihre Zielgruppe"),
      text: L("We pick channels based on where your customers are, then measure each one against your goal.", "Wir wählen Kanäle danach aus, wo Ihre Kunden sind, und messen jeden an Ihrem Ziel."),
      groups: [
        { icon: "search", name: L("Search", "Suche"), tools: ["googleads", "googlesearchconsole"] },
        { icon: "share-2", name: L("Social media", "Social Media"), tools: ["LinkedIn", "meta", "instagram"] },
        { icon: "chart-line", name: L("Analytics and tracking", "Analytics und Tracking"), tools: ["googleanalytics", "googletagmanager"] },
        { icon: "mail", name: L("CRM and email", "CRM und E-Mail"), tools: ["hubspot", "mailchimp", "brevo"] },
      ],
    },
    control: {
      heading: L("Measured properly, with consent", "Sauber gemessen, mit Einwilligung"),
      log: {
        title: L("Tracking events", "Tracking-Ereignisse"),
        rows: [
          { time: "10:02", text: L("Page view: service page", "Seitenaufruf: Leistungsseite"), status: "auto", label: L("Recorded", "Erfasst") },
          { time: "10:03", text: L("Click: 'Discuss your project'", "Klick: „Projekt besprechen“"), status: "auto", label: L("Recorded", "Erfasst") },
          { time: "10:06", text: L("Contact form sent", "Kontaktformular gesendet"), status: "ok", label: L("Conversion", "Conversion") },
          { time: "10:15", text: L("Visitor declined cookies", "Besucher hat Cookies abgelehnt"), status: "hand", label: L("Not tracked", "Nicht erfasst") },
          { time: "Mo", text: L("Weekly report", "Wochenbericht"), status: "ok", label: L("Sent", "Versendet") },
        ],
      },
      points: [
        { icon: "shield-check", name: L("Consent first", "Einwilligung zuerst"), text: L("Nothing is tracked until a visitor agrees.", "Nichts wird erfasst, bevor Besucher zustimmen.") },
        { icon: "target", name: L("Enquiries, not clicks", "Anfragen statt Klicks"), text: L("We measure what matters to your business.", "Wir messen, was für Ihr Geschäft zählt.") },
        { icon: "file-search", name: L("Plain reports", "Klare Berichte"), text: L("What worked, what didn't, what we change next.", "Was funktioniert hat, was nicht, und was wir als Nächstes ändern.") },
        { icon: "key-round", name: L("Your accounts", "Ihre Konten"), text: L("Ad and analytics accounts stay in your name.", "Werbe- und Analytics-Konten bleiben auf Ihren Namen.") },
      ],
    },
    extraFaq: [
      { q: L("How do you measure success?", "Wie messen Sie den Erfolg?"), a: L("Against goals we agree at the start, usually qualified enquiries or sales rather than clicks, tracked with consent-based analytics.", "An Zielen, die wir zu Beginn festlegen, meist qualifizierte Anfragen oder Verkäufe statt Klicks, gemessen mit einwilligungsbasiertem Tracking.") },
      { q: L("Which channels do you work with?", "Mit welchen Kanälen arbeiten Sie?"), a: L("Search (SEO and Google Ads), social media such as LinkedIn, Meta and Instagram, and email, chosen by where your customers are.", "Suche (SEO und Google Ads), Social Media wie LinkedIn, Meta und Instagram sowie E-Mail, ausgewählt danach, wo Ihre Kunden sind.") },
      { q: L("What do you need from us to start?", "Was benötigen Sie von uns für den Start?"), a: L("Access to your website analytics and ad accounts if you have them, your goals, and an hour to walk us through your customers and your offer.", "Zugriff auf Ihre Website-Analyse und Werbekonten, falls vorhanden, Ihre Ziele und eine Stunde, in der Sie uns Ihre Kunden und Ihr Angebot vorstellen.") },
    ],
    cta: {
      heading: L("Spending on marketing without knowing what works?", "Sie investieren in Marketing, ohne zu wissen, was wirkt?"),
      text: L("Let's set clear goals and the tracking to measure them.", "Lassen Sie uns klare Ziele festlegen und das Tracking, um sie zu messen."),
    },
  },
};
