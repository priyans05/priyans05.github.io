import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function collectHtml(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, list);
    else if (entry.name === "index.html") list.push(path.relative(ROOT, full));
  }
  return list;
}

const mathPages = collectHtml(path.join(ROOT, "times-tables")).sort();
const gitaPages = collectHtml(path.join(ROOT, "gita")).sort();
const sitemapIndex = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const sitemapMath = fs.existsSync(path.join(ROOT, "sitemap-times-tables.xml"))
  ? fs.readFileSync(path.join(ROOT, "sitemap-times-tables.xml"), "utf8")
  : sitemapIndex;
const sitemapGita = fs.existsSync(path.join(ROOT, "sitemap-gita.xml"))
  ? fs.readFileSync(path.join(ROOT, "sitemap-gita.xml"), "utf8")
  : "";
const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
const mathCss = fs.readFileSync(path.join(ROOT, "times-tables/style.css"), "utf8");

const titles = new Set();
const descs = new Set();
const errors = [];

const listed = new Set();
for (const xml of [sitemapMath, sitemapGita]) {
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(loc);
    const page = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
    const file = path.join(ROOT, page);
    if (url.origin !== "https://priyans.com" || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      errors.push(`Sitemap destination missing: ${loc}`);
    }
    if (listed.has(loc)) errors.push(`Duplicate sitemap destination: ${loc}`);
    listed.add(loc);
  }
}

function auditSection(pages, { sitemapText, appId, campaign, requireHeaderClass, requireCtaClass }) {
  const params = `pt=119992202&amp;ct=priyans-${campaign}`;
  const storeURL = `https://apps.apple.com/app/apple-store/id${appId}?${params}&amp;mt=8`;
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
      if (!sitemapText.includes(`<loc>${canonical}</loc>`)) {
        errors.push(`${rel}: missing from sitemap (${canonical})`);
      }
    }

    if (!html.includes(`name="apple-itunes-app" content="app-id=${appId}, affiliate-data=${params}"`)) {
      errors.push(`${rel}: missing apple-itunes-app banner (${appId})`);
    }
    const links = [...html.matchAll(/href="(https:\/\/apps\.apple\.com\/[^"]+)"/g)];
    if (links.length === 0 || links.some(([, url]) => url !== storeURL)) {
      errors.push(`${rel}: incorrect or missing campaign link`);
    }
    if (!html.includes(`src="/assets/store-${campaign}.png"`)) {
      errors.push(`${rel}: missing campaign QR code`);
    }
    if (html.includes("Listen in Sanskrit") || html.includes("Practise offline, with handwriting.")) {
      errors.push(`${rel}: unsupported app claim`);
    }
    if (requireHeaderClass && !html.includes(requireHeaderClass)) {
      errors.push(`${rel}: missing top header App Store CTA`);
    }
    if (requireCtaClass && !html.includes(requireCtaClass)) {
      errors.push(`${rel}: missing App Store CTA band`);
    }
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
}

auditSection(mathPages, {
  sitemapText: sitemapMath,
  appId: "1456677395",
  campaign: "math",
  requireHeaderClass: "header-cta",
  requireCtaClass: "cta-band"
});

auditSection(gitaPages, {
  sitemapText: sitemapGita,
  appId: "6840352548",
  campaign: "gita",
  requireHeaderClass: "nav-app",
  requireCtaClass: "lamp-band"
});

auditSection(["record-me/index.html"], {
  sitemapText: sitemapMath,
  appId: "1479495628",
  campaign: "record"
});

if (!robots.includes("Sitemap: https://priyans.com/sitemap.xml")) {
  errors.push("robots.txt missing sitemap URL");
}
if (gitaPages.length > 0 && (!sitemapIndex.includes("sitemap-times-tables.xml") || !sitemapIndex.includes("sitemap-gita.xml"))) {
  errors.push("sitemap.xml index missing child sitemaps");
}
if (/\bgreen\b|#00ff|#22c55e|#16a34a|#10b981|#34c759/i.test(mathCss)) {
  errors.push("times-tables/style.css contains green");
}

console.log(`Checked ${mathPages.length} /times-tables/ + ${gitaPages.length} /gita/ + 1 /record-me/ = ${mathPages.length + gitaPages.length + 1} pages (${titles.size} unique titles, ${descs.size} unique descriptions, ${listed.size} sitemap URLs).`);
if (errors.length) {
  console.error("SEO CHECK FAILED:\n" + errors.slice(0, 30).map((e) => "- " + e).join("\n"));
  if (errors.length > 30) console.error(`...and ${errors.length - 30} more errors`);
  process.exit(1);
}
console.log("ALL SEO, LINK, CTA AND PRIVACY CHECKS PASSED!");
