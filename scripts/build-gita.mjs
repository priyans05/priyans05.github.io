import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DATA_ROOT = "/Users/priyansbrahmbhatt/Dev/GitaWisdom/ShlokDeep/ShlokDeep/Resources/Data";
const SITE_URL = "https://priyans.com";
const APP_ID = "6840352548";
const APP_STORE_URL = `https://apps.apple.com/app/id${APP_ID}`;
const TODAY = new Date().toISOString().slice(0, 10);

const SPEAKER_NAMES = {
  krishna: "Krishna",
  arjuna: "Arjuna",
  sanjaya: "Sanjaya",
  dhritarashtra: "Dhritarashtra",
  duryodhana: "Duryodhana"
};

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function nl2br(str = "") {
  return esc(str).replace(/\r?\n/g, "<br>");
}

function clipPhrase(str = "", max = 115) {
  const clean = String(str).replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const firstSentence = clean.match(/^(.+?[.?!])(?:\s|$)/);
  if (firstSentence && firstSentence[1].length >= 28 && firstSentence[1].length <= max) {
    return firstSentence[1];
  }
  const cut = clean.slice(0, max - 1);
  const clauseMatch = cut.match(/^(.+[,;:])\s+\S*$/);
  if (clauseMatch && clauseMatch[1].length >= 42) {
    return clauseMatch[1].replace(/[,;:]$/, "") + "…";
  }
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, "") + "…";
}

function firstHalfSanskrit(str = "") {
  const cleaned = String(str)
    .replace(/^(?:श्री\s*भगवानुवाच|श्रीभगवानुवाच|सञ्जय\s*उवाच|अर्जुन\s*उवाच|धृतराष्ट्र\s*उवाच)\s*[।|]?\s*\r?\n?/u, "")
    .trim();
  const dandaIdx = cleaned.indexOf("।");
  if (dandaIdx !== -1) {
    return cleaned.slice(0, dandaIdx + 1).replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
  }
  const firstLine = cleaned.split(/\r?\n/)[0].replace(/\s+/g, " ").trim();
  return firstLine;
}

function formatShloka(str = "") {
  const trimmed = String(str).trim();
  const withDanda = /[।॥]$/.test(trimmed) ? trimmed : `${trimmed}॥`;
  return nl2br(withDanda);
}

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function loadChapters() {
  const meta = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, "Chapters/meta.json"), "utf8"));
  const en = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, "Chapters/en.json"), "utf8"));
  const byNum = new Map(en.chapters.map((c) => [c.number, c]));
  return meta.chapters.map((m) => {
    const info = byNum.get(m.number);
    return {
      number: m.number,
      devanagariNumber: m.devanagari_number,
      verseCount: m.verse_count,
      sanskritTitle: info.sanskrit_title,
      title: info.title,
      subtitle: info.subtitle,
      hook: info.hook || []
    };
  });
}

function loadThemes() {
  const data = JSON.parse(fs.readFileSync(path.join(DATA_ROOT, "Themes/themes_en.json"), "utf8"));
  return data.themes || [];
}

function loadAllVerses(chapters) {
  const all = [];
  const byId = new Map();
  for (const ch of chapters) {
    const dir = path.join(DATA_ROOT, `Chapter${ch.number}`);
    for (let v = 1; v <= ch.verseCount; v++) {
      const en = JSON.parse(fs.readFileSync(path.join(dir, `chapter${ch.number}_verse_${v}_en.json`), "utf8"));
      const hi = JSON.parse(fs.readFileSync(path.join(dir, `chapter${ch.number}_verse_${v}_hi.json`), "utf8"));
      const gu = JSON.parse(fs.readFileSync(path.join(dir, `chapter${ch.number}_verse_${v}_gu.json`), "utf8"));
      const item = {
        chapter: ch.number,
        verse: v,
        id: `${ch.number}.${v}`,
        speakerKey: en.speaker || "",
        speaker: SPEAKER_NAMES[en.speaker] || "",
        sanskrit: en.text.sanskrit,
        iast: en.text.transliteration,
        en: en.text.translation.text,
        hi: hi.text.translation.text,
        gu: gu.text.translation.text,
        classicEn: en.text.classic?.text || "",
        classicGu: gu.text.classic?.text || "",
        words: en.wordMeanings?.items || [],
        essence: en.essence || null
      };
      all.push(item);
      byId.set(item.id, item);
    }
  }
  return { all, byId };
}

