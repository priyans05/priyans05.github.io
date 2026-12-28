import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function collectHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, list);
    else if (entry.name === "index.html") list.push(path.relative(ROOT, full));
  }
  return list;
}

const pages = collectHtml(path.join(ROOT, "times-tables")).sort();
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "times-tables/style.css"), "utf8");

const titles = new Set();
const descs = new Set();
const canonicals = new Set();
const errors = [];

for (const rel of pages) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];

  if (!title) errors.push(`${rel}: missing <title>`);
  else if (titles.has(title)) errors.push(`${rel}: duplicate <title> "${title}"`);
  else titles.add(title);

  if (!desc) errors.push(`${rel}: missing meta description`);
  else if (descs.has(desc)) errors.push(`${rel}: duplicate description`);
  else descs.add(desc);

  if (!canonical) errors.push(`${rel}: missing canonical`);
  else {
    canonicals.add(canonical);
    if (!sitemap.includes(`<loc>${canonical}</loc>`)) errors.push(`${rel}: missing from sitemap.xml (${canonical})`);
  }

  if (!html.includes('name="apple-itunes-app" content="app-id=1456677395"')) {
    errors.push(`${rel}: missing apple-itunes-app banner`);
  }
  if (!html.includes("header-cta")) errors.push(`${rel}: missing top header App Store CTA`);
  if (!html.includes("cta-band")) errors.push(`${rel}: missing For grown-ups App Store CTA band`);
  if (/\$[0-9]/.test(html)) errors.push(`${rel}: contains dollar price mention`);
  if (/gtag|google-analytics|plausible|mixpanel|facebook\.net|doubleclick/i.test(html)) {
    errors.push(`${rel}: third-party tracker detected`);
  }

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ld.length === 0) errors.push(`${rel}: missing JSON-LD`);
  for (const m of ld) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD (${e.message})`); }
  }

  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    let target = path.join(ROOT, m[1]);
    if (m[1].endsWith("/")) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) errors.push(`${rel}: broken internal link ${m[1]}`);
  }
}

if (!robots.includes("Sitemap: https://priyans.com/sitemap.xml")) {
  errors.push("robots.txt missing sitemap URL");
}
if (/\bgreen\b|#00ff|#22c55e|#16a34a|#10b981|#34c759/i.test(css)) {
  errors.push("times-tables/style.css contains green");
}

console.log(`Checked ${pages.length} pages: ${titles.size} unique titles, ${descs.size} unique descriptions, ${canonicals.size} sitemap URLs.`);
if (errors.length) {
  console.error("SEO CHECK FAILED:\n" + errors.map((e) => "- " + e).join("\n"));
  process.exit(1);
}
console.log("ALL SEO, LINK, CTA AND PRIVACY CHECKS PASSED!");
