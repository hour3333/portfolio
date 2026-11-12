import React from "react";

/* ========================================================================
   ArchitectureDiagram — how a project is put together
   ========================================================================
   Boxes with arrows: a row from sm up, a column on phones.
   Static (server component); used from the MDX files in
   src/content/projects. Without props it shows the trading bot.
   Use from MDX:  <ArchitectureDiagram parts={[…]} caption="…" />
   ======================================================================== */

export interface ArchitecturePart {
  title: string;
  subtitle: string;
  items: string[];
}

const TRADING_BOT_PARTS: ArchitecturePart[] = [
  { title: "Telegram", subtitle: "You chat with the bot", items: ["Commands", "Alerts"] },
  {
    title: "C++20 core",
    subtitle: "The main program",
    items: ["Commands & scheduler", "Signal checks & risk rules", "SQLite storage"],
  },
  {
    title: "Python worker",
    subtitle: "Restricted helper",
    items: ["Gold API prices", "RSS news", "Gemini AI"],
  },
];

const TRADING_BOT_CAPTION =
  "How it fits together: Telegram, the C++20 core and the Python worker. Docker packages it all for Railway.";

export const ArchitectureDiagram: React.FC<{ parts?: ArchitecturePart[]; caption?: string }> = ({
  parts = TRADING_BOT_PARTS,
  caption = TRADING_BOT_CAPTION,
}) => (
  // No role="img": that would hide the boxes' lists from screen readers
  <figure aria-labelledby="architecture-caption" className="my-8">
    {/* items-stretch: equal-height boxes in the row, so they line up */}
    <div className="flex flex-col items-stretch gap-2 sm:flex-row">
      {parts.map((part, i) => (
        <React.Fragment key={part.title}>
          {i > 0 && (
            <span aria-hidden="true" className="self-center font-mono text-lg text-accent sm:px-1">
              <span className="sm:hidden">⇅</span>
              <span className="hidden sm:inline">⇄</span>
            </span>
          )}
          <div className="flex-1 rounded-xl border border-border bg-surface p-4">
            <p className="font-semibold text-primary">{part.title}</p>
            <p className="font-mono text-xs text-accent">{part.subtitle}</p>
            <ul className="mt-3 space-y-1 text-sm text-secondary">
              {part.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </React.Fragment>
      ))}
    </div>
    <figcaption id="architecture-caption" className="mt-3 text-center text-xs text-secondary">
      {caption}
    </figcaption>
  </figure>
);