function lampBandHTML({ heading = "Hear this verse", body = "Listen in Sanskrit, English, Hindi and Gujarati in ShlokDeep. Read offline, or keep a verse on your Home Screen." } = {}) {
  return `<section class="lamp-band" aria-label="ShlokDeep iOS app">
  <div class="lamp-top">
    <img src="/assets/shlokdeep.png" alt="ShlokDeep app icon" width="48" height="48">
    <h2 class="lamp-title">${esc(heading)}</h2>
  </div>
  <p class="lamp-copy">${esc(body)}</p>
  <a class="lamp-btn" href="${APP_STORE_URL}" rel="noopener">Get iOS App</a>
</section>`;
}

function pageShell({ title, description, canonical, activeNav, jsonLd, body }) {
  const ldTags = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE_URL}/assets/shlokdeep.png">
<meta name="twitter:card" content="summary">
<link rel="icon" type="image/png" href="/assets/shlokdeep.png">
<link rel="stylesheet" href="/gita/style.css">
${ldTags}
</head>
<body>
<a class="skip" href="#main">Skip to verse</a>
<header class="site-header">
  <div class="col">
    <a class="brand" href="/gita/">
      <img src="/assets/shlokdeep.png" alt="" width="26" height="26">
      <span>ShlokDeep</span>
    </a>
    <nav class="site-nav" aria-label="Primary">
      <a href="/gita/#chapters"${activeNav === "chapters" ? ' aria-current="page"' : ""}>Chapters</a>
      <a href="/gita/topics/"${activeNav === "topics" ? ' aria-current="page"' : ""}>Topics</a>
      <a class="nav-app" href="${APP_STORE_URL}" rel="noopener">Get iOS App</a>
    </nav>
  </div>
</header>
<main id="main" class="col">
${body}
</main>
<footer class="site-footer">
  <div class="col">
    <div class="footer-links">
      <a href="/gita/">All 700 verses</a>
      <a href="/gita/topics/">Topics</a>
      <a href="/shlokdeep/">App Support</a>
      <a href="/shlokdeep/privacy.html">Privacy</a>
      <a href="/">priyans.com</a>
    </div>
    <p class="footer-credits">ShlokDeep translation. Classic texts: K. T. Telang, <em>The Bhagavadgita</em> (1882; scanned at sacred-texts.com, J. B. Hare) and M. K. Gandhi, <em>Anasaktiyoga</em> (1930 first edition, Navajivan). Sanskrit and transliteration via gita/gita (public domain). No ads, no accounts, no tracking.</p>
  </div>
</footer>
<script src="/gita/app.js" defer></script>
</body>
</html>`;
}

function buildHubPage(chapters, themes, byId) {
  const featured = byId.get("2.47");
  const chapterOptions = chapters
    .map((c) => `<option value="${c.number}">Chapter ${c.number}: ${esc(c.title)}</option>`)
    .join("");

  const chapterRows = chapters
    .map(
      (c) => `<li>
    <a class="hairline-row" href="/gita/chapter-${c.number}/">
      <span class="hairline-num">Ch ${c.number}</span>
      <span class="hairline-main">
        <strong>${esc(c.title)}</strong>
        <span class="sanskrit-sub">${esc(c.sanskritTitle)} · ${esc(c.subtitle)}</span>
      </span>
      <span class="hairline-meta">${c.verseCount} verses</span>
    </a>
  </li>`
    )
    .join("\n");

  const topicRows = themes
    .map(
      (t) => `<li>
    <a class="hairline-row is-two-col" href="/gita/topics/${t.id}/">
      <span class="hairline-main">
        <strong>${esc(t.title)}</strong>
        <span>${esc(t.tagline)}</span>
      </span>
      <span class="hairline-meta">${t.verses.length} verses</span>
    </a>
  </li>`
    )
    .join("\n");

  const body = `<h1 class="page-title">Bhagavad Gita</h1>
