"use client";

import React, { useEffect, useState } from "react";

/* ========================================================================
   TypingRoles — types a role, deletes it, types the next one, forever
   ========================================================================
   - Starts with the first role already written (so the page never shows
     an empty line before JavaScript loads)
   - Space for the longest role is reserved, so nothing around it jumps
   - Screen readers get every role once, as plain text
   - Reduced motion: no typing, the roles simply swap every few seconds
   ======================================================================== */

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1800;
const PAUSE_MS = 350;

export const TypingRoles: React.FC<{ roles: string[]; className?: string }> = ({ roles, className }) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (roles.length < 2) return;
    const current = roles[index]!;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let delay: number;
    let step: () => void;

    if (reduceMotion) {
      delay = HOLD_MS + 1000;
      step = () => {
        const next = (index + 1) % roles.length;
        setIndex(next);
        setText(roles[next]!);
      };
    } else if (!deleting && text === current) {
      delay = HOLD_MS; // fully typed: wait, then start deleting
      step = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = PAUSE_MS; // fully deleted: move to the next role
      step = () => {
        setDeleting(false);
        setIndex((index + 1) % roles.length);
      };
    } else if (deleting) {
      delay = DELETE_MS;
      step = () => setText(text.slice(0, -1));
    } else {
      delay = TYPE_MS;
      step = () => setText(current.slice(0, text.length + 1));
    }

    const t = window.setTimeout(step, delay);
    return () => window.clearTimeout(t);
  }, [roles, index, text, deleting]);

  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={className}>
      <span className="sr-only">{roles.join(", ")}</span>
      {/* Both layers share one grid cell: the invisible longest role sets the width */}
      <span aria-hidden="true" className="inline-grid text-left align-bottom">
        <span className="invisible col-start-1 row-start-1 whitespace-pre">
          {longest}
          <Caret />
        </span>
        <span className="col-start-1 row-start-1 whitespace-pre">
          {text}
          <Caret />
        </span>
      </span>
    </span>
  );
};

function Caret() {
  return <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-accent animate-caret" />;
}
