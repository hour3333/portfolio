import React from "react";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import type { QrSvg } from "@/lib/qr";

/* ========================================================================
   IdCard — a personal developer ID badge
   ========================================================================
   Shown on the back of the hero photo card (ProfilePortrait flips to it).
   Fills its parent; everything is sized in cqw (% of the card's width),
   so the whole badge scales evenly from phone to desktop.
     · Gradient header with a lanyard slot, site name and "DEV ID"
     · Photo overlapping the header, name, role
     · Skill chips
     · Footer: ID number, site address and a real, scannable QR code
   The QR stays black on white in both themes so phone cameras can read it.
   ======================================================================== */

export interface IdCardProps {
  /** Photo element (image or initials fallback), fills a square */
  photo: React.ReactNode;
  name: string;
  role: string;
  idNumber: string;
  skills: string[];
  /** Full site URL — shown as its host and encoded in the QR */
  url: string;
  qr: QrSvg;
}

export const IdCard: React.FC<IdCardProps> = ({ photo, name, role, idNumber, skills, url, qr }) => {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const brand = host.split(".")[0];

  return (
    <div className="@container relative h-full w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-lg">
      {/* ── Header band ── */}
      <div className="relative h-[27cqw] bg-linear-to-br from-accent to-indigo-500 px-[5cqw]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:4cqw_4cqw]"
        />
        {/* Lanyard slot */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[3.5cqw] h-[2.6cqw] w-[15cqw] -translate-x-1/2 rounded-full bg-black/35 ring-1 ring-white/25"
        />
        <div className="relative flex items-center justify-between pt-[9cqw] font-mono text-white">
          <span className="flex items-center gap-[1.4cqw] text-[3.2cqw] font-semibold">
            <span aria-hidden="true" className="h-[2cqw] w-[2cqw] rounded-[0.5cqw] bg-white" />
            {brand}
          </span>
          <span className="text-[2.8cqw] tracking-[0.2em] text-white/85">DEV · ID</span>
        </div>
      </div>

      {/* ── Photo ── */}
      <div className="relative mx-auto -mt-[12cqw] h-[34cqw] w-[34cqw] overflow-hidden rounded-[6cqw] bg-surface-muted ring-[1.4cqw] ring-surface">
        {photo}
      </div>

      {/* ── Name + role ── */}
      <div className="px-[5cqw] text-center">
        <p className="mt-[3cqw] text-[6.2cqw] font-semibold leading-tight tracking-tight text-primary">{name}</p>
        <p className="mt-[1.2cqw] font-mono text-[2.9cqw] uppercase leading-snug tracking-[0.08em] text-accent">
          {role}
        </p>
      </div>

      {/* ── Skills ── */}
      <ul className="mt-[4cqw] flex flex-wrap justify-center gap-[1.4cqw] px-[5cqw]" aria-label="Skills">
        {skills.map((skill) => {
          const Icon = TECH_ICON_MAP[skill];
          return (
            <li
              key={skill}
              className="inline-flex items-center gap-[1cqw] rounded-[1.6cqw] border border-border bg-surface-muted px-[1.8cqw] py-[0.6cqw] font-mono text-[2.6cqw] text-secondary"
            >
              {Icon && <Icon className="h-[2.8cqw] w-[2.8cqw] shrink-0" aria-hidden="true" />}
              {skill}
            </li>
          );
        })}
      </ul>

      {/* ── Footer: ID + QR ── */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[3cqw] border-t border-dashed border-border px-[5cqw] py-[4cqw]">
        <dl className="min-w-0 font-mono">
          <dt className="text-[2.4cqw] uppercase tracking-[0.16em] text-secondary">ID No.</dt>
          <dd className="text-[3.8cqw] font-semibold text-primary">{idNumber}</dd>
          <dt className="mt-[2cqw] text-[2.4cqw] uppercase tracking-[0.16em] text-secondary">Scan to visit</dt>
          <dd className="truncate text-[2.8cqw] text-secondary">{host}</dd>
        </dl>
        <div className="shrink-0 rounded-[2cqw] bg-white p-[2.4cqw] shadow-sm ring-1 ring-black/5">
          <svg
            viewBox={`0 0 ${qr.size} ${qr.size}`}
            className="block h-[19cqw] w-[19cqw]"
            shapeRendering="crispEdges"
            role="img"
            aria-label={`QR code linking to ${host}`}
          >
            <path d={qr.path} fill="#000" />
          </svg>
        </div>
      </div>
    </div>
  );
};