<p class="page-sub">All 700 verses in Sanskrit, English, Hindi and Gujarati, with word meanings and classic translations.</p>

<form class="jump-form" data-gita-jump aria-label="Jump to a verse">
  <div class="jump-field">
    <label for="jump-chapter">Chapter</label>
    <select id="jump-chapter" data-jump-chapter>${chapterOptions}</select>
  </div>
  <div class="jump-field" style="flex:0 1 110px;">
    <label for="jump-verse">Verse</label>
    <input id="jump-verse" data-jump-verse type="number" min="1" max="47" inputmode="numeric" placeholder="1–47">
  </div>
  <button type="submit" class="jump-submit">Read</button>
</form>

<section class="featured-verse" aria-label="Featured verse">
  <p class="section-label">Bhagavad Gita 2.47 · ${esc(featured.speaker)}</p>
  <p class="shloka" lang="sa">${formatShloka(featured.sanskrit)}</p>
  <p class="translation-primary">${esc(featured.en)}</p>
  <a class="featured-link" href="/gita/chapter-2/verse-47/">Read verse 2.47 in English, Hindi &amp; Gujarati &rarr;</a>
</section>

<section id="chapters" class="section-block" style="border-top:0;padding-top:8px;" aria-label="All 18 chapters">
  <h2 class="section-label">18 Chapters</h2>
  <ol class="hairline-list">
${chapterRows}
  </ol>
</section>

${lampBandHTML({
    heading: "Read and listen offline in ShlokDeep",
    body: "All 700 verses free on iPhone and iPad. Listen in Sanskrit, English, Hindi and Gujarati, read offline, or keep a daily verse on your Home Screen."
  })}

<section class="section-block" aria-label="Browse by topic">
  <h2 class="section-label">Topics</h2>
  <ul class="hairline-list">
${topicRows}
  </ul>
</section>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Bhagavad Gita (ShlokDeep Web Reader)",
    url: `${SITE_URL}/gita/`,
    inLanguage: ["sa", "en", "hi", "gu"],
    numberOfPages: 700,
    description: "Read all 700 verses of the Bhagavad Gita with Sanskrit Devanagari, IAST transliteration, English, Hindi and Gujarati translations, and word-by-word meanings."
  };

  writeOut(
    "gita/index.html",
    pageShell({
      title: "Bhagavad Gita — All 700 Verses in Sanskrit, English, Hindi & Gujarati",
      description: "Read every Bhagavad Gita shloka with Devanagari Sanskrit, IAST transliteration, word meanings, and English, Hindi & Gujarati translations. Free, no ads.",
      canonical: `${SITE_URL}/gita/`,
      activeNav: "chapters",
      jsonLd,
      body
    })
  );
}

