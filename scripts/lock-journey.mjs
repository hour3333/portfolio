#!/usr/bin/env node
/* ========================================================================
   lock-journey — encrypt the Study Journey so only the password opens it
   ========================================================================
   Reads   private/study-journey.json   (plain text, never committed)
   Writes  src/data/journey.locked.json (encrypted, safe to commit)

   Password: $JOURNEY_PASSWORD, else private/journey-password.txt.
   If neither exists, a strong random password is made and saved there.

   How it's locked (the /journey page does the same steps in reverse):
   - Key:  PBKDF2-HMAC-SHA-256, 1,000,000 rounds, fresh random 16-byte salt
           → every password guess has to repeat all those rounds
   - Lock: AES-256-GCM with a fresh random 12-byte IV. GCM also proves the
           data wasn't changed, and a wrong password simply fails.
   - New salt + IV on every run, so the output changes each time.

   Run:  npm run journey:lock
         JOURNEY_PASSWORD="your new password" npm run journey:lock
   ======================================================================== */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { webcrypto, randomInt } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLAIN = join(root, "private/study-journey.json");
const PW_FILE = join(root, "private/journey-password.txt");
const OUT = join(root, "src/data/journey.locked.json");
const ITERATIONS = 1_000_000;
const VERSION = "journey-v1"; // also bound into the encryption (AAD)

const { subtle } = webcrypto;
const getRandomValues = (arr) => webcrypto.getRandomValues(arr);
const b64 = (bytes) => Buffer.from(bytes).toString("base64");

function makePassword() {
  // 56 easy-to-read characters (no 0/O, 1/l/I), 4 groups of 5 ≈ 116 bits
  const chars = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const group = () => Array.from({ length: 5 }, () => chars[randomInt(chars.length)]).join("");
  return [group(), group(), group(), group()].join("-");
}

let password = process.env.JOURNEY_PASSWORD?.trim();
if (password) {
  mkdirSync(dirname(PW_FILE), { recursive: true });
  writeFileSync(PW_FILE, password + "\n", { mode: 0o600 });
} else if (existsSync(PW_FILE)) {
  password = readFileSync(PW_FILE, "utf8").trim();
} else {
  password = makePassword();
  mkdirSync(dirname(PW_FILE), { recursive: true });
  writeFileSync(PW_FILE, password + "\n", { mode: 0o600 });
  console.log(`New password saved in private/journey-password.txt`);
}
if (password.length < 12) {
  console.error("Password too short: use at least 12 characters.");
  process.exit(1);
}

if (!existsSync(PLAIN)) {
  console.error("Missing private/study-journey.json (the plain-text journey).");
  process.exit(1);
}
const items = JSON.parse(readFileSync(PLAIN, "utf8"));
if (!Array.isArray(items) || items.length === 0) {
  console.error("private/study-journey.json must be a non-empty list.");
  process.exit(1);
}

const salt = getRandomValues(new Uint8Array(16));
const iv = getRandomValues(new Uint8Array(12));
const baseKey = await subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
const key = await subtle.deriveKey(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  baseKey,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"]
);
const data = await subtle.encrypt(
  { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(VERSION) },
  key,
  new TextEncoder().encode(JSON.stringify(items))
);

writeFileSync(
  OUT,
  JSON.stringify(
    { v: VERSION, kdf: "PBKDF2-SHA-256", iterations: ITERATIONS, cipher: "AES-256-GCM", salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) },
    null,
    2
  ) + "\n"
);
console.log(`Locked ${items.length} journey steps → src/data/journey.locked.json`);
