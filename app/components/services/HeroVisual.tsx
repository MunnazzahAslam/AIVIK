import type { Locale } from "@/i18n/routing";
import type { Service } from "@/data/services";
import Icon, { type IconName } from "./Icon";

/**
 * The picture in each service page's hero: one concrete example of the work, drawn as product UI.
 * Every value in it is sample data, and the frame says so.
 */

type T = (en: string, de: string) => string;

function Frame({ title, status, children, label }: { title: string; status: string; children: React.ReactNode; label: string }) {
  return (
    <figure className="sv-vis" aria-label={label}>
      <div className="sv-vis-head">
        <span>{title}</span>
        <span className="sv-live">{status}</span>
      </div>
      {children}
    </figure>
  );
}

function Step({ icon, strong, rest }: { icon: IconName; strong: string; rest: string }) {
  return (
    <div className="sv-vis-step">
      <Icon name={icon} size={18} />
      <div>
        <b>{strong}</b> <span>· {rest}</span>
      </div>
    </div>
  );
}

function AiVisual({ t }: { t: T }) {
  return (
    <Frame title={t("Example: appointment request", "Beispiel: Terminanfrage")} status={t("Running", "Läuft")} label={t("Example: a customer request handled step by step", "Beispiel: eine Kundenanfrage wird Schritt für Schritt bearbeitet")}>
      <div className="sv-vis-mail">
        <div className="sv-vis-meta">
          <span>{t("From: S. Krüger", "Von: S. Krüger")}</span>
          <span>09:12</span>
        </div>
        <div className="sv-vis-subj">{t("Move my Tuesday appointment?", "Termin am Dienstag verschieben?")}</div>
        <div className="sv-vis-body">{t("Hello, I can't make Tuesday after all. Would Thursday morning work? Best regards", "Guten Tag, am Dienstag kann ich leider nicht. Ginge auch Donnerstagvormittag? Viele Grüße")}</div>
      </div>
      <div className="sv-vis-rail">
        <Step icon="brain-circuit" strong={t("Need recognised", "Anliegen erkannt")} rest={t("change of appointment", "Terminänderung")} />
        <Step icon="database" strong={t("Customer found in CRM", "Kundin im CRM gefunden")} rest={t("booked for Tue 14:00", "Termin Di 14:00")} />
        <Step icon="calendar-check" strong={t("Calendar checked", "Kalender geprüft")} rest={t("Thu 10:30 is free", "Do 10:30 frei")} />
      </div>
      <div className="sv-vis-draft">
        <div className="sv-vis-meta">
          <span>{t("Draft reply", "Antwortentwurf")}</span>
          <span className="sv-pill sv-pill-wait">
            <Icon name="user-check" size={13} stroke={2} /> {t("Awaiting approval", "Wartet auf Freigabe")}
          </span>
        </div>
        <p>{t("Hello Ms Krüger, Thursday at 10:30 is free. Shall I move your appointment?", "Guten Tag Frau Krüger, Donnerstag um 10:30 Uhr ist frei. Soll ich Ihren Termin dorthin verschieben?")}</p>
        <div className="sv-vis-acts">
          <span className="sv-mini sv-mini-blue">{t("Approve and send", "Freigeben und senden")}</span>
          <span className="sv-mini sv-mini-ghost">{t("Edit", "Bearbeiten")}</span>
        </div>
      </div>
    </Frame>
  );
}

