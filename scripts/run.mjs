// Daily run: check new candidate sites, re-check the oldest ones, score the
// listed ones with Fecto's public scanner, then render the Markdown.
//
//   node scripts/run.mjs [--new 40] [--rescan 20] [--fecto-max 30] [--no-fecto]

import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { collect, signals } from "./collect.mjs";
import { render } from "./render.mjs";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? Number(process.argv[i + 1]) : fallback;
};
const NEW = arg("new", 40);
const RESCAN = arg("rescan", 20);
const FECTO_MAX = process.argv.includes("--no-fecto") ? 0 : arg("fecto-max", 30);
const CONCURRENCY = arg("concurrency", 6);

const root = new URL("..", import.meta.url).pathname;
const dbPath = `${root}data/sites.json`;
const db = existsSync(dbPath) ? JSON.parse(readFileSync(dbPath, "utf8")) : {};

// Candidates: data/candidates/<industry>.txt, one domain per line.
const candidates = [];
for (const file of readdirSync(`${root}data/candidates`).filter((f) => f.endsWith(".txt")).sort()) {
  const industry = file.replace(/\.txt$/, "");
  for (const line of readFileSync(`${root}data/candidates/${file}`, "utf8").split("\n")) {
    const domain = line.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
    if (domain && !domain.startsWith("#")) candidates.push({ domain, industry });
  }
}

// Interleave industries so every run touches each of them.
const fresh = candidates.filter((c) => !db[c.domain]);
const byIndustry = Object.groupBy(fresh, (c) => c.industry);
const queue = [];
for (let i = 0; queue.length < fresh.length; i++) {
  for (const list of Object.values(byIndustry)) if (list[i]) queue.push(list[i]);
}
const picks = queue.slice(0, NEW);
const stale = Object.entries(db)
  .sort(([, a], [, b]) => a.lastChecked.localeCompare(b.lastChecked))
  .slice(0, RESCAN)
  .map(([domain, s]) => ({ domain, industry: s.industry }));
const work = [...picks, ...stale.filter((s) => !picks.some((p) => p.domain === s.domain))];

const isListed = (site, sig) =>
  site.reachable && sig.aiCrawlersAllowed && [sig.llmsTxt, sig.businessRecord, sig.actionPath].filter(Boolean).length >= 2;

console.log(`checking ${picks.length} new + ${work.length - picks.length} re-checks`);
let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < work.length) {
    const { domain, industry } = work[next++];
    const site = await collect(domain);
    const sig = signals(site);
    const prev = db[domain];
    db[domain] = {
      industry,
      firstSeen: prev?.firstSeen ?? site.collectedAt,
      lastChecked: site.collectedAt,
      listed: isListed(site, sig),
      listedSince: isListed(site, sig) ? prev?.listedSince ?? site.collectedAt : null,
      signals: sig,
      site,
      fecto: prev?.fecto ?? null,
    };
    process.stdout.write(db[domain].listed ? "+" : ".");
  }
}));
console.log();

// Fecto's public scanner allows 10 checks per caller per 10 minutes.
const toScore = Object.entries(db)
  .filter(([, s]) => s.listed && (!s.fecto || Date.now() - Date.parse(s.fecto.scannedAt) > 14 * 864e5))
  .sort(([, a], [, b]) => (a.fecto ? 1 : 0) - (b.fecto ? 1 : 0) || (a.industry === "saas-and-dev-tools" ? 1 : 0) - (b.industry === "saas-and-dev-tools" ? 1 : 0))
  .slice(0, FECTO_MAX);
let used = 0;
for (const [domain, s] of toScore) {
  if (used > 0 && used % 9 === 0) {
    console.log("waiting for the scan budget…");
    await new Promise((r) => setTimeout(r, 10.5 * 60_000));
  }
  used++;
  try {
    const res = await fetch("https://fecto.ai/api/scan", {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": "agent-ready-sites-bot/1.0" },
      body: JSON.stringify({ url: domain }),
      signal: AbortSignal.timeout(70_000),
    });
    if (res.status === 429) { console.log("budget hit, stopping scores for today"); break; }
    if (!res.ok) { console.log(`fecto ${domain}: ${res.status}`); continue; }
    const r = await res.json();
    s.fecto = { score: r.score, grade: r.grade, findings: r.findings?.length ?? null, scannedAt: new Date().toISOString() };
    console.log(`fecto ${domain}: ${r.score}`);
  } catch (e) {
    console.log(`fecto ${domain}: ${e.name}`);
  }
}

writeFileSync(dbPath, JSON.stringify(Object.fromEntries(Object.entries(db).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n");
render(db, root);
const listed = Object.values(db).filter((s) => s.listed).length;
console.log(`done: ${Object.keys(db).length} checked, ${listed} listed`);
