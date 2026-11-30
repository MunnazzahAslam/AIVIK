import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { SERVICES, SERVICES_BASE, servicePath, type Service } from "@/data/services";
import { SERVICE_SECTIONS, type ServiceSections } from "@/data/service-sections";
import { USE_CASES, siteUrl, useCasePath } from "@/data/use-cases";
import { getPosts, type PostSummary } from "@/lib/blog";
import UseCaseCard from "../use-cases/UseCaseCard";
import AskAssistantButton from "../use-cases/AskAssistantButton";
import { TrackedAnchor, TrackedLink } from "../TrackedLink";
import { BOOKING_URL } from "@/lib/booking";
import PostCard from "../blog/PostCard";
import HeroVisual from "./HeroVisual";
import Icon, { type IconName } from "./Icon";
import { BRAND_ICONS, type BrandId } from "./brand-icons";

type Tone = "dark" | "light";

/** One full-width band of the page. Bands alternate dark and light; data-theme lets the nav follow. */
function Band({ tone, children, className = "" }: { tone: Tone; children: React.ReactNode; className?: string }) {
  return (
    <section data-theme={tone} className={`sv-sec sv-${tone} ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

function Tile({ icon, size = 22 }: { icon: IconName; size?: number }) {
  return (
    <span className="sv-tile">
      <Icon name={icon} size={size} />
    </span>
  );
}

/** A tool, with its logo where Simple Icons has one, otherwise by name. */
function Tool({ id }: { id: string }) {
  const brand = id in BRAND_ICONS ? BRAND_ICONS[id as BrandId] : null;
  // Brands without a free logo get a neutral initial, so the row stays even without imitating their mark.
  if (!brand)
    return (
      <span className="sv-tool">
        <span className="sv-tool-logo sv-tool-mono" aria-hidden="true">
          {id.charAt(0)}
        </span>
        {id}
      </span>
    );
  return (
    <span className="sv-tool">
      <span className="sv-tool-logo" style={{ background: brand.bg }}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d={brand.path} fill={brand.fg} />
        </svg>
      </span>
      {brand.title}
    </span>
  );
}

/**
 * One service, in the same order for every service, skipping sections it has no content for:
 * hero, the problem, what we offer, how it flows (or the options), tools, use cases, control,
 * areas, how we work, questions, more, and a closing call to action.
 */
export default async function ServicePage({ service: s, locale }: { service: Service; locale: Locale }) {
  const t = await getTranslations("ServicePages");
  const tCases = await getTranslations("UseCases");
  const tBlog = await getTranslations("Blog");
  const x: ServiceSections = SERVICE_SECTIONS[s.id];
  const title = s.title[locale];
  // The contact form reads ?service= and preselects the matching option.
  const contactHref = s.formOption ? `/?service=${s.formOption}#contact` : "/#contact";
  const trust = t.raw("trust") as string[];
  const trustIcons: IconName[] = ["code", "shield-check", "users", "life-buoy"];
  const ctaPoints = t.raw("ctaPoints") as string[];
  const cases = USE_CASES.filter((u) => u.service === s.id);
  const faq = [...s.faq, ...x.extraFaq];

  // Articles come from the CMS; the page still renders if it can't be reached.
  let posts: PostSummary[] = [];
  if (s.articles?.length) {
    try {
      const all = await getPosts(locale);
      posts = s.articles.flatMap((slug) => all.filter((p) => p.slug === slug)).slice(0, 2);
    } catch {
      posts = [];
    }
  }

  const url = siteUrl(locale, servicePath(locale, s));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title,
      serviceType: title,
      description: s.meta.description[locale],
      url,
      areaServed: "Europe",
      provider: { "@type": "Organization", name: "AIXIK", url: "https://aixik.eu" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: title,
        itemListElement: s.items.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.name[locale] } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
    },
  ];

  /* ---------- the sections, each a function of its tone ---------- */

  const problem = (tone: Tone) => (
    <Band tone={tone} key="problem">
      <div className="sv-split">
        <div>
          <h2 className="sv-h2">{x.problem.heading[locale]}</h2>
          <p className="sv-lead">{x.problem.text[locale]}</p>
        </div>
        <div className="sv-compare">
          <div>
            <h3 className="sv-h4">
              <Icon name="clock-alert" size={19} /> {t("before")}
            </h3>
            <ul>
              {x.problem.before.map((b) => (
                <li key={b.en}>
                  <Icon name="x" size={16} stroke={2} className="sv-x" />
                  {b[locale]}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="sv-h4 sv-accent">
              <Icon name="sparkles" size={19} /> {x.problem.afterTitle[locale]}
            </h3>
            <ul>
              {x.problem.after.map((a) => (
                <li key={a.en}>
                  <Icon name="check" size={16} stroke={2.2} className="sv-check" />
                  {a[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Band>
  );

  const offerings = (tone: Tone) => (
    <Band tone={tone} key="offerings">
      <h2 className="sv-h2">{x.offeringsHeading[locale]}</h2>
      <p className="sv-lead">{s.intro[locale]}</p>
      <ul className="sv-offers">
        {s.items.map((item, i) => (
          <li key={item.name.en}>
            <Tile icon={x.itemIcons[i]} size={24} />
            <div>
              <h3 className="sv-h3">{item.name[locale]}</h3>
              <p className="sv-p">{item.text[locale]}</p>
            </div>
          </li>
        ))}
      </ul>
    </Band>
  );

  const flow = (tone: Tone) =>
    x.flow && (
      <Band tone={tone} key="flow">
        <div className="sv-center">
          <h2 className="sv-h2">{x.flow.heading[locale]}</h2>
          <p className="sv-lead">{x.flow.text[locale]}</p>
        </div>
        <ol className="sv-flow" style={{ "--n": x.flow.steps.length } as React.CSSProperties}>
          {x.flow.steps.map((step, i) => (
            <li key={step.name.en}>
              <span className="sv-node">
                <Icon name={step.icon} size={28} />
                <span className="sv-num" aria-hidden="true">
                  {i + 1}
                </span>
              </span>
              <h3 className="sv-h4">{step.name[locale]}</h3>
              <p className="sv-p sv-small">{step.text[locale]}</p>
            </li>
          ))}
        </ol>
      </Band>
    );

  const options = (tone: Tone) =>
    x.options && (
      <Band tone={tone} key="options">
        <h2 className="sv-h2">{x.options.heading[locale]}</h2>
        <p className="sv-lead">{x.options.text[locale]}</p>
        <ul className="sv-options">
          {x.options.cards.map((c) => (
            <li key={c.name.en}>
              <Tile icon={c.icon} />
              <h3 className="sv-h3">{c.name[locale]}</h3>
              <p className="sv-p">{c.text[locale]}</p>
            </li>
          ))}
        </ul>
      </Band>
    );

  const tools = (tone: Tone) => (
    <Band tone={tone} key="tools">
      {x.tools.layout === "hub" ? (
        <div className="sv-split sv-split-center">
          <div>
            <h2 className="sv-h2">{x.tools.heading[locale]}</h2>
            <p className="sv-lead">{x.tools.text[locale]}</p>
            {x.tools.note && (
              <p className="sv-fine">
                <Icon name="info" size={17} />
                {x.tools.note[locale]}
              </p>
            )}
          </div>
          <div className="sv-hub">
            <svg className="sv-hub-lines" viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true">
              <g fill="none" strokeWidth="1.5" strokeDasharray="5 6">
                <path d="M300 240 C 240 240, 230 90, 170 90" />
                <path d="M300 240 C 360 240, 370 90, 430 90" />
                <path d="M300 240 C 240 240, 230 390, 170 390" />
                <path d="M300 240 C 360 240, 370 390, 430 390" />
              </g>
            </svg>
            <div className="sv-hub-core" aria-hidden="true">
              <span>
                AIXIK<i />
              </span>
            </div>
            {x.tools.groups.map((g, i) => (
              <div key={g.name.en} className={`sv-hub-sat sv-hub-s${i + 1}`}>
                <h3 className="sv-h4">
                  <Icon name={g.icon} size={18} /> {g.name[locale]}
                </h3>
                <div className="sv-tools">
                  {g.tools.map((id) => (
                    <Tool key={id} id={id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <h2 className="sv-h2">{x.tools.heading[locale]}</h2>
          <p className="sv-lead">{x.tools.text[locale]}</p>
          <div className="sv-toolgrid" style={{ "--n": x.tools.groups.length } as React.CSSProperties}>
            {x.tools.groups.map((g) => (
              <div key={g.name.en}>
                <h3 className="sv-h4">
                  <Icon name={g.icon} size={18} /> {g.name[locale]}
                </h3>
                <div className="sv-tools">
                  {g.tools.map((id) => (
                    <Tool key={id} id={id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          {x.tools.checks && (
            <ul className="sv-checks">
              {x.tools.checks.map((c) => (
                <li key={c.en}>
                  <Icon name="check" size={17} stroke={2.2} className="sv-check" />
                  {c[locale]}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <p className="sv-brandnote">{t("brandsNote")}</p>

      {cases.length > 0 && (
        <div className="sv-cases">
          <div className="sv-headrow">
            <h2 className="sv-h2">{t("built")}</h2>
            <p className="sv-p">{t("builtText")}</p>
          </div>
          <div className="uc-grid mt-10">
            {cases.map((u) => (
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
      )}

      {/* Mid-page call to action */}
      <div className="sv-midcta">
        <div>
          <h2 className="sv-h3">{t("midHeading")}</h2>
          <p className="sv-p">{t("midText")}</p>
        </div>
        <TrackedLink href={contactHref} className="uc-btn uc-btn-primary shrink-0" ctaType="quote" location="service_mid" service={s.id}>
          {t("ctaContact")}
        </TrackedLink>
      </div>
    </Band>
  );

  const control = (tone: Tone) => (
    <Band tone={tone} key="control">
      <div className="sv-split sv-split-center sv-split-rev">
        <figure className="sv-log" aria-label={`${t("example")}: ${x.control.log.title[locale]}`}>
          <div className="sv-log-head">
            <b>{x.control.log.title[locale]}</b>
            <span>{t("example")}</span>
          </div>
          {x.control.log.rows.map((r, i) => (
            <div className="sv-log-row" key={i}>
              <time>{r.time}</time>
              <span>{r.text[locale]}</span>
              <em className={`sv-st sv-st-${r.status}`}>{r.label[locale]}</em>
            </div>
          ))}
        </figure>
        <div>
          <h2 className="sv-h2">{x.control.heading[locale]}</h2>
          <ul className="sv-rows">
            {x.control.points.map((p) => (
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
    </Band>
  );

  const areas = (tone: Tone) =>
    x.areas && (
      <Band tone={tone} key="areas">
        <h2 className="sv-h2">{x.areas.heading[locale]}</h2>
        <ul className="sv-areas">
          {x.areas.items.map((a) => (
            <li key={a.name.en}>
              <Tile icon={a.icon} />
              <h3 className="sv-h3">{a.name[locale]}</h3>
              <p className="sv-p">{a.text[locale]}</p>
            </li>
          ))}
        </ul>
      </Band>
    );

  const approach = (tone: Tone) => (
    <Band tone={tone} key="approach">
      <h2 className="sv-h2">{t("approach")}</h2>
      <ol className="sv-timeline">
        {s.approach.map((step, i) => (
          <li key={step.name.en}>
            <small>{t("step", { n: i + 1 })}</small>
            <h3 className="sv-h3">{step.name[locale]}</h3>
            <p className="sv-p">{step.text[locale]}</p>
          </li>
        ))}
      </ol>
      <p className="sv-p sv-small mt-10">
        <Link href="/#process" className="sv-link">
          {t("processLink")}
        </Link>
      </p>
    </Band>
  );

  const questions = (tone: Tone) => (
    <Band tone={tone} key="faq">
      <div className="sv-split">
        <div>
          <h2 className="sv-h2">{t("faqHeading")}</h2>
          <p className="sv-lead">{t("faqText")}</p>
        </div>
        <div className="sv-faq">
          {faq.map((f, i) => (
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
  );

  const more = (tone: Tone) => (
    <Band tone={tone} key="more" className="sv-more">
      {posts.length > 0 && (
        <div className="mb-16">
          <h2 className="sv-h2">{t("articles")}</h2>
          <div className="uc-grid mt-8">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} readLabel={tBlog("card.read")} minutesLabel={tBlog("minutes", { minutes: post.minutes })} as="h3" />
            ))}
          </div>
        </div>
      )}
      <nav aria-label={t("others")}>
        <h2 className="sv-h3">{t("others")}</h2>
        <ul className="sv-others">
          {SERVICES.filter((other) => other.id !== s.id).map((other) => (
            <li key={other.id}>
              <Link href={servicePath(locale, other)} className="sv-other">
                {other.title[locale]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Band>
  );

  // Order is the same for every service; sections without content are skipped and tones keep alternating.
  // Options sit before the tools when there is no flow, after them otherwise.
  const order = [
    problem,
    offerings,
    flow,
    ...(x.flow ? [] : [options]),
    tools,
    ...(x.flow ? [options] : []),
    control,
    areas,
    approach,
    questions,
    more,
  ];
  let i = 0;
  const bands = order.map((render) => {
    const tone: Tone = i % 2 === 0 ? "light" : "dark";
    const out = render(tone);
    if (out) i += 1;
    return out;
  });

  return (
    <article className="sv-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <section data-theme="dark" className="sv-hero">
        <div className="max-w-6xl mx-auto px-6">
          <Link href={SERVICES_BASE[locale]} className="sv-back">
            <Icon name="arrow-left" size={16} /> {t("back")}
          </Link>
          <div className="sv-hero-grid">
            <div>
              <h1 className="sv-h1">{s.heading[locale]}</h1>
              <p className="sv-hero-lead">{s.tagline[locale]}</p>
              <div className="sv-ctas">
                <TrackedLink href={contactHref} className="uc-btn uc-btn-primary" ctaType="quote" location="service_hero" service={s.id}>
                  {t("ctaContact")}
                </TrackedLink>
                {BOOKING_URL ? (
                  <TrackedAnchor href={BOOKING_URL} className="uc-btn uc-btn-ghost" ctaType="booking" location="service_hero" service={s.id}>
                    {t("ctaBook")}
                  </TrackedAnchor>
                ) : (
                  <AskAssistantButton label={t("ctaAsk")} message={t("ctaAskMessage", { service: title })} location="service_hero" service={s.id} />
                )}
              </div>
              <p className="sv-note">{t("heroNote")}</p>
            </div>
            <HeroVisual id={s.id} locale={locale} />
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

      {bands}

      {/* Closing call to action */}
      <section data-theme="dark" className="sv-cta">
        <div className="max-w-6xl mx-auto px-6 sv-cta-grid">
          <div>
            <h2 className="sv-h2">{x.cta.heading[locale]}</h2>
            <p className="sv-lead">{x.cta.text[locale]}</p>
            <div className="sv-ctas">
              <TrackedLink href={contactHref} className="uc-btn sv-btn-white" ctaType="quote" location="service_bottom" service={s.id}>
                {t("ctaContact")}
              </TrackedLink>
              {BOOKING_URL && (
                <TrackedAnchor href={BOOKING_URL} className="uc-btn sv-btn-outline" ctaType="booking" location="service_bottom" service={s.id}>
                  {t("ctaBook")}
                </TrackedAnchor>
              )}
              <AskAssistantButton label={t("ctaAsk")} message={t("ctaAskMessage", { service: title })} location="service_bottom" service={s.id} />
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
  );
}
