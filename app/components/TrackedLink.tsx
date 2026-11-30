"use client";

import { Link } from "@/i18n/navigation";
import { track } from "@/lib/track";

type TrackProps = { ctaType: "quote" | "chat" | "booking"; location: string; service?: string };

/** A site link (locale-aware) that records a cta_click for GTM when clicked. */
export function TrackedLink({
  href,
  className,
  children,
  ctaType,
  location,
  service,
}: TrackProps & { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={className} onClick={() => track("cta_click", { cta_type: ctaType, cta_location: location, service })}>
      {children}
    </Link>
  );
}

/** An external link (opens in a new tab) that records a cta_click for GTM when clicked. */
export function TrackedAnchor({
  href,
  className,
  children,
  ctaType,
  location,
  service,
}: TrackProps & { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("cta_click", { cta_type: ctaType, cta_location: location, service })}
    >
      {children}
    </a>
  );
}
