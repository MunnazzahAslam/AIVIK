import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import { SERVICES, SERVICES_BASE, servicePath } from "@/data/services";
import { OVERVIEW, SERVICE_ROLES } from "@/data/services-overview";
import { USE_CASES, siteUrl, useCasePath } from "@/data/use-cases";
import UseCaseCard from "@/app/components/use-cases/UseCaseCard";
import AskAssistantButton from "@/app/components/use-cases/AskAssistantButton";
import { TrackedLink } from "@/app/components/TrackedLink";
import Icon, { type IconName } from "@/app/components/services/Icon";
import { Band, Tile, Tool } from "@/app/components/services/parts";
import { BRAND_ICONS } from "@/app/components/services/brand-icons";
import { SERVICE_SECTIONS } from "@/data/service-sections";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ServicePages" });
  const url = siteUrl(locale, SERVICES_BASE[locale]);

  return {
    title: t("index.metaTitle"),
    description: t("index.metaDescription"),
    alternates: {
      canonical: url,
      languages: {
        en: siteUrl("en", SERVICES_BASE.en),
        de: siteUrl("de", SERVICES_BASE.de),
        "x-default": siteUrl("en", SERVICES_BASE.en),
      },
    },
    openGraph: { type: "website", url, siteName: "AIXIK", title: `${t("index.metaTitle")} | AIXIK`, description: t("index.metaDescription"), locale: locale === "de" ? "de_DE" : "en_EU", images: ["/opengraph-image"] },
  };
}

export default async function ServicesIndex({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ServicePages");
  const tCases = await getTranslations("UseCases");
  const o = OVERVIEW;
  const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
  const trust = t.raw("trust") as string[];
  const trustIcons: IconName[] = ["code", "shield-check", "users", "life-buoy"];
  const ctaPoints = t.raw("ctaPoints") as string[];

  const url = siteUrl(locale, SERVICES_BASE[locale]);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: o.heading[locale],
      url,
      itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title[locale], url: siteUrl(locale, servicePath(locale, s)) })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: o.faq.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
    },
  ];

  return (
    <main>
      <Nav />
      <article className="ed-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Hero: type only */}
        <section data-theme="dark" className="sv-hero ed-hero">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="ed-display">{o.heading[locale]}</h1>
            <div className="ed-hero-foot">
              <p className="ed-lead">{o.lead[locale]}</p>
              <div className="ed-actions">
                <TrackedLink href="/#contact" className="uc-btn uc-btn-primary" ctaType="quote" location="services_hero">
                  {t("ctaContact")}
                </TrackedLink>
                <AskAssistantButton label={t("ctaAsk")} message={t("index.askMessage")} location="services_hero" />
              </div>
            </div>
            <ul className="sv-trust" aria-label={t("trustLabel")}>
              {trust.map((item, n) => (
                <li key={item}>
                  <Icon name={trustIcons[n] ?? "check"} size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The five services, as a contents index */}
        <section data-theme="dark" className="sv-dark ed-index">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="ed-h2">{o.index.heading[locale]}</h2>
            <ol className="ed-list">
              {o.index.rows.map((r, n) => {
                const s = byId[r.service];
                return (
                  <li key={r.service}>
                    <Link href={servicePath(locale, s)} className="ed-row">
                      <span className="ed-num" aria-hidden="true">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <span className="ed-name">
                        <Tile icon={SERVICE_ROLES[r.service].icon} size={24} />
                        <span className="ed-title">{s.title[locale]}</span>
                        <span className="ed-role">{SERVICE_ROLES[r.service].role[locale]}</span>
                      </span>
                      <span className="ed-detail">
                        <span className="ed-quote">{locale === "de" ? `„${r.problem[locale]}“` : `“${r.problem[locale]}”`}</span>
                        <span className="ed-step">
                          <b>{o.firstStep.label[locale]}:</b> {o.firstStep.rows[r.service][locale]}
                        </span>
                        <span className="sv-tools ed-tools">
                          {SERVICE_SECTIONS[r.service].tools.groups
                            .flatMap((g) => g.tools)
                            .filter((id) => id in BRAND_ICONS)
                            .slice(0, 3)
                            .map((id) => (
                              <Tool key={id} id={id} />
                            ))}
                        </span>
                      </span>
                      <Icon name="arrow-up-right" size={28} stroke={1.5} className="ed-go" />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="sv-brandnote">{t("brandsNote")}</p>
          </div>
        </section>

        {/* One team */}
        <section data-theme="light" className="sv-light ed-team">
          <div className="max-w-6xl mx-auto px-6">
            <div className="ed-team-grid">
              <h2 className="ed-statement">{o.together.heading[locale]}</h2>
              <div>
                <p className="ed-lead ed-lead-dark">{o.together.text[locale]}</p>
                <ul className="sv-rows">
                  {o.together.points.map((p) => (
                    <li key={p.name.en}>
                      <Tile icon={p.icon} size={20} />
                      <div>
                        <h3 className="sv-h4">{p.name[locale]}</h3>
                        <p className="sv-p">{p.text[locale]}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section data-theme="dark" className="ed-work">
          <div className="max-w-6xl mx-auto px-6">
            <div className="ed-work-head">
              <h2 className="ed-h2">{t("built")}</h2>
              <p className="ed-small">{o.casesText[locale]}</p>
            </div>
            <div className="uc-grid ed-cases mt-12">
              {USE_CASES.slice(0, 3).map((u) => (
                <UseCaseCard
                  key={u.id}
                  href={useCasePath(locale, u)}
                  brand={u.brand}
                  headline={u.headline[locale]}
                  industry={u.industry[locale]}
                  proves={u.proves[locale]}
                  viewLabel={tCases("card.view")}
                  poster={u.video.poster}
                  teaser={u.video.teaser}
                  as="h3"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Questions: same as the service pages */}
        <Band tone="light">
          <div className="sv-split">
            <div>
              <h2 className="sv-h2">{t("faqHeading")}</h2>
              <p className="sv-lead">{t("faqText")}</p>
            </div>
            <div className="sv-faq">
              {o.faq.map((f, i) => (
                <details key={f.q.en} open={i === 0}>
                  <summary>
                    {f.q[locale]}
                    <Icon name="plus" size={20} />
                  </summary>
                  <p>{f.a[locale]}</p>
                </details>
              ))}
            </div>
          </div>
        </Band>

        {/* Closing call to action: same as the service pages */}
        <section data-theme="dark" className="sv-cta">
          <div className="max-w-6xl mx-auto px-6 sv-cta-grid">
            <div>
              <h2 className="sv-h2">{o.cta.heading[locale]}</h2>
              <p className="sv-lead">{o.cta.text[locale]}</p>
              <div className="sv-ctas">
                <TrackedLink href="/#contact" className="uc-btn sv-btn-white" ctaType="quote" location="services_bottom">
                  {t("ctaContact")}
                </TrackedLink>
                <AskAssistantButton label={t("ctaAsk")} message={t("index.askMessage")} location="services_bottom" />
              </div>
            </div>
            <ul>
              {ctaPoints.map((p) => (
                <li key={p}>
                  <Icon name="check" size={20} stroke={2.2} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}