function SoftwareVisual({ t }: { t: T }) {
  const rows: [string, string, "ok" | "auto" | "hand"][] = [
    ["#4821", t("Bauer GmbH", "Bauer GmbH"), "auto"],
    ["#4820", t("Lindner & Co.", "Lindner & Co."), "ok"],
    ["#4819", t("Krüger Praxis", "Praxis Krüger"), "hand"],
    ["#4818", t("Nordhaus AG", "Nordhaus AG"), "ok"],
  ];
  const label = { auto: t("In progress", "In Bearbeitung"), ok: t("Shipped", "Versandt"), hand: t("Question", "Rückfrage") };
  return (
    <Frame title={t("Example: customer portal", "Beispiel: Kundenportal")} status={t("Live", "Live")} label={t("Example: a custom customer portal", "Beispiel: ein individuelles Kundenportal")}>
      <div className="sv-vis-app">
        <div className="sv-vis-url">
          <i />
          <i />
          <i />
          <span>{t("portal.your-company.com", "portal.ihre-firma.de")}</span>
        </div>
        <div className="sv-vis-appbody">
          <div className="sv-vis-side" aria-hidden="true">
            <Icon name="layout-dashboard" size={17} />
            <Icon name="package" size={17} />
            <Icon name="users" size={17} />
            <Icon name="settings" size={17} />
          </div>
          <div className="sv-vis-main">
            <div className="sv-vis-h">{t("Orders", "Aufträge")}</div>
            <div className="sv-vis-kpis">
              <div>
                <small>{t("Open", "Offen")}</small>
                <b>18</b>
              </div>
              <div>
                <small>{t("Shipped today", "Heute versandt")}</small>
                <b>42</b>
              </div>
              <div>
                <small>{t("Questions", "Rückfragen")}</small>
                <b>3</b>
              </div>
            </div>
            <div className="sv-vis-table">
              {rows.map(([id, name, st]) => (
                <div key={id}>
                  <span className="sv-mono">{id}</span>
                  <span>{name}</span>
                  <em className={`sv-st sv-st-${st}`}>{label[st]}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function CloudVisual({ t }: { t: T }) {
  const steps: [IconName, string, string][] = [
    ["git-branch", t("Commit a3f9c2e", "Commit a3f9c2e"), t("fix checkout timeout", "Checkout-Timeout behoben")],
    ["package", t("Build", "Build"), "1 m 12 s"],
    ["list-checks", t("Tests", "Tests"), t("128 of 128 passed", "128 von 128 bestanden")],
    ["cloud-upload", t("Deploy", "Deploy"), t("eu-central-1 (Frankfurt)", "eu-central-1 (Frankfurt)")],
    ["activity", t("Health check", "Health Check"), "200 OK"],
  ];
  return (
    <Frame title={t("Example: release pipeline", "Beispiel: Release-Pipeline")} status={t("Successful", "Erfolgreich")} label={t("Example: an automated release pipeline", "Beispiel: eine automatisierte Release-Pipeline")}>
      <div className="sv-vis-pipe">
        {steps.map(([icon, a, b]) => (
          <div key={a} className="sv-vis-pipestep">
            <span className="sv-vis-dot">
              <Icon name="check" size={13} stroke={2.4} />
            </span>
            <Icon name={icon} size={17} />
            <b>{a}</b>
            <span>{b}</span>
          </div>
        ))}
      </div>
      <div className="sv-vis-status">
        <div>
          <small>API</small>
          <b className="sv-ok">{t("Operational", "Betriebsbereit")}</b>
        </div>
        <div>
          <small>{t("Database", "Datenbank")}</small>
          <b className="sv-ok">{t("Operational", "Betriebsbereit")}</b>
        </div>
        <div>
          <small>{t("Last backup", "Letztes Backup")}</small>
          <b>{t("Today 03:00", "Heute 03:00")}</b>
        </div>
      </div>
      <p className="sv-vis-foot">
        <Icon name="refresh-cw" size={14} /> {t("Rollback to v2.4.0 ready", "Rollback auf v2.4.0 bereit")}
      </p>
    </Frame>
  );
}

function DataVisual({ t }: { t: T }) {
  const pts = [32, 38, 35, 44, 41, 52, 49, 58, 63, 60, 71, 78];
  const w = 300;
  const h = 110;
  const step = w / (pts.length - 1);
  const y = (v: number) => h - (v / 90) * h;
  const line = pts.map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const months = t("J F M A M J J A S O N D", "J F M A M J J A S O N D").split(" ");
  return (
    <Frame title={t("Example: sales dashboard", "Beispiel: Vertriebs-Dashboard")} status={t("Updated 5 min ago", "Vor 5 Min. aktualisiert")} label={t("Example: a sales dashboard built from several data sources", "Beispiel: ein Vertriebs-Dashboard aus mehreren Datenquellen")}>
      <div className="sv-vis-dash">
        <div className="sv-vis-meta">
          <b className="sv-vis-h" style={{ margin: 0 }}>
            {t("Revenue by month", "Umsatz nach Monat")}
          </b>
          <span className="sv-chip-sm">2026</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h + 18}`} className="sv-vis-chart" aria-hidden="true">
          <defs>
            <linearGradient id="svArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2563EB" stopOpacity="0.35" />
              <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#1C2A44" strokeWidth="1" />
          ))}
          <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#svArea)" />
          <path d={line} fill="none" stroke="#5B8DEF" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx={w} cy={y(pts[pts.length - 1])} r="4" fill="#fff" stroke="#2563EB" strokeWidth="2" />
          {months.map((m, i) => (
            <text key={i} x={i * step} y={h + 15} fontSize="9" fill="#6F82A0" textAnchor={i === 0 ? "start" : i === months.length - 1 ? "end" : "middle"}>
              {m}
            </text>
          ))}
        </svg>
      </div>
      <div className="sv-vis-status">
        <div>
          <small>{t("Sources", "Quellen")}</small>
          <b>{t("CRM, ERP, Excel", "CRM, ERP, Excel")}</b>
        </div>
        <div>
          <small>{t("Quality checks", "Prüfungen")}</small>
          <b className="sv-ok">{t("38 of 38 passed", "38 von 38 ok")}</b>
        </div>
        <div>
          <small>{t("Forecast Q1", "Prognose Q1")}</small>
          <b>{t("Rising", "Steigend")}</b>
        </div>
      </div>
    </Frame>
  );
}

function MarketingVisual({ t }: { t: T }) {
  const funnel: [string, string, number][] = [
    [t("Visits", "Besuche"), t("4,820", "4.820"), 100],
    [t("Clicked 'Contact'", "Klick auf „Kontakt“"), "312", 38],
    [t("Enquiries", "Anfragen"), "46", 14],
  ];
  return (
    <Frame title={t("Example: campaign report", "Beispiel: Kampagnenbericht")} status={t("With consent", "Mit Einwilligung")} label={t("Example: a campaign measured from visit to enquiry", "Beispiel: eine Kampagne, gemessen vom Besuch bis zur Anfrage")}>
      <div className="sv-vis-dash">
        <div className="sv-vis-meta">
          <b className="sv-vis-h" style={{ margin: 0 }}>
            {t("Spring campaign", "Frühjahrskampagne")}
          </b>
          <span className="sv-chip-sm">{t("30 days", "30 Tage")}</span>
        </div>
        <div className="sv-vis-funnel">
          {funnel.map(([name, n, pct]) => (
            <div key={name}>
              <div className="sv-vis-meta">
                <span>{name}</span>
                <b>{n}</b>
              </div>
              <div className="sv-vis-bar">
                <i style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="sv-vis-events">
        <div>
          <span className="sv-mono">generate_lead</span>
          <span>{t("Contact form", "Kontaktformular")}</span>
          <em className="sv-st sv-st-ok">{t("Conversion", "Conversion")}</em>
        </div>
        <div>
          <span className="sv-mono">cta_click</span>
          <span>{t("Service page", "Leistungsseite")}</span>
          <em className="sv-st sv-st-auto">{t("Recorded", "Erfasst")}</em>
        </div>
      </div>
    </Frame>
  );
}

export default function HeroVisual({ id, locale }: { id: Service["id"]; locale: Locale }) {
  const t: T = (en, de) => (locale === "de" ? de : en);
  switch (id) {
    case "ai":
      return <AiVisual t={t} />;
    case "software":
      return <SoftwareVisual t={t} />;
    case "cloud":
      return <CloudVisual t={t} />;
    case "data":
      return <DataVisual t={t} />;
    case "marketing":
      return <MarketingVisual t={t} />;
  }
}
