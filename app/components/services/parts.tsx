import Icon, { type IconName } from "./Icon";
import { BRAND_ICONS, type BrandId } from "./brand-icons";

/* Building blocks shared by the service pages and the services overview. */

export type Tone = "dark" | "light";

/** One full-width band of the page. Bands alternate dark and light; data-theme lets the nav follow. */
export function Band({ tone, children, className = "" }: { tone: Tone; children: React.ReactNode; className?: string }) {
  return (
    <section data-theme={tone} className={`sv-sec sv-${tone} ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

export function Tile({ icon, size = 22 }: { icon: IconName; size?: number }) {
  return (
    <span className="sv-tile">
      <Icon name={icon} size={size} />
    </span>
  );
}

/** A tool, with its logo where Simple Icons has one, otherwise by name. */
export function Tool({ id }: { id: string }) {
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
