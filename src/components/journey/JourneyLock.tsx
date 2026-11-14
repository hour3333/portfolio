"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2, Lock, LockOpen, ShieldCheck } from "lucide-react";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";
import locked from "@/data/journey.locked.json";
import { JourneyItem } from "@/types";
import { cn } from "@/lib/utils";

/* ========================================================================
   JourneyLock — password gate for the Study Journey
   ========================================================================
   The journey is NOT in the site as text. Only an encrypted blob is
   (src/data/journey.locked.json, made by `npm run journey:lock`). The
   password unlocks it right here in the browser:
     password → PBKDF2-SHA-256 (1,000,000 rounds, random salt) → AES key
     → AES-256-GCM decrypt. Wrong password = GCM check fails = no data.
   - Nothing is sent anywhere; there is no server to break into.
   - The slow key step (1,000,000 rounds per try) plus a long random
     password is what really stops guessing (even offline, by machine).
     The growing wait after wrong tries is an extra for casual guessers.
   - While the tab stays open the key is kept in sessionStorage, so a
     reload doesn't ask again. "Lock" (or closing the tab) forgets it.
   ======================================================================== */

const SESSION_KEY = "journey-key";
const FAILS_KEY = "journey-fails";
const AAD = new TextEncoder().encode(locked.v);

const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const toB64 = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b)));

async function deriveKey(password: string): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, [
    "deriveKey",
  ]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: fromB64(locked.salt), iterations: locked.iterations },
    base,
    { name: "AES-GCM", length: 256 },
    true, // exportable only so it can be kept for this tab (sessionStorage)
    ["decrypt"]
  );
}

/** Throws if the key is wrong or the data was changed. */
async function decrypt(key: CryptoKey): Promise<JourneyItem[]> {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromB64(locked.iv), additionalData: AAD },
    key,
    fromB64(locked.data)
  );
  const items = JSON.parse(new TextDecoder().decode(plain)) as JourneyItem[];
  if (!Array.isArray(items)) throw new Error("Bad data");
  return items;
}

function readSession(key: string) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeSession(key: string, value: string | null) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {}
}
function readFails(): { count: number; until: number } {
  try {
    const raw = JSON.parse(localStorage.getItem(FAILS_KEY) ?? "null");
    if (raw && typeof raw.count === "number" && typeof raw.until === "number") return raw;
  } catch {}
  return { count: 0, until: 0 };
}
function writeFails(value: { count: number; until: number } | null) {
  try {
    if (value === null) localStorage.removeItem(FAILS_KEY);
    else localStorage.setItem(FAILS_KEY, JSON.stringify(value));
  } catch {}
}

/** No wait for the first 3 wrong tries, then 5 s, 10 s, 20 s … up to 5 minutes. */
const waitAfter = (fails: number) => (fails < 3 ? 0 : Math.min(5_000 * 2 ** (fails - 3), 300_000));