function buildChapterPages(chapters, allVerses) {
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i];
    const prev = i > 0 ? chapters[i - 1] : null;
    const next = i < chapters.length - 1 ? chapters[i + 1] : null;
    const verses = allVerses.filter((v) => v.chapter === ch.number);

    const summaryHTML = ch.hook.length
      ? `<div class="chapter-summary" style="margin-top:24px;">${ch.hook.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`
      : "";

    const verseRows = verses
      .map(
        (v) => `<li>
    <a class="hairline-row" href="/gita/chapter-${v.chapter}/verse-${v.verse}/">
      <span class="hairline-num">${v.chapter}.${v.verse}</span>
      <span class="hairline-main">
        <strong>${esc(clipPhrase(v.en, 118))}</strong>
        <span>${v.speaker ? `${esc(v.speaker)} · ` : ""}${esc(firstHalfSanskrit(v.sanskrit))}</span>
      </span>
      <span class="hairline-meta">&rarr;</span>
    </a>
  </li>`
      )
      .join("\n");

    const prevHTML = prev
      ? `<a class="pn-link" href="/gita/chapter-${prev.number}/"><span class="pn-dir">&larr; Chapter ${prev.number}</span><span class="pn-preview">${esc(prev.title)}</span></a>`
      : `<span></span>`;
    const nextHTML = next
      ? `<a class="pn-link is-next" href="/gita/chapter-${next.number}/"><span class="pn-dir">Chapter ${next.number} &rarr;</span><span class="pn-preview">${esc(next.title)}</span></a>`
      : `<span></span>`;

    const body = `<p class="breadcrumb"><a href="/gita/">Bhagavad Gita</a> &rsaquo; Chapter ${ch.number}</p>
<h1 class="page-title">Chapter ${ch.number}: ${esc(ch.title)}</h1>
<p class="chapter-sanskrit">${esc(ch.sanskritTitle)} · ${ch.verseCount} verses</p>
${summaryHTML}

<section class="section-block" aria-label="Verses in Chapter ${ch.number}">
  <h2 class="section-label">Verses (${ch.number}.1 – ${ch.number}.${ch.verseCount})</h2>
  <ol class="hairline-list">
${verseRows}
  </ol>
</section>

${lampBandHTML({
      heading: `Hear Chapter ${ch.number} in ShlokDeep`,
      body: "Listen in Sanskrit, English, Hindi and Gujarati in ShlokDeep. Read offline, or keep a verse on your Home Screen."
    })}

<nav class="prev-next" aria-label="Adjacent chapters">
  ${prevHTML}
  ${nextHTML}
</nav>`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Chapter",
        name: `Bhagavad Gita Chapter ${ch.number}: ${ch.title} (${ch.sanskritTitle})`,
        position: ch.number,
        url: `${SITE_URL}/gita/chapter-${ch.number}/`,
        description: ch.subtitle
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bhagavad Gita", item: `${SITE_URL}/gita/` },
          { "@type": "ListItem", position: 2, name: `Chapter ${ch.number}`, item: `${SITE_URL}/gita/chapter-${ch.number}/` }
        ]
      }
    ];

    writeOut(
      `gita/chapter-${ch.number}/index.html`,
      pageShell({
        title: `Bhagavad Gita Chapter ${ch.number}: ${ch.title} (${ch.sanskritTitle})`,
        description: `Read all ${ch.verseCount} verses of Bhagavad Gita Chapter ${ch.number} (${ch.title} — ${ch.sanskritTitle}) in Sanskrit, English, Hindi and Gujarati.`,
        canonical: `${SITE_URL}/gita/chapter-${ch.number}/`,
        activeNav: "chapters",
        jsonLd,
        body
      })
    );
  }
}

