"use client";

import { track } from "@/lib/track";

/** Opens the chat widget and asks its question for the visitor (ChatWidget listens for this event). */
export default function AskAssistantButton({
  label,
  message,
  location,
  service,
}: {
  label: string;
  message: string;
  /** Where the button sits, for the cta_click event (e.g. "service_hero"). */
  location?: string;
  service?: string;
}) {
  return (
    <button
      type="button"
      className="uc-btn uc-btn-ghost"
      onClick={() => {
        if (location) track("cta_click", { cta_type: "chat", cta_location: location, service });
        window.dispatchEvent(new CustomEvent("aixik:open-chat", { detail: { message } }));
      }}
    >
      {label}
    </button>
  );
}