export function JourneyLock() {
  const [items, setItems] = useState<JourneyItem[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [waitLeft, setWaitLeft] = useState(0);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputId = useId();
  const errorId = useId();

  // Already unlocked in this tab? Use the kept key.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const saved = readSession(SESSION_KEY);
      if (saved) {
        try {
          const key = await crypto.subtle.importKey("raw", fromB64(saved), "AES-GCM", false, ["decrypt"]);
          const data = await decrypt(key);
          if (!cancelled) setItems(data);
        } catch {
          writeSession(SESSION_KEY, null); // old key (password changed): forget it
        }
      }
      if (!cancelled) setCheckingSession(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Count down the wait after too many wrong tries
  useEffect(() => {
    const tick = () => setWaitLeft(Math.max(0, Math.ceil((readFails().until - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (busy) return;
      const password = inputRef.current?.value ?? "";
      if (!password) {
        setError("Type the password first.");
        inputRef.current?.focus();
        return;
      }
      const fails = readFails();
      if (fails.until > Date.now()) return;

      setBusy(true);
      setError("");
      try {
        const key = await deriveKey(password);
        const data = await decrypt(key);
        writeSession(SESSION_KEY, toB64(await crypto.subtle.exportKey("raw", key)));
        writeFails(null);
        setItems(data);
        // Move focus to the content so keyboard and screen reader users land on it
        requestAnimationFrame(() => headingRef.current?.focus());
      } catch {
        const count = fails.count + 1;
        const wait = waitAfter(count);
        writeFails({ count, until: Date.now() + wait });
        setWaitLeft(Math.ceil(wait / 1000));
        setError(wait ? `Wrong password. Try again in ${Math.ceil(wait / 1000)} seconds.` : "Wrong password. Try again.");
        setShake(true);
        window.setTimeout(() => setShake(false), 500);
        if (inputRef.current) {
          inputRef.current.value = "";
          inputRef.current.focus();
        }
      } finally {
        setBusy(false);
      }
    },
    [busy]
  );

  const lockAgain = () => {
    writeSession(SESSION_KEY, null);
    setItems(null);
    setError("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  if (items) {
    return (
      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 sm:px-5">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-secondary focus:outline-none"
          >
            <LockOpen className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            Unlocked on this tab
          </h2>
          <button
            type="button"
            onClick={lockAgain}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-3.5 text-sm font-medium text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            Lock
          </button>
        </div>
        <JourneyTimeline items={items} />
      </div>
    );
  }

  const waiting = waitLeft > 0;

  return (
    <div className="relative mx-auto max-w-md py-4 sm:py-10">
      {/* Tilted card stack behind, like the rest of the site */}
      <div aria-hidden="true" className="absolute inset-x-6 top-10 bottom-0 rotate-6 rounded-3xl bg-dots opacity-70 sm:top-16" />
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-8 bottom-2 rotate-3 rounded-3xl bg-linear-to-br from-accent to-indigo-500 opacity-90 shadow-md sm:top-14"
      />

      <div
        className={cn(
          "spotlight relative -rotate-1 rounded-3xl border border-border bg-surface p-6 shadow-lg sm:p-8",
          shake && "journey-shake"
        )}
      >
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-indigo-500 text-on-accent shadow-md">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">This page is private</h2>
        <p className="mt-2 leading-relaxed text-secondary">
          My study journey is locked. Enter the password to read it.
        </p>

        <form onSubmit={onSubmit} className="mt-6" noValidate>
          {/* Lets password managers save it under a clear name */}
          <input type="text" name="username" autoComplete="username" value="study-journey" readOnly hidden />

          <label htmlFor={inputId} className="mb-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-secondary">
            Password
          </label>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary" aria-hidden="true" />
            <input
              ref={inputRef}
              id={inputId}
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              disabled={busy || checkingSession}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className={cn(
                "h-12 w-full rounded-xl border bg-background pr-12 pl-10 font-mono text-base text-primary transition-colors duration-200 placeholder:text-secondary/60",
                "focus:border-accent focus:ring-2 focus:ring-accent focus:outline-none disabled:opacity-60",
                error ? "border-error" : "border-border"
              )}
              placeholder="••••••••••••"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-secondary transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          <p id={errorId} role="alert" className="mt-2 min-h-5 text-sm text-error">
            {waiting && !error ? `Too many tries. Wait ${waitLeft} s.` : error}
          </p>

          <button
            type="submit"
            disabled={busy || checkingSession || waiting}
            className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent font-medium text-on-accent shadow-md transition-all duration-200 hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Unlocking…
              </>
            ) : waiting ? (
              `Wait ${waitLeft} s`
            ) : (
              <>
                <LockOpen className="h-4 w-4" aria-hidden="true" />
                Unlock
              </>
            )}
          </button>
        </form>

        <p className="mt-6 flex items-start gap-2 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-secondary">
          <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
          Encrypted with AES-256. It only opens here in your browser; the password is never sent anywhere.
        </p>
      </div>
    </div>
  );
}