function buildVersePages(chapters, allVerses) {
  const chByNum = new Map(chapters.map((c) => [c.number, c]));

  for (let i = 0; i < allVerses.length; i++) {
    const v = allVerses[i];
    const ch = chByNum.get(v.chapter);
    const prev = i > 0 ? allVerses[i - 1] : null;
    const next = i < allVerses.length - 1 ? allVerses[i + 1] : null;

    const classicEnHTML = v.classicEn
      ? `<div class="translation-classic">
        <p>${esc(v.classicEn)}</p>
        <p class="classic-source">K. T. Telang, 1882</p>
      </div>`
      : "";

    const classicGuHTML = v.classicGu
      ? `<div class="translation-classic">
        <p>${esc(v.classicGu)}</p>
        <p class="classic-source">M. K. Gandhi, Anasaktiyoga (1930)</p>
      </div>`
      : "";

    const wordItemsHTML = v.words.length
      ? `<section class="section-block" aria-label="Word meanings">
  <h2 class="section-label">Word meanings</h2>
  <dl class="word-list">
    ${v.words
      .map(
        (w) => `<div class="word-item">
      <dt><span class="word-deva" lang="sa">${esc(w.word)}</span><span class="word-iast">${esc(w.transliteration)}</span></dt>
      <dd>${esc(w.meaning)}</dd>
    </div>`
      )
      .join("\n    ")}
  </dl>
</section>`
      : "";

    let essenceHTML = "";
    if (v.essence) {
      if (v.chapter <= 2) {
        const paras = [v.essence.whatsHappening, v.essence.theInsight, v.essence.forYou].filter(Boolean);
        if (paras.length) {
          essenceHTML = `<section class="section-block" aria-label="Essence">
  <h2 class="section-label">Essence</h2>
  <div class="essence-body">
    ${paras.map((p) => `<p>${esc(p)}</p>`).join("\n    ")}
  </div>
</section>`;
        }
      } else if (v.essence.oneLiner) {
        essenceHTML = `<section class="section-block" aria-label="Essence">
  <h2 class="section-label">Essence</h2>
  <p class="essence-oneliner">${esc(v.essence.oneLiner)}</p>
</section>`;
      }
    }

    const prevHTML = prev
      ? `<a class="pn-link" href="/gita/chapter-${prev.chapter}/verse-${prev.verse}/"><span class="pn-dir">&larr; Bhagavad Gita ${prev.chapter}.${prev.verse}</span><span class="pn-preview">${esc(clipPhrase(prev.en, 76))}</span></a>`
      : `<span></span>`;
    const nextHTML = next
      ? `<a class="pn-link is-next" href="/gita/chapter-${next.chapter}/verse-${next.verse}/"><span class="pn-dir">Bhagavad Gita ${next.chapter}.${next.verse} &rarr;</span><span class="pn-preview">${esc(clipPhrase(next.en, 76))}</span></a>`
      : `<span></span>`;

    const body = `<p class="breadcrumb"><a href="/gita/">Bhagavad Gita</a> &rsaquo; <a href="/gita/chapter-${v.chapter}/">Chapter&nbsp;${v.chapter}</a> &rsaquo; Verse&nbsp;${v.verse}</p>

<div class="verse-head">
  <h1>Bhagavad Gita ${v.chapter}.${v.verse}</h1>
  ${v.speaker ? `<p class="speaker">${esc(v.speaker)}</p>` : ""}
</div>

<div class="shloka-block">
  <p class="shloka" lang="sa">${formatShloka(v.sanskrit)}</p>
</div>
<p class="iast">${nl2br(v.iast)}</p>

<section data-lang-root aria-label="Translations">
  <div class="lang-switcher" role="tablist" aria-label="Translation language">
    <button type="button" class="lang-tab" role="tab" data-lang-tab="en" aria-selected="true">English</button>
    <button type="button" class="lang-tab" role="tab" data-lang-tab="hi" aria-selected="false" lang="hi">हिन्दी</button>
    <button type="button" class="lang-tab" role="tab" data-lang-tab="gu" aria-selected="false" lang="gu">ગુજરાતી</button>
  </div>

  <div class="translation-panel" data-lang-panel="en" data-active="true" lang="en">
    <p class="lang-fallback-label">English</p>
    <p class="translation-primary">${esc(v.en)}</p>
    <p class="translation-credit">ShlokDeep translation</p>
    ${classicEnHTML}
  </div>

  <div class="translation-panel" data-lang-panel="hi" data-active="false" lang="hi">
    <p class="lang-fallback-label">हिन्दी</p>
    <p class="translation-primary">${esc(v.hi)}</p>
    <p class="translation-credit">ShlokDeep अनुवाद</p>
  </div>

  <div class="translation-panel" data-lang-panel="gu" data-active="false" lang="gu">
    <p class="lang-fallback-label">ગુજરાતી</p>
    <p class="translation-primary">${esc(v.gu)}</p>
    <p class="translation-credit">ShlokDeep અનુવાદ</p>
    ${classicGuHTML}
  </div>
</section>

${wordItemsHTML}
${essenceHTML}
${lampBandHTML()}

<nav class="prev-next" aria-label="Adjacent verses">
  ${prevHTML}
  ${nextHTML}
</nav>`;

    const desc = `Bhagavad Gita ${v.chapter}.${v.verse} (${ch.title}) in Sanskrit, English, Hindi & Gujarati: "${clipPhrase(v.en, 110)}"`;
    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: `Bhagavad Gita ${v.chapter}.${v.verse} — Sanskrit, Meaning & Translation`,
        description: desc,
        url: `${SITE_URL}/gita/chapter-${v.chapter}/verse-${v.verse}/`,
        inLanguage: ["sa", "en", "hi", "gu"],
        datePublished: TODAY,
        dateModified: TODAY,
        isPartOf: { "@type": "Chapter", name: `Chapter ${v.chapter}: ${ch.title}`, url: `${SITE_URL}/gita/chapter-${v.chapter}/` }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bhagavad Gita", item: `${SITE_URL}/gita/` },
          { "@type": "ListItem", position: 2, name: `Chapter ${v.chapter}`, item: `${SITE_URL}/gita/chapter-${v.chapter}/` },
          { "@type": "ListItem", position: 3, name: `Verse ${v.verse}`, item: `${SITE_URL}/gita/chapter-${v.chapter}/verse-${v.verse}/` }
        ]
      }
    ];

    writeOut(
      `gita/chapter-${v.chapter}/verse-${v.verse}/index.html`,
      pageShell({
        title: `Bhagavad Gita ${v.chapter}.${v.verse} — Meaning, Sanskrit, Hindi & Gujarati`,
        description: desc,
        canonical: `${SITE_URL}/gita/chapter-${v.chapter}/verse-${v.verse}/`,
        activeNav: "chapters",
        jsonLd,
        body
      })
    );
  }
}

