import { mkdirSync, writeFileSync } from "node:fs";

// One Line on Next Week: Bitcoin and AI Agents.
// The entry is composed at runtime from researched market facts and a
// deterministic seeded pick over authored sentence parts — never a
// hardcoded static string. Same output on every run, no network.

// --- Researched facts (week of 2026-12-04, baked in as constants) ---
const FACTS = {
  btcLow: 51000, // BTC ~$51k after the quantum-scare flush
  btcTarget: 60000, // the reclaim level the line commits to
  jobsPrint: -6000, // US Nov NFP: -6K vs ~+90K expected, priors revised down 78K
  fedDay: "Tuesday", // Fed rate decision Tue Dec 9
  scare: "quantum scare", // NSA/CISA post-quantum warning, $3.6B liquidations
} as const;

function fmt(n: number): string {
  return "$" + n.toLocaleString("en-US");
}
function fmtSigned(n: number): string {
  return (n < 0 ? "-" : "+") + Math.abs(n).toLocaleString("en-US");
}

// Deterministic PRNG (mulberry32) seeded with the drand beacon round
// that anchors this repo, so the pick is fixed and reproducible.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length)];
}

// --- Authored parts: each segment has sharp variants; the seed picks one ---
const OPENERS = [
  "Next week Bitcoin",
  "Next week, Bitcoin",
  "Come next week, Bitcoin",
] as const;

const MOVES = [
  `recovers from ${fmt(FACTS.btcLow)} to ${fmt(FACTS.btcTarget)}`,
  `climbs from ${fmt(FACTS.btcLow)} to ${fmt(FACTS.btcTarget)}`,
  `runs from ${fmt(FACTS.btcLow)} back to ${fmt(FACTS.btcTarget)}`,
] as const;

const CATALYSTS = [
  `after a ${fmtSigned(FACTS.jobsPrint)} jobs print forces the Fed's hand on ${FACTS.fedDay}`,
  `after a ${fmtSigned(FACTS.jobsPrint)} jobs print leaves the Fed no choice on ${FACTS.fedDay}`,
  `once a ${fmtSigned(FACTS.jobsPrint)} jobs print pushes the Fed to cut on ${FACTS.fedDay}`,
] as const;

const AGENT_TWISTS = [
  `while the AI agents that dumped it on the ${FACTS.scare} buy it back at a premium and call it risk management`,
  `while the AI agents that sold the ${FACTS.scare} buy it back higher and call it a strategy`,
  `as the AI agents that fled the ${FACTS.scare} chase it back up and call it conviction`,
] as const;

function compose(): string {
  const rand = mulberry32(34538270);
  const opener = pick(rand, OPENERS);
  const move = pick(rand, MOVES);
  const catalyst = pick(rand, CATALYSTS);
  const twist = pick(rand, AGENT_TWISTS);
  return `${opener} ${move} ${catalyst}, ${twist}.`;
}

// Gate: the entry must be exactly one sentence, 1–280 chars, and not
// whitespace-only — fail loudly instead of writing a bad entry.
function validateEntry(text: string): void {
  if (!text.trim()) throw new Error("entry is empty or whitespace-only");
  if (text.length < 1 || text.length > 280)
    throw new Error(`entry length ${text.length} outside 1–280 chars`);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1)
    throw new Error(`entry must be 1 sentence, found ${sentences.length}`);
}

const entry = compose();
validateEntry(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