function buildTopicPages(themes, byId) {
  const indexRows = themes
    .map(
      (t) => `<li>
    <a class="hairline-row is-two-col" href="/gita/topics/${t.id}/">
      <span class="hairline-main">
        <strong>${esc(t.title)}</strong>
        <span>${esc(t.tagline)}</span>
      </span>
      <span class="hairline-meta">${t.verses.length} verses</span>
    </a>
  </li>`
    )
    .join("\n");

  writeOut(
    "gita/topics/index.html",
    pageShell({
      title: "Bhagavad Gita Verses by Topic — Anger, Action, Duty, Mind & Peace",
      description: "Explore curated Bhagavad Gita verses by life theme: anger, action, duty, fear, grief, the restless mind, devotion, meditation and letting go.",
      canonical: `${SITE_URL}/gita/topics/`,
      activeNav: "topics",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Bhagavad Gita Verses by Topic",
        url: `${SITE_URL}/gita/topics/`
      },
      body: `<p class="breadcrumb"><a href="/gita/">Bhagavad Gita</a> &rsaquo; Topics</p>
<h1 class="page-title">Bhagavad Gita by topic</h1>
<p class="page-sub">${themes.length} curated themes drawn directly from the 700 verses.</p>
<section class="section-block" style="border-top:0;padding-top:20px;" aria-label="All topics">
  <ul class="hairline-list">
${indexRows}
  </ul>
</section>
${lampBandHTML({
        heading: "Explore Guided Paths in ShlokDeep",
        body: "Read every verse offline and listen in Sanskrit, English, Hindi and Gujarati on iPhone and iPad."
      })}`
    })
  );

  for (const t of themes) {
    const verseRows = t.verses
      .map((entry) => {
        const v = byId.get(entry.id);
        if (!v) return "";
        return `<li>
    <a class="hairline-row" href="/gita/chapter-${v.chapter}/verse-${v.verse}/">
      <span class="hairline-num">${v.chapter}.${v.verse}</span>
      <span class="hairline-main">
        <strong>${esc(entry.note)}</strong>
        <span>${esc(clipPhrase(v.en, 118))}</span>
      </span>
      <span class="hairline-meta">&rarr;</span>
    </a>
  </li>`;
      })
      .join("\n");

    const otherTopics = themes
      .filter((o) => o.id !== t.id)
      .slice(0, 6)
      .map(
        (o) => `<li>
    <a class="hairline-row is-two-col" href="/gita/topics/${o.id}/">
      <span class="hairline-main"><strong>${esc(o.title)}</strong><span>${esc(o.tagline)}</span></span>
      <span class="hairline-meta">${o.verses.length} verses</span>
    </a>
  </li>`
      )
      .join("\n");

    const body = `<p class="breadcrumb"><a href="/gita/">Bhagavad Gita</a> &rsaquo; <a href="/gita/topics/">Topics</a> &rsaquo; ${esc(t.title)}</p>
<h1 class="page-title">Bhagavad Gita on ${esc(t.title)}</h1>
<p class="page-sub">${esc(t.tagline)}</p>
<div class="chapter-summary" style="margin-top:22px;"><p>${esc(t.intro)}</p></div>

<section class="section-block" aria-label="Verses on ${esc(t.title)}">
  <h2 class="section-label">${t.verses.length} key verses</h2>
  <ol class="hairline-list">
${verseRows}
  </ol>
</section>

${lampBandHTML({
      heading: `Hear these verses in ShlokDeep`,
      body: "Listen in Sanskrit, English, Hindi and Gujarati in ShlokDeep. Read offline, or keep a verse on your Home Screen."
    })}

<section class="section-block" aria-label="More topics">
  <h2 class="section-label">More topics</h2>
  <ul class="hairline-list">
${otherTopics}
  </ul>
</section>`;

    writeOut(
      `gita/topics/${t.id}/index.html`,
      pageShell({
        title: `Bhagavad Gita Verses on ${t.title} — ${t.verses.length} Key Shlokas`,
        description: `${t.tagline}. Read ${t.verses.length} Bhagavad Gita verses on ${t.title.toLowerCase()} in Sanskrit, English, Hindi and Gujarati.`,
        canonical: `${SITE_URL}/gita/topics/${t.id}/`,
        activeNav: "topics",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `Bhagavad Gita on ${t.title}`,
            url: `${SITE_URL}/gita/topics/${t.id}/`,
            description: t.intro
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Bhagavad Gita", item: `${SITE_URL}/gita/` },
              { "@type": "ListItem", position: 2, name: "Topics", item: `${SITE_URL}/gita/topics/` },
              { "@type": "ListItem", position: 3, name: t.title, item: `${SITE_URL}/gita/topics/${t.id}/` }
            ]
          }
        ],
        body
      })
    );
  }
}

function buildSitemaps(chapters, themes, allVerses) {
  const gitaUrls = [
    { loc: `${SITE_URL}/gita/`, priority: "1.0" },
    { loc: `${SITE_URL}/gita/topics/`, priority: "0.8" },
    ...themes.map((t) => ({ loc: `${SITE_URL}/gita/topics/${t.id}/`, priority: "0.8" })),
    ...chapters.map((c) => ({ loc: `${SITE_URL}/gita/chapter-${c.number}/`, priority: "0.85" })),
    ...allVerses.map((v) => ({ loc: `${SITE_URL}/gita/chapter-${v.chapter}/verse-${v.verse}/`, priority: "0.7" }))
  ];

  const gitaXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${gitaUrls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`;
  writeOut("sitemap-gita.xml", gitaXml);

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE_URL}/sitemap-times-tables.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemap-gita.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
</sitemapindex>
`;
  writeOut("sitemap.xml", indexXml);
  return gitaUrls.length;
}

const chapters = loadChapters();
const themes = loadThemes();
const { all, byId } = loadAllVerses(chapters);

buildHubPage(chapters, themes, byId);
buildChapterPages(chapters, all);
buildVersePages(chapters, all);
buildTopicPages(themes, byId);
const gitaUrlCount = buildSitemaps(chapters, themes, all);

console.log(`Built ${gitaUrlCount} ShlokDeep /gita/ pages (1 hub, 18 chapters, ${all.length} verses, ${themes.length + 1} topic pages) + sitemap-gita.xml + sitemap.xml index.`);
