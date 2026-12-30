import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_URL = "https://priyans.com";
const APP_ID = "1456677395";
const APP_STORE_URL = `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=119992202&amp;ct=priyans-math&amp;mt=8`;
const MODIFIED = "2026-12-30";

const TABLES = [
  {
    n: 2,
    slug: "2-times-table",
    title: "2 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 2 times table free online. Instant quiz, visual dot explanations, doubling tricks, 2× chart and printable worksheet. No ads or sign-in.",
    h1: "2 times table",
    tricks: [
      {
        heading: "Just double the number",
        body: "Multiplying by 2 is the same as adding a number to itself. If you know doubles like 7 + 7 or 9 + 9, you already know the 2 times table.",
        example: "2 × 8 = 8 + 8 = 16"
      },
      {
        heading: "Every answer is even",
        body: "The last digit always cycles through 2, 4, 6, 8, 0. If an answer ends in 1, 3, 5, 7 or 9, stop and check again.",
        example: "2, 4, 6, 8, 10, 12, 14, 16, 18, 20"
      },
      {
        heading: "Count in pairs",
        body: "Think of socks, shoes or bicycle wheels. Six pairs of shoes is 12 shoes; twelve pairs is 24.",
        example: "2 × 12 = 12 + 12 = 24"
      }
    ],
    faqs: [
      {
        q: "What age should children learn the 2 times table?",
        a: "Most children start the 2 times table around ages 6 to 7 (Year 2 in Australia and the UK), alongside the 5 and 10 times tables."
      },
      {
        q: "What is the easiest way to remember 2 × 7, 2 × 8 and 2 × 9?",
        a: "Link them to doubles: 7 + 7 = 14, 8 + 8 = 16 and 9 + 9 = 18. Practising doubles first makes the whole 2× table automatic."
      }
    ]
  },
  {
    n: 3,
    slug: "3-times-table",
    title: "3 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 3 times table free online with instant feedback, dot-array explanations, digit-sum tricks, full 3× chart and printable worksheet. No ads.",
    h1: "3 times table",
    tricks: [
      {
        heading: "Double it, then add one more",
        body: "Start from the 2 times table you already know, then add the number one extra time.",
        example: "3 × 7 = (2 × 7) + 7 = 14 + 7 = 21"
      },
      {
        heading: "Check with the digit sum",
        body: "Add the digits of any answer in the 3 times table and you always get 3, 6 or 9. For 27, 2 + 7 = 9, so it belongs.",
        example: "3 × 8 = 24 → 2 + 4 = 6"
      },
      {
        heading: "Alternating odd and even",
        body: "Answers switch between odd and even every step: 3 (odd), 6 (even), 9 (odd), 12 (even). Multiplying 3 by an even number always gives an even answer.",
        example: "3 × 6 = 18 (even) · 3 × 7 = 21 (odd)"
      }
    ],
    faqs: [
      {
        q: "Which 3 times table facts do kids mix up most?",
        a: "3 × 7 = 21, 3 × 8 = 24 and 3 × 9 = 27 are the most common stumbles. Using 'double plus one more' (16 + 8 = 24) removes guesswork."
      },
      {
        q: "How can I check if a bigger number is in the 3 times table?",
        a: "Add its digits together. If the sum is 3, 6 or 9 (like 36 → 3 + 6 = 9), it is a multiple of 3."
      }
    ]
  },
  {
    n: 4,
    slug: "4-times-table",
    title: "4 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 4 times table free online. Interactive quiz, double-and-double-again tricks, 4× reference chart and printable PDF worksheet. Zero ads.",
    h1: "4 times table",
    tricks: [
      {
        heading: "Double, then double again",
        body: "Multiplying by 4 is the same as doubling twice. It works for every number, even big ones.",
        example: "4 × 7 → double 7 = 14 → double 14 = 28"
      },
      {
        heading: "The last digits repeat every five",
        body: "Look at the ones digits: 4, 8, 2, 6, 0 — then 4, 8, 2, 6, 0 again. Every answer in the 4 times table is even.",
        example: "4, 8, 12, 16, 20 · 24, 28, 32, 36, 40"
      },
      {
        heading: "Build 4 × 9 and 4 × 12 from 4 × 10",
        body: "Anchor on 4 × 10 = 40. Subtract 4 once for 4 × 9 = 36, or add 8 for 4 × 12 = 48.",
        example: "4 × 12 = 40 + 8 = 48"
      }
    ],
    faqs: [
      {
        q: "Why does double-and-double-again work for the 4 times table?",
        a: "Because 4 = 2 × 2. Doubling once multiplies by 2, and doubling the result multiplies by 4."
      },
      {
        q: "Which facts in the 4 times table need extra practice?",
        a: "4 × 7 = 28, 4 × 8 = 32 and 4 × 12 = 48 take the longest to stick. Doubling 7 → 14 → 28 and 8 → 16 → 32 makes them fast."
      }
    ]
  },
  {
    n: 5,
    slug: "5-times-table",
    title: "5 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 5 times table free online. Interactive quiz, clock-face and half-of-ten tricks, 5× chart and free printable worksheet. No ads or accounts.",
    h1: "5 times table",
    tricks: [
      {
        heading: "Ends in 5 or 0 every time",
        body: "Even numbers multiplied by 5 end in 0. Odd numbers multiplied by 5 end in 5.",
        example: "5 × 6 = 30 (ends in 0) · 5 × 7 = 35 (ends in 5)"
      },
      {
        heading: "Half of the 10 times table",
        body: "For any even number, halve it and put a 0 on the end. Half of 8 is 4, so 5 × 8 = 40.",
        example: "5 × 12 → half of 12 is 6 → 60"
      },
      {
        heading: "Read it off an analogue clock",
        body: "Every big number on a clock face marks 5 minutes: 3 is 15 minutes, 6 is 30, 9 is 45 and 12 is 60.",
        example: "Clock at 7 → 5 × 7 = 35 minutes"
      }
    ],
    faqs: [
      {
        q: "Why is the 5 times table so important for harder tables?",
        a: "The 5× fact is the anchor for 6×, 7× and 8×. Once a child knows 5 × 8 = 40, they can solve 7 × 8 by adding 2 × 8 (40 + 16 = 56)."
      },
      {
        q: "How do kids practise 5 × 11 and 5 × 12?",
        a: "Use 5 × 10 = 50 as the stepping stone: add 5 once for 55, and add 10 for 60."
      }
    ]
  },
  {
    n: 6,
    slug: "6-times-table",
    title: "6 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 6 times table free online. Interactive quiz, ×5-plus-one and even-number rhyme tricks, 6× chart and printable PDF worksheet. Zero ads.",
    h1: "6 times table",
    tricks: [
      {
        heading: "The even-number match",
        body: "When you multiply 6 by 2, 4, 6 or 8, the answer ends in that exact same digit, and the tens digit is half of it.",
        example: "6 × 4 = 24 · 6 × 6 = 36 · 6 × 8 = 48"
      },
      {
        heading: "Start from ×5 and add one more",
        body: "Because 6 = 5 + 1, multiply by 5 first and add the number once. This solves 6 × 7 and 6 × 9 cleanly.",
        example: "6 × 7 = (5 × 7) + 7 = 35 + 7 = 42"
      },
      {
        heading: "Double the 3 times table",
        body: "If you already know the 3 times table, just double the answer to get the 6 times table.",
        example: "3 × 9 = 27 → double 27 → 6 × 9 = 54"
      }
    ],
    faqs: [
      {
        q: "Why do children find 6 × 7 = 42 and 6 × 8 = 48 tricky?",
        a: "6 × 7 and 6 × 8 sit in the middle of the grid where skip-counting from 6 takes too long. Splitting 6 into 5 + 1 (35 + 7 = 42) or using the rhyme '6 times 8 is 48' fixes it."
      },
      {
        q: "Does the even-number trick work for 6 × 10 or 6 × 12?",
        a: "It's cleanest for 2, 4, 6 and 8 (12, 24, 36, 48). For 6 × 12, split 12 into 10 + 2: 60 + 12 = 72."
      }
    ]
  },
  {
    n: 7,
    slug: "7-times-table",
    title: "7 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 7 times table free online. Instant quiz, visual 5+2 dot breakdown, tricks for 7×8=56 and 7×7=49, full 7× chart and printable worksheet.",
    h1: "7 times table",
    tricks: [
      {
        heading: "Split 7 into 5 + 2",
        body: "Every 7 times fact breaks into two easy tables: multiply by 5, multiply by 2, and add them together.",
        example: "7 × 8 = (5 × 8) + (2 × 8) = 40 + 16 = 56"
      },
      {
        heading: "5, 6, 7, 8 unlocks the hardest fact",
        body: "The single most missed fact in school is <span class=\"nowrap\">7 &times; 8 = 56</span>. Read the four digits in order: five, six, seven, eight (<span class=\"nowrap\">56 = 7 &times; 8</span>).",
        example: "56 = 7 × 8 (five, six, seven, eight)"
      },
      {
        heading: "Flip the order to use tables you know",
        body: "Once you know <span class=\"nowrap\">2&times;&ndash;6&times;</span> and <span class=\"nowrap\">9&times;&ndash;11&times;</span>, only three brand-new facts remain in the 7 times table: <span class=\"nowrap\">7 &times; 7 = 49</span>, <span class=\"nowrap\">7 &times; 8 = 56</span> and <span class=\"nowrap\">7 &times; 12 = 84</span>.",
        example: "7 × 4 = 4 × 7 = 28 · 7 × 9 = 9 × 7 = 63"
      }
    ],
    faqs: [
      {
        q: "Why is the 7 times table considered the hardest?",
        a: "7 is prime and doesn't have an easy ending-digit cycle like 2, 5 or 10. Splitting 7 into 5 + 2 turns every 7× question into two fast steps."
      },
      {
        q: "Which three facts should we focus on first in the 7 times table?",
        a: "Once your child knows 2×–6× and 9×–11×, focus on the three remaining facts: 7 × 7 = 49, 7 × 8 = 56 and 7 × 12 = 84."
      }
    ]
  },
  {
    n: 8,
    slug: "8-times-table",
    title: "8 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 8 times table free online. Interactive quiz, triple-doubling and descending-digit tricks, 8× reference chart and printable PDF worksheet.",
    h1: "8 times table",
    tricks: [
      {
        heading: "Double three times",
        body: "Because 8 = 2 × 2 × 2, doubling a number three times always gives the exact 8 times answer.",
        example: "8 × 7 → 14 → 28 → 56"
      },
      {
        heading: "Ones digit drops by 2 every step",
        body: "Watch the last digits: 8, 6, 4, 2, 0 — then 8, 6, 4, 2, 0 again. Every answer in the 8 times table is even.",
        example: "8, 16, 24, 32, 40 · 48, 56, 64, 72, 80"
      },
      {
        heading: "8 × 8 = 64 (a square to memorise)",
        body: "Once you know 8 × 8 = 64 (the number of squares on a chessboard), 8 × 7 is 8 less (56) and 8 × 9 is 8 more (72).",
        example: "64 − 8 = 56 · 64 + 8 = 72"
      }
    ],
    faqs: [
      {
        q: "How can kids remember 8 × 7, 8 × 8 and 8 × 9?",
        a: "Anchor on 8 × 8 = 64 (a chessboard has 8 rows of 8 squares), use 5-6-7-8 for 8 × 7 = 56, and subtract 8 from 80 for 8 × 9 = 72."
      },
      {
        q: "What is 8 × 12?",
        a: "8 × 12 = 96. Split 12 into 10 + 2: (8 × 10) + (8 × 2) = 80 + 16 = 96."
      }
    ]
  },
  {
    n: 9,
    slug: "9-times-table",
    title: "9 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 9 times table free online. Interactive quiz, ×10-minus-one and digit-sum-9 tricks, full 9× chart and printable worksheet. Zero ads.",
    h1: "9 times table",
    tricks: [
      {
        heading: "Multiply by 10, then subtract one group",
        body: "Because 9 is just one less than 10, jump to the 10 times table and take away the number once.",
        example: "9 × 7 = 70 − 7 = 63"
      },
      {
        heading: "Tens digit is one less, digits add to 9",
        body: "For 9 × 2 through 9 × 10, the tens digit is one less than the number you multiplied by, and the two digits always add up to 9.",
        example: "9 × 8 → tens is 7, and 7 + 2 = 9 → 72"
      },
      {
        heading: "Mirror pairs across the table",
        body: "Notice the reversed digits: 18 & 81, 27 & 72, 36 & 63, 45 & 54. Spotting the mirror stops slips between 63 and 36.",
        example: "9 × 4 = 36 ↔ 9 × 7 = 63"
      }
    ],
    faqs: [
      {
        q: "Does the digit-sum trick work for 9 × 11 and 9 × 12?",
        a: "The digits of 99 add to 18 (1 + 8 = 9) and 108 adds to 9 (1 + 0 + 8 = 9), so the digit-sum rule keeps working! For computing them fast, use 90 + 9 = 99 and 120 − 12 = 108."
      },
      {
        q: "Should kids rely on the 9× finger trick forever?",
        a: "The finger trick is a great starter for ages 7–8, while '×10 minus one' (70 − 7 = 63) is faster in timed checks and scales to bigger numbers."
      }
    ]
  },
  {
    n: 10,
    slug: "10-times-table",
    title: "10 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 10 times table free online. Interactive quiz, place-value explanation, 10× reference chart and free printable worksheet. No ads or sign-in.",
    h1: "10 times table",
    tricks: [
      {
        heading: "Every digit shifts one place left",
        body: "Multiplying a whole number by 10 moves it into the tens column and puts a 0 in the ones column.",
        example: "10 × 7 = 70 · 10 × 12 = 120"
      },
      {
        heading: "Your launchpad for 9×, 11× and 12×",
        body: "Knowing 10× cold lets you solve neighbouring tables in one step: subtract once for 9×, add once for 11×, or add double for 12×.",
        example: "10 × 8 = 80 → 9 × 8 = 72 · 11 × 8 = 88"
      },
      {
        heading: "Double the 5 times table",
        body: "Every 10× fact is twice the matching 5× fact, and every answer ends in 0.",
        example: "5 × 6 = 30 → 10 × 6 = 60"
      }
    ],
    faqs: [
      {
        q: "Why teach 'shift one place left' instead of only 'add a zero'?",
        a: "For whole numbers, adding a zero works, but understanding place value prevents confusion later when children multiply decimals like 1.5 × 10 = 15."
      },
      {
        q: "Which tables should come right after 10×?",
        a: "Move to 5× (half of 10×) and 2× first, then use 10× to unlock 9× and 11×."
      }
    ]
  },
  {
    n: 11,
    slug: "11-times-table",
    title: "11 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 11 times table free online. Interactive quiz, twin-digits trick and 11×11/11×12 split method, full 11× chart and printable worksheet.",
    h1: "11 times table",
    tricks: [
      {
        heading: "Twin digits from 1 to 9",
        body: "For 11 × 1 up to 11 × 9, simply write the single digit twice: 11, 22, 33, 44, 55, 66, 77, 88, 99.",
        example: "11 × 7 = 77 · 11 × 9 = 99"
      },
      {
        heading: "For 11 × 11 and 11 × 12: split and add in the middle",
        body: "Put the two digits apart and drop their sum in between. For 11 × 12, put 1 and 2 apart and place 1 + 2 = 3 in the middle: 132.",
        example: "11 × 11 → 1 (1+1) 1 = 121 · 11 × 12 → 1 (1+2) 2 = 132"
      },
      {
        heading: "Or use ×10 plus one more",
        body: "Because 11 = 10 + 1, multiply by 10 and add the number once. This never breaks, even past 12.",
        example: "11 × 12 = 120 + 12 = 132"
      }
    ],
    faqs: [
      {
        q: "Where do kids get caught out in the 11 times table?",
        a: "Almost always on 11 × 10 = 110, 11 × 11 = 121 and 11 × 12 = 132, where the twin-digit shortcut stops working. Using '×10 plus one more' solves all three."
      },
      {
        q: "Why is 11 × 12 = 132 easy to verify?",
        a: "10 × 12 is 120, plus one more 12 is 132 — and the outer digits 1 and 2 sum to the middle digit 3."
      }
    ]
  },
  {
    n: 12,
    slug: "12-times-table",
    title: "12 Times Table Practice, Chart & Printable Worksheet",
    meta: "Practise the 12 times table free online. Interactive quiz, ×10-plus-×2 breakdown, dozens and months tricks, 12× chart and printable PDF worksheet.",
    h1: "12 times table",
    tricks: [
      {
        heading: "Split 12 into 10 + 2",
        body: "Multiply by 10, double the number, and add them together. It turns every 12× question into mental arithmetic you already know.",
        example: "12 × 7 = (10 × 7) + (2 × 7) = 70 + 14 = 84"
      },
      {
        heading: "Double the 6 times table",
        body: "Every 12× answer is double the matching 6× answer — and every answer in the 12 times table is even.",
        example: "6 × 8 = 48 → double 48 → 12 × 8 = 96"
      },
      {
        heading: "Watch the tens +1, ones +2 rhythm",
        body: "Up to 12 × 4, the tens digit goes up by 1 and the ones digit goes up by 2 (12, 24, 36, 48). Think of egg cartons (dozens) and months in a year.",
        example: "12 × 12 = 120 + 24 = 144 (one gross)"
      }
    ],
    faqs: [
      {
        q: "What are the hardest facts in the 12 times table?",
        a: "12 × 7 = 84, 12 × 8 = 96, 12 × 9 = 108 and 12 × 12 = 144. Splitting 12 into 10 + 2 (e.g. 90 + 18 = 108) makes every one of them reliable."
      },
      {
        q: "Is the 12 times table tested in Year 4?",
        a: "England's Year 4 Multiplication Tables Check assesses up to 12 × 12 (with extra weight on 6×, 7×, 8×, 9× and 12×), while the Australian Curriculum v9 expects fluency to 10 × 10 in Year 4 and extends mental strategies to larger numbers like 12×."
      }
    ]
  }
];

function appStoreBadgeSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48" role="img" aria-label="Download on the App Store">
  <rect x="0.75" y="0.75" width="158.5" height="46.5" rx="9" fill="#000000" stroke="#a6a6a6" stroke-width="1.5"/>
  <path fill="#ffffff" d="M31.6 24.4c0-3.3 2.7-4.9 2.8-5-1.5-2.2-3.9-2.5-4.8-2.6-2-.2-4 1.2-5 1.2-1 0-2.6-1.2-4.3-1.1-2.2 0-4.2 1.3-5.3 3.3-2.3 4-.6 9.8 1.6 13 1.1 1.6 2.4 3.3 4.1 3.2 1.6-.1 2.3-1.1 4.3-1.1 2 0 2.6 1.1 4.3 1 1.8 0 2.9-1.6 4-3.2 1.3-1.8 1.8-3.6 1.8-3.7-.1-.1-3.5-1.4-3.5-5.2zm-3.3-9.8c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.9.9-3.8 2-.8.9-1.6 2.5-1.4 4 1.5.1 3-.7 3.9-1.9z"/>
  <text x="46" y="18" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" font-size="9.5" font-weight="500">Download on the</text>
  <text x="46" y="34" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif" font-size="17" font-weight="600" letter-spacing="-0.3">App Store</text>
</svg>`;
}

function headerHTML(activeNav) {
  const nav = [
    { href: "/times-tables/", label: "Practice", id: "hub" },
    { href: "/times-tables/worksheets/", label: "Worksheets", id: "worksheets" },
    { href: "/times-tables/speed-test/", label: "Speed Check", id: "speed" },
    { href: "/times-tables/guides/", label: "Guides", id: "guides" }
  ];
  return `<header class="site-header">
  <div class="wrap">
    <div class="header-brand-row">
      <a class="brand" href="/times-tables/">
        <img src="/assets/math-practice.png" alt="" width="24" height="24">
        <span>Math Practice</span>
      </a>
      <a class="header-cta header-cta-mobile" href="${APP_STORE_URL}" rel="noopener">Get iOS App</a>
    </div>
    <div class="header-right">
      <nav class="top-nav" aria-label="Times tables navigation">
        ${nav.map((item) => `<a href="${item.href}"${activeNav === item.id ? ' aria-current="page"' : ""}>${item.label}</a>`).join("")}
      </nav>
      <a class="header-cta header-cta-desktop" href="${APP_STORE_URL}" rel="noopener">Get iOS App</a>
    </div>
  </div>
</header>`;
}

function footerHTML() {
  return `<footer class="site-footer">
  <div class="wrap">
    <span>Math Practice · No ads, no accounts, no tracking.</span>
    <nav aria-label="Footer">
      <a href="/times-tables/">Practice</a>
      <a href="/times-tables/chart/">12&times;12 Chart</a>
      <a href="/times-tables/flashcards/">Flashcards</a>
      <a href="/times-tables/worksheets/">Worksheets</a>
      <a href="/times-tables/speed-test/">Speed Check</a>
      <a href="/times-tables/guides/">Guides</a>
      <a href="/math-practice/">Support</a>
      <a href="/math-practice/privacy.html">Privacy</a>
      <a href="/">priyans.com</a>
    </nav>
  </div>
</footer>`;
}

function ctaBandHTML() {
  return `<section class="cta-band" aria-label="Math Practice iOS app">
  <div>
    <p class="cta-eyebrow">For grown-ups</p>
    <div class="cta-app">
      <img src="/assets/math-practice.png" alt="Math Practice app icon" width="48" height="48">
      <div>
        <p class="cta-app-name">Math Practice: Times Tables</p>
        <p class="cta-app-sub">For iPhone and iPad · Ages 6 to 10</p>
      </div>
    </div>
    <p class="cta-lead">Play Daily Ten offline for free. Try handwriting in three games, then unlock it with the one-time Family pack.</p>
    <div class="cta-actions">
      <a class="appstore-badge" href="${APP_STORE_URL}" rel="noopener">${appStoreBadgeSVG()}</a>
      <p class="cta-price">No ads, accounts or subscriptions</p>
    </div>
  </div>
  <div class="cta-shot">
    <img src="/assets/math-practice-write.png" alt="Handwriting answer 48 for 6 times 8 in the Math Practice iOS app" width="540" height="565" loading="lazy">
  </div>
  <figure class="store-qr" aria-hidden="true"><img src="/assets/store-math.png" width="141" height="141" alt="" loading="lazy"><figcaption>Scan for the app</figcaption></figure>
</section>`;
}

function quizCardHTML(tableValue, mode) {
  return `<section class="card quiz-card" data-quiz-root data-table="${tableValue}" data-quiz-mode="${mode}" aria-label="Interactive times tables practice">
  <div class="quiz-bar">
    <span class="quiz-meta" data-quiz-meta>${tableValue === "mixed" ? "Mixed tables" : `${tableValue} times table`}</span>
    <div class="quiz-controls">
      <button type="button" class="quiet-btn" data-quiz-showme-btn>Show me</button>
      <button type="button" class="quiet-btn" data-quiz-mode-toggle aria-pressed="false">Type it</button>
    </div>
  </div>
  <div class="question-wrap">
    <p class="question-text" data-quiz-question>${tableValue === "mixed" ? "7 × 8" : `${tableValue} × 7`}</p>
  </div>
  <div class="choices" data-quiz-choices></div>
  <form class="type-form" data-quiz-type-form hidden>
    <label class="skip" for="quiz-answer-input">Type your answer</label>
    <input id="quiz-answer-input" class="type-input" data-quiz-type-input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="?" aria-label="Type your answer">
    <button type="submit" class="btn-primary">Check</button>
  </form>
  <div class="feedback-row">
    <div class="feedback-msg" data-quiz-feedback aria-live="polite"></div>
    <div class="feedback-actions">
      <button type="button" class="btn-primary" data-quiz-next hidden>Next</button>
    </div>
  </div>
  <div class="show-me-box" data-quiz-showme-box hidden></div>
  <div class="quiz-recap" data-quiz-recap hidden></div>
</section>`;
}

function pageShell({ title, description, canonical, activeNav, jsonLd, body, wrapClass = "" }) {
  const ldScripts = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="apple-itunes-app" content="app-id=${APP_ID}, affiliate-data=pt=119992202&amp;ct=priyans-math">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE_URL}/assets/math-practice.png">
<meta name="theme-color" content="#f6f6f8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111014" media="(prefers-color-scheme: dark)">
<link rel="preload" href="/assets/fonts/BricolageGrotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/times-tables/style.css">
${ldScripts}
<link rel="stylesheet" href="/assets/store-qr.css">
</head>
<body>
<a class="skip" href="#main">Skip to practice</a>
${headerHTML(activeNav)}
<main id="main" class="wrap${wrapClass ? " " + wrapClass : ""}">
${body}
</main>
${footerHTML()}
<script src="/times-tables/app.js" defer></script>
</body>
</html>
`;
}

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

// 1. Hub page: /times-tables/
function buildHub() {
  const chipsHTML = [
    `<button type="button" class="chip" data-hub-table="mixed" aria-pressed="true">Mixed</button>`,
    ...TABLES.map((t) => `<button type="button" class="chip" data-hub-table="${t.n}" aria-pressed="false">${t.n}&times;</button>`)
  ].join("");

  const hubBody = `<div class="page-top">
  <h1>Times tables practice</h1>
  <div class="chips" role="group" aria-label="Choose a times table">${chipsHTML}</div>
</div>

<div class="hero-grid">
  ${quizCardHTML("mixed", "hub")}
  <aside class="card side-card" aria-label="Individual tables and tools">
    <h2>Pick a table page</h2>
    <div class="table-links-grid">
      ${TABLES.map((t) => `<a class="table-link-tile" href="/times-tables/${t.slug}/">${t.n}&times;</a>`).join("")}
    </div>
    <div class="tool-links">
      <a class="tool-link" href="/times-tables/worksheets/">
        <div>
          <strong>Printable worksheets</strong>
          <span>20, 30 or 40 questions with optional answer key.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
      <a class="tool-link" href="/times-tables/speed-test/">
        <div>
          <strong>Times tables speed check</strong>
          <span>25 questions with an optional 6-second timer.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
      <a class="tool-link" href="/times-tables/chart/">
        <div>
          <strong>Printable 12&times;12 chart</strong>
          <span>Interactive grid + single-page wall poster PDF.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
      <a class="tool-link" href="/times-tables/flashcards/">
        <div>
          <strong>Times tables flashcards</strong>
          <span>Flip cards with visual dot explanations on the back.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </aside>
</div>

${ctaBandHTML()}

<section class="content-section" aria-label="How this practice works">
  <h2>Built for calm daily practice</h2>
  <div class="faq-list">
    <div class="faq-item">
      <h3>Visual &ldquo;Show me&rdquo; explanations</h3>
      <p>When a question is missed, a dot array splits larger tables into 5 rows plus the rest (for example 7 &times; 8 becomes 5 &times; 8 and 2 &times; 8) so children see why the answer works instead of guessing.</p>
    </div>
    <div class="faq-item">
      <h3>Tap or type, on any device</h3>
      <p>Younger children can tap big answer tiles or press keys 1 to 4. Older children preparing for a timed check can switch to &ldquo;Type it&rdquo; at any moment.</p>
    </div>
    <div class="faq-item">
      <h3>Free printable PDF worksheets</h3>
      <p>Generate fresh 20, 30 or 40 question multiplication sheets for any combination of tables from 2&times; to 12&times;, with a clean answer key on page two.</p>
    </div>
    <div class="faq-item">
      <h3>Private by design</h3>
      <p>No sign-in, no ads, no cookies and no third-party trackers. Everything runs right in your browser.</p>
    </div>
  </div>
</section>

<section class="content-section" aria-label="Guides for parents and teachers">
  <h2>Guides for parents &amp; teachers</h2>
  <div class="guides-grid">
    ${GUIDES.map((g) => `<a class="guide-card" href="/times-tables/guides/${g.slug}/">
      <div>
        <h3>${g.cardTitle}</h3>
        <p>${g.cardSummary}</p>
      </div>
      <span class="guide-card-link">Read guide &rarr;</span>
    </a>`).join("")}
  </div>
</section>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Times Tables Practice — Math Practice",
      url: `${SITE_URL}/times-tables/`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      audience: { "@type": "EducationalAudience", educationalRole: "student" },
      description: "Free interactive times tables practice (2× to 12×), 25-question speed check and printable multiplication worksheets with zero ads or accounts."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which times tables can children practise here?",
          acceptedAnswer: { "@type": "Answer", text: "Children can practise every table from 2× to 12× individually or mixed, plus take a 25-question Multiplication Tables Check speed test and print free worksheets." }
        },
        {
          "@type": "Question",
          name: "Is Math Practice free and safe for children?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. The web practice tool and printable worksheets are free with no ads, no sign-in and no tracking. The companion iPhone and iPad app also has no ads or accounts." }
        }
      ]
    }
  ];

  writeOut(
    "times-tables/index.html",
    pageShell({
      title: "Free Times Tables Practice, Speed Check & Printable Worksheets",
      description: "Practise times tables 2× to 12× free online. Instant tap or type quiz with visual dot explanations, 25-question speed check and printable worksheets. No ads.",
      canonical: `${SITE_URL}/times-tables/`,
      activeNav: "hub",
      jsonLd,
      body: hubBody
    })
  );
}

// 2. 11 Single Table pages: /times-tables/2-times-table/ ... /12-times-table/
function buildTablePage(t) {
  const chipsHTML = [
    `<a class="chip" href="/times-tables/">Mixed</a>`,
    ...TABLES.map((other) =>
      `<a class="chip" href="/times-tables/${other.slug}/"${other.n === t.n ? ' aria-current="page"' : ""}>${other.n}&times;</a>`
    )
  ].join("");

  const chartItems = [];
  for (let m = 1; m <= 12; m++) {
    chartItems.push(`<li><span>${t.n} &times; ${m}</span><strong>${t.n * m}</strong></li>`);
  }

  const body = `<div class="page-top">
  <h1>${t.h1}</h1>
  <nav class="chips" aria-label="Switch times table">${chipsHTML}</nav>
</div>

<div class="hero-grid">
  ${quizCardHTML(String(t.n), "single")}
  <aside class="card side-card" aria-label="${t.n} times table chart">
    <h2>${t.n} times table chart</h2>
    <ol class="chart-list">${chartItems.join("")}</ol>
    <div class="side-actions">
      <button type="button" class="btn-primary" data-print-table="${t.n}">Print ${t.n}&times; worksheet</button>
      <a class="btn-secondary" href="/times-tables/worksheets/?table=${t.n}">Customise sheet</a>
    </div>
  </aside>
</div>

<div class="print-only-sheet" data-table-print-sheet aria-hidden="true"></div>

${ctaBandHTML()}

<section class="content-section" aria-label="Tricks for the ${t.n} times table">
  <h2>How to remember the ${t.n} times table</h2>
  <div class="tricks-grid">
    ${t.tricks.map((tr) => `<article class="trick-card">
      <h3>${tr.heading}</h3>
      <p>${tr.body}</p>
      <p class="trick-example">${tr.example}</p>
    </article>`).join("")}
  </div>
</section>

<section class="content-section" aria-label="Common questions about the ${t.n} times table">
  <h2>Questions about the ${t.n} times table</h2>
  <div class="faq-list">
    ${t.faqs.map((f) => `<div class="faq-item">
      <h3>${f.q}</h3>
      <p>${f.a}</p>
    </div>`).join("")}
  </div>
</section>

<section class="content-section" aria-label="Other times tables">
  <h2>Practise other tables</h2>
  <div class="other-tables">
    <a class="chip" href="/times-tables/">Mixed practice</a>
    ${TABLES.filter((o) => o.n !== t.n).map((o) => `<a class="chip" href="/times-tables/${o.slug}/">${o.n} times table</a>`).join("")}
    <a class="chip" href="/times-tables/worksheets/?table=${t.n}">Printable ${t.n}&times; worksheets</a>
    <a class="chip" href="/times-tables/speed-test/">25-question speed check</a>
  </div>
</section>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${t.n} Times Table Practice & Worksheet`,
      url: `${SITE_URL}/times-tables/${t.slug}/`,
      learningResourceType: "Practice problem",
      educationalLevel: "Primary school (ages 6–10)",
      isAccessibleForFree: true,
      description: t.meta
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    }
  ];

  writeOut(
    `times-tables/${t.slug}/index.html`,
    pageShell({
      title: t.title,
      description: t.meta,
      canonical: `${SITE_URL}/times-tables/${t.slug}/`,
      activeNav: "hub",
      jsonLd,
      body
    })
  );
}

// 3. Printable Worksheets page: /times-tables/worksheets/
function buildWorksheets() {
  const body = `<div class="page-top">
  <h1>Printable times tables worksheets</h1>
</div>

<section data-worksheets-root>
  <div class="card ws-controls-card">
    <div class="ws-controls">
      <div>
        <span class="control-group-label">Tables to include</span>
        <div class="chips" role="group" aria-label="Choose tables for worksheet">
          ${TABLES.map((t) => `<button type="button" class="chip" data-ws-table="${t.n}" aria-pressed="true">${t.n}&times;</button>`).join("")}
        </div>
        <div class="ws-actions" style="margin-top: 10px;">
          <button type="button" class="quiet-btn" data-ws-preset="2,5,10">Starter (2, 5, 10)</button>
          <button type="button" class="quiet-btn" data-ws-preset="3,4,6">Middle (3, 4, 6)</button>
          <button type="button" class="quiet-btn" data-ws-preset="7,8,9,12">Tricky (7, 8, 9, 12)</button>
          <button type="button" class="quiet-btn" data-ws-preset="2,3,4,5,6,7,8,9,10,11,12">All (2–12)</button>
        </div>
      </div>
      <div>
        <div class="ws-options-row">
          <div>
            <span class="control-group-label">Questions</span>
            <div class="segmented" role="group" aria-label="Question count">
              <button type="button" data-ws-count="20" aria-pressed="true">20</button>
              <button type="button" data-ws-count="30" aria-pressed="false">30</button>
              <button type="button" data-ws-count="40" aria-pressed="false">40</button>
            </div>
          </div>
          <div>
            <span class="control-group-label">Order</span>
            <div class="segmented" role="group" aria-label="Question order">
              <button type="button" data-ws-order="mixed" aria-pressed="true">Mixed</button>
              <button type="button" data-ws-order="ordered" aria-pressed="false">Ordered</button>
            </div>
          </div>
          <label class="check-toggle">
            <input type="checkbox" data-ws-key checked>
            <span>Answer key (page 2)</span>
          </label>
        </div>
        <div class="ws-actions">
          <button type="button" class="btn-primary" data-ws-print>Print / Save PDF</button>
          <button type="button" class="btn-secondary" data-ws-shuffle>New questions</button>
        </div>
        <p class="post-print-tip" data-post-print-tip hidden>For offline times tables practice on iPhone or iPad, try <a href="${APP_STORE_URL}" rel="noopener">Math Practice</a>.</p>
      </div>
    </div>
  </div>

  <div class="ws-preview-wrap" data-ws-preview aria-live="polite"></div>
</section>

<section class="content-section" aria-label="Worksheets by school year">
  <h2>Worksheets by school year</h2>
  <div class="other-tables">
    <a class="chip" href="/times-tables/year-2-worksheets/">Year 2 worksheets</a>
    <a class="chip" href="/times-tables/year-3-worksheets/">Year 3 worksheets</a>
    <a class="chip" href="/times-tables/year-4-worksheets/">Year 4 worksheets</a>
    <a class="chip" href="/times-tables/chart/">Printable 12&times;12 chart</a>
  </div>
</section>

${ctaBandHTML()}

<section class="content-section" aria-label="Printing tips">
  <h2>Clean printouts for A4 and Letter paper</h2>
  <div class="faq-list">
    <div class="faq-item">
      <h3>How do I save a PDF instead of printing?</h3>
      <p>Click <strong>Print / Save PDF</strong>, then choose <strong>Save as PDF</strong> as your printer destination. All buttons and site navigation are hidden automatically.</p>
    </div>
    <div class="faq-item">
      <h3>Why are there always 10 rows per page?</h3>
      <p>20 questions print in 2 wide columns, 30 in 3 columns and 40 in 4 columns — keeping every line roomy enough for young handwriting on a single sheet, with the answer key on page two.</p>
    </div>
  </div>
</section>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Printable Times Tables Worksheets Generator",
    url: `${SITE_URL}/times-tables/worksheets/`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    description: "Create free printable multiplication worksheets (20, 30 or 40 questions) for tables 2× to 12× with an optional answer key on page two. Fits A4 and Letter."
  };

  writeOut(
    "times-tables/worksheets/index.html",
    pageShell({
      title: "Free Printable Times Tables Worksheets PDF (2× to 12×)",
      description: "Build and print free times tables worksheets (20, 30 or 40 questions) for any tables from 2× to 12× with an optional answer key on page two. No sign-in.",
      canonical: `${SITE_URL}/times-tables/worksheets/`,
      activeNav: "worksheets",
      jsonLd,
      body
    })
  );
}

// 4. Speed Check page: /times-tables/speed-test/
function buildSpeedTest() {
  const body = `<div class="page-top">
  <h1>Times tables speed test</h1>
</div>

<div class="hero-grid" data-speed-root>
  <section class="card quiz-card" aria-label="25-question times tables speed check">
    <div class="quiz-bar">
      <span class="quiz-meta" data-speed-progress-label>Question 1 of 25</span>
      <div class="quiz-controls">
        <button type="button" class="quiet-btn" data-speed-timer-toggle aria-pressed="true">Timer: 6s</button>
        <button type="button" class="quiet-btn" data-speed-restart>Restart</button>
      </div>
    </div>
    <div class="speed-progress" aria-hidden="true">
      <div class="speed-progress-fill" data-speed-progress-fill></div>
    </div>
    <div class="speed-timer-bar" data-speed-timer-bar aria-hidden="true">
      <div class="speed-timer-fill" data-speed-timer-fill></div>
    </div>

    <div data-speed-play>
      <div class="question-wrap">
        <p class="question-text" data-speed-question>7 × 8</p>
      </div>
      <form class="speed-form" data-speed-form>
        <label class="skip" for="speed-answer-input">Type your answer</label>
        <input id="speed-answer-input" class="type-input" data-speed-input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Type your answer">
      </form>
      <div class="feedback-row">
        <div class="feedback-msg" data-speed-feedback aria-live="polite"></div>
      </div>
      <div class="keypad" data-speed-keypad aria-label="Number pad">
        <button type="button" data-key="1">1</button>
        <button type="button" data-key="2">2</button>
        <button type="button" data-key="3">3</button>
        <button type="button" data-key="4">4</button>
        <button type="button" data-key="5">5</button>
        <button type="button" data-key="6">6</button>
        <button type="button" data-key="7">7</button>
        <button type="button" data-key="8">8</button>
        <button type="button" data-key="9">9</button>
        <button type="button" data-key="back" aria-label="Backspace">&larr;</button>
        <button type="button" data-key="0">0</button>
        <button type="button" data-key="go" class="key-submit">Enter</button>
      </div>
    </div>

    <div data-speed-recap hidden></div>
  </section>

  <aside class="card side-card" aria-label="About the 25-question speed check">
    <h2>MTC-style format</h2>
    <p style="margin-top:0;color:var(--ink-2);font-size:15px;">25 mixed questions up to 12 &times; 12, weighted toward the trickier 6&times;, 7&times;, 8&times;, 9&times; and 12&times; facts — matching the Year 4 Multiplication Tables Check.</p>
    <p style="color:var(--ink-2);font-size:15px;">Starts with a 6-second timer per question (begins on your first digit). Tap <strong>Timer: 6s</strong> to turn it off.</p>
    <div class="tool-links">
      <a class="tool-link" href="/times-tables/">
        <div>
          <strong>Untimed table practice</strong>
          <span>Drill one table with visual &ldquo;Show me&rdquo; help.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
      <a class="tool-link" href="/times-tables/worksheets/">
        <div>
          <strong>Printable worksheets</strong>
          <span>Paper practice sheets with answer keys.</span>
        </div>
        <span class="tool-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </aside>
</div>

${ctaBandHTML()}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Times Tables Speed Check (25-Question MTC Practice)",
    url: `${SITE_URL}/times-tables/speed-test/`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    description: "Free 25-question times tables speed test matching the Year 4 Multiplication Tables Check (6-second optional timer) with a tricky-facts recap."
  };

  writeOut(
    "times-tables/speed-test/index.html",
    pageShell({
      title: "Multiplication Speed Test – 25 Free Times Tables Questions",
      description: "Test your times tables up to 12 × 12. Try 25 questions with or without a 6-second timer, then practise the facts you missed. Free Year 4 MTC practice.",
      canonical: `${SITE_URL}/times-tables/speed-test/`,
      activeNav: "speed",
      jsonLd,
      body
    })
  );
}

const GUIDES = [
  {
    slug: "best-order-to-learn-times-tables",
    title: "Best Order to Learn Times Tables (And Why Not 2 to 12)",
    meta: "Learn the best order to teach times tables to ages 6–10: start with 2×, 5× and 10×, build 4× and 8× by doubling, and leave 7× and 12× until only a few facts remain.",
    h1: "Best order to learn times tables",
    cardTitle: "Best order to learn times tables",
    cardSummary: "Why going 2× to 12× in order makes multiplication harder than it needs to be, and the sequence that cuts new facts in half.",
    intro: "Teaching times tables in strict numerical order (2, 3, 4, 5, 6, 7…) puts the hardest prime tables right in the middle before children have anchor facts to build from. A pattern-based order cuts the workload dramatically.",
    tryLabel: "Ready to start with the easiest anchor tables?",
    tryHref: "/times-tables/worksheets/?table=2",
    tryButton: "Print starter worksheet",
    sectionsHTML: `
<h2>Stage 1: Anchor tables (2×, 5×, 10×)</h2>
<p>Start with the three tables children can verify immediately from everyday life: doubles (<a href="/times-tables/2-times-table/">2 times table</a>), clock minutes (<a href="/times-tables/5-times-table/">5 times table</a>) and place value (<a href="/times-tables/10-times-table/">10 times table</a>). These three become the stepping stones for every harder table later.</p>

<h2>Stage 2: Doubling tables (4× and 8×)</h2>
<p>Once 2× is automatic, the <a href="/times-tables/4-times-table/">4 times table</a> is just doubling twice, and the <a href="/times-tables/8-times-table/">8 times table</a> is doubling three times. Children do not need to start from scratch — they build directly on doubles they already trust.</p>

<h2>Stage 3: Pattern tables (3×, 6×, 9× and 11×)</h2>
<ul>
  <li><strong><a href="/times-tables/3-times-table/">3 times table</a>:</strong> double plus one more group (<span class="nowrap">3 &times; 7 = 14 + 7 = 21</span>).</li>
  <li><strong><a href="/times-tables/6-times-table/">6 times table</a>:</strong> multiply by 5 and add one more group, or double 3×.</li>
  <li><strong><a href="/times-tables/9-times-table/">9 times table</a>:</strong> multiply by 10 and subtract one group (<span class="nowrap">9 &times; 8 = 80 &minus; 8 = 72</span>).</li>
  <li><strong><a href="/times-tables/11-times-table/">11 times table</a>:</strong> twin digits up to <span class="nowrap">11 &times; 9 = 99</span>, then &times;10 plus one more group (<span class="nowrap">11 &times; 12 = 120 + 12 = 132</span>).</li>
</ul>

<h2>Stage 4: The final stretch (7× and 12×)</h2>
<p>Because Stage 2 already taught 8× (so <span class="nowrap">7 &times; 8 = 8 &times; 7 = 56</span> is already known), reaching the <a href="/times-tables/7-times-table/">7 times table</a> last leaves only <strong>two</strong> brand-new facts: <span class="nowrap">7 &times; 7 = 49</span> and <span class="nowrap">7 &times; 12 = 84</span>. Finish with the <a href="/times-tables/12-times-table/">12 times table</a> by splitting 12 into <span class="nowrap">10 + 2</span>.</p>

<table class="guide-table">
  <thead><tr><th>Stage</th><th>Tables</th><th>Core strategy</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>2×, 5×, 10×</td><td>Doubles, clock fives, place value</td></tr>
    <tr><td>2</td><td>4×, 8×</td><td>Double twice (4×), double three times (8×)</td></tr>
    <tr><td>3</td><td>3×, 6×, 9×, 11×</td><td>Adjust from ×2, ×5 and ×10 anchors</td></tr>
    <tr><td>4</td><td>7×, 12×</td><td>Split 7 into 5+2; split 12 into 10+2</td></tr>
  </tbody>
</table>`,
    faqs: [
      { q: "Should children learn 12× or stop at 10×?", a: "The Australian Curriculum v9 expects fluency to 10 × 10 in Year 4 and extends mental strategies to larger numbers, while England's Year 4 Multiplication Tables Check assesses up to 12 × 12. Once 10× and 2× are solid, 12× only takes a few days." },
      { q: "How long should we stay on one table before moving on?", a: "Move on once your child answers that table accurately without finger-counting, even if they still pause for 3–4 seconds. Mixed daily review builds speed over time." }
    ]
  },
  {
    slug: "year-4-multiplication-tables-check-guide",
    title: "Year 4 Multiplication Tables Check (MTC): Parent Guide & Free Practice",
    meta: "Understand the Year 4 Multiplication Tables Check (25 questions, 6 seconds each, weighted to 6×–12×) and help your child prepare calmly with free online practice.",
    h1: "Year 4 Multiplication Tables Check (MTC) guide",
    cardTitle: "Year 4 MTC parent guide",
    cardSummary: "What the 25-question, 6-second Multiplication Tables Check actually tests, and how to prepare calmly without timer stress.",
    intro: "England's statutory Year 4 Multiplication Tables Check tests whether 8- and 9-year-olds can recall times tables up to 12 × 12 fluently (and it is also a useful fluency benchmark for Australian and US primary students). Knowing how the check works makes home practice far calmer.",
    tryLabel: "Try a calm 25-question check (with optional 6-second timer):",
    tryHref: "/times-tables/speed-test/",
    tryButton: "Open Speed Check",
    sectionsHTML: `
<h2>How the check is structured</h2>
<ul>
  <li><strong>25 questions total</strong> covering <span class="nowrap">2 &times; 2</span> through <span class="nowrap">12 &times; 12</span> (no 1× facts).</li>
  <li><strong>6 seconds per question</strong> with a short pause between items — about 5 minutes from start to finish.</li>
  <li><strong>Weighted toward harder tables:</strong> the <a href="/times-tables/6-times-table/">6×</a>, <a href="/times-tables/7-times-table/">7×</a>, <a href="/times-tables/8-times-table/">8×</a>, <a href="/times-tables/9-times-table/">9×</a> and <a href="/times-tables/12-times-table/">12×</a> tables appear more frequently than 2×, 5× or 10×.</li>
  <li><strong>Typed on a number pad:</strong> children enter digits with a keyboard or on-screen keypad rather than multiple choice.</li>
</ul>

<h2>How to prepare without creating timer anxiety</h2>
<ol>
  <li><strong>Build accuracy untimed first:</strong> use our <a href="/times-tables/">untimed practice</a> with the visual &ldquo;Show me&rdquo; dot breakdown until your child understands missed facts.</li>
  <li><strong>Switch to keypad input early:</strong> use &ldquo;Type it&rdquo; mode so typing two-digit answers feels natural before adding a clock.</li>
  <li><strong>Introduce the 6-second timer gently:</strong> run one 25-question <a href="/times-tables/speed-test/">Speed Check</a> a few times a week, then practise only the 2 or 3 tricky facts listed in the end-of-round recap.</li>
</ol>

<h2>What score matters?</h2>
<p>There is no pass or fail grade on the check — schools use the score to spot which facts need extra support before Year 5 fractions and long division. Steady recall under 6 seconds on the tricky facts is the real goal.</p>`,
    faqs: [
      { q: "Does the timer start before my child is ready in your Speed Check?", a: "No. On Question 1, the 6-second timer waits until your child types or taps their first digit, and you can toggle Timer: Off any time." },
      { q: "Which tables appear most often in the Year 4 check?", a: "6×, 7×, 8×, 9× and 12× carry the highest weight, because those facts are used most in upper-primary fractions and division." }
    ]
  },
  {
    slug: "how-to-teach-7-times-table",
    title: "How to Teach the 7 Times Table (Without Endless Drilling)",
    meta: "Make the hardest times table simple: use the 5 + 2 dot-array split, focus on the 3 genuinely new facts (7×7, 7×8, 7×12), and follow a calm 5-day home plan.",
    h1: "How to teach the 7 times table",
    cardTitle: "How to teach the 7 times table",
    cardSummary: "Why 7× feels so hard, how the 5 + 2 split unlocks every fact, and a simple 5-day plan for home.",
    intro: "Almost every child hits a wall on the 7 times table. Unlike 2×, 5× or 10×, 7 has no easy ending-digit shortcut — which is why breaking it into familiar pieces works far better than chanting.",
    tryLabel: "Practise the 7 times table with visual 5 + 2 dot arrays:",
    tryHref: "/times-tables/7-times-table/",
    tryButton: "Practise 7× now",
    sectionsHTML: `
<h2>Start by showing how little is actually new</h2>
<p>Write out <span class="nowrap">7 &times; 1</span> to <span class="nowrap">7 &times; 12</span> and cross off every fact your child already knows in reverse from <span class="nowrap">2&times;&ndash;6&times;</span> and <span class="nowrap">9&times;&ndash;11&times;</span>. Only <strong>three</strong> facts are left:</p>
<ul>
  <li><span class="nowrap"><strong>7 &times; 7 = 49</strong></span> (the square fact)</li>
  <li><span class="nowrap"><strong>7 &times; 8 = 56</strong></span> (5, 6, 7, 8 in order: <span class="nowrap">56 = 7 &times; 8</span>)</li>
  <li><span class="nowrap"><strong>7 &times; 12 = 84</strong></span> (<span class="nowrap">70 + 14 = 84</span>)</li>
</ul>

<h2>Teach the 5 + 2 split</h2>
<p>Whenever a child freezes on a 7× fact, split 7 rows into 5 rows plus 2 rows. For <span class="nowrap">7 &times; 8</span>: five 8s is 40, two 8s is 16, and <span class="nowrap">40 + 16 = 56</span>. Seeing those two groups as dots turns memorisation into understanding.</p>

<h2>A calm 5-day plan (5 minutes a day)</h2>
<ol>
  <li><strong>Day 1:</strong> Print a <a href="/times-tables/worksheets/?table=7">7× worksheet</a>, circle the facts they already know in reverse, and build the rest with the 5 + 2 split.</li>
  <li><strong>Day 2:</strong> Drill just <span class="nowrap">7 &times; 7 = 49</span>, <span class="nowrap">7 &times; 8 = 56</span> and <span class="nowrap">7 &times; 12 = 84</span> on the <a href="/times-tables/7-times-table/">7 times table page</a>.</li>
  <li><strong>Day 3:</strong> Switch to &ldquo;Type it&rdquo; mode so answers come from memory instead of recognising a tile.</li>
  <li><strong>Day 4:</strong> Mix 7× with 6× and 8× on a 20-question <a href="/times-tables/worksheets/">printable sheet</a>.</li>
  <li><strong>Day 5:</strong> Finish with one untimed <a href="/times-tables/speed-test/">Speed Check</a> and celebrate accuracy first.</li>
</ol>`,
    faqs: [
      { q: "Why does 7 × 8 = 56 trip up so many children?", a: "Neither 7 nor 8 has a simple skip-counting rhythm, and 54 (6×9) and 56 sit right next to each other. The sequence 5-6-7-8 (56 = 7 × 8) separates them permanently." },
      { q: "Should my child use a 7× chart while practising?", a: "Yes on Day 1 to build confidence, then hide the chart and rely on the 5 + 2 split when stuck." }
    ]
  },
  {
    slug: "hardest-times-tables-facts",
    title: "The 10 Hardest Times Tables Facts (And How to Make Them Stick)",
    meta: "Focus practice where it counts: the 10 most commonly missed multiplication facts (7×8, 6×8, 6×7, 7×7, 8×9, 7×9, 7×12, 8×12, 9×12, 12×12) with a reliable trick for each.",
    h1: "The 10 hardest times tables facts",
    cardTitle: "The 10 hardest facts",
    cardSummary: "A focused cheat-sheet for the ten facts children miss most (7×8, 6×7, 8×12, 12×12…) with one concrete hook for each.",
    intro: "Children rarely miss 2 × 4 or 10 × 6. Almost all mistakes cluster around ten stubborn facts in the upper corner of the multiplication grid. Targeting these ten directly saves hours of repetitive drilling.",
    tryLabel: "Print a worksheet targeting only the tricky tables (7×, 8×, 9×, 12×):",
    tryHref: "/times-tables/worksheets/",
    tryButton: "Build tricky-facts sheet",
    sectionsHTML: `
<h2>The 10 facts worth mastering first</h2>
<table class="guide-table">
  <thead><tr><th>Fact</th><th>Reliable mental hook</th><th>Practise table</th></tr></thead>
  <tbody>
    <tr><td><strong class="nowrap">7 &times; 8 = 56</strong></td><td>5, 6, 7, 8 in order (<span class="nowrap">56 = 7 &times; 8</span>), or <span class="nowrap">40 + 16</span></td><td><a href="/times-tables/7-times-table/">7×</a></td></tr>
    <tr><td><strong class="nowrap">6 &times; 8 = 48</strong></td><td>Even-number match (ends in 8, tens is half: 4)</td><td><a href="/times-tables/6-times-table/">6×</a></td></tr>
    <tr><td><strong class="nowrap">6 &times; 7 = 42</strong></td><td>Start from <span class="nowrap">5 &times; 7 = 35</span>, add one more 7 = 42</td><td><a href="/times-tables/6-times-table/">6×</a></td></tr>
    <tr><td><strong class="nowrap">7 &times; 7 = 49</strong></td><td>One less than 50 (<span class="nowrap">5 &times; 7 + 2 &times; 7 = 35 + 14</span>)</td><td><a href="/times-tables/7-times-table/">7×</a></td></tr>
    <tr><td><strong class="nowrap">8 &times; 9 = 72</strong></td><td><span class="nowrap">80 &minus; 8 = 72</span> (and digits <span class="nowrap">7 + 2 = 9</span>)</td><td><a href="/times-tables/9-times-table/">9×</a></td></tr>
    <tr><td><strong class="nowrap">7 &times; 9 = 63</strong></td><td><span class="nowrap">70 &minus; 7 = 63</span> (mirror of <span class="nowrap">4 &times; 9 = 36</span>)</td><td><a href="/times-tables/9-times-table/">9×</a></td></tr>
    <tr><td><strong class="nowrap">7 &times; 12 = 84</strong></td><td>Split 12 into 10 + 2: <span class="nowrap">70 + 14 = 84</span></td><td><a href="/times-tables/12-times-table/">12×</a></td></tr>
    <tr><td><strong class="nowrap">8 &times; 12 = 96</strong></td><td>Split 12 into 10 + 2: <span class="nowrap">80 + 16 = 96</span></td><td><a href="/times-tables/12-times-table/">12×</a></td></tr>
    <tr><td><strong class="nowrap">9 &times; 12 = 108</strong></td><td><span class="nowrap">120 &minus; 12 = 108</span> (digits <span class="nowrap">1 + 0 + 8 = 9</span>)</td><td><a href="/times-tables/12-times-table/">12×</a></td></tr>
    <tr><td><strong class="nowrap">12 &times; 12 = 144</strong></td><td><span class="nowrap">120 + 24 = 144</span> (one gross, 12 dozen)</td><td><a href="/times-tables/12-times-table/">12×</a></td></tr>
  </tbody>
</table>

<h2>Why drilling only missed facts works</h2>
<p>Mixing easy facts like <span class="nowrap">2 &times; 5</span> with one or two tricky facts keeps confidence high while still giving the brain spaced retrieval on the facts that actually need work. Our <a href="/times-tables/">online practice</a> automatically brings back any missed question a few turns later.</p>`,
    faqs: [
      { q: "Why do children confuse 6 × 9 = 54 and 7 × 8 = 56?", a: "Both answers sit in the fifties and sound similar when spoken quickly. Anchoring 54 on the 9× digit-sum rule (5 + 4 = 9) and 56 on 5-6-7-8 eliminates the mix-up." },
      { q: "How many tricky facts should we practise at once?", a: "Pick just two or three for a week. Trying to cram all ten in one sitting makes answers blur together." }
    ]
  },
  {
    slug: "times-tables-by-age-and-year",
    title: "Which Times Tables Should My Child Know? (Ages 6 to 10 Guide)",
    meta: "See which times tables children typically learn by age and school year across Australia (Curriculum v9), England (Year 4 MTC) and the US — plus free practice links.",
    h1: "Which times tables by age & school year",
    cardTitle: "Times tables by age (6–10)",
    cardSummary: "A clear year-by-year guide for Australia, England and the US so you know what to practise next without guessing.",
    intro: "Curricula set slightly different ceilings — the Australian Curriculum v9 expects fluency up to 10 × 10 by Year 4, while England's Year 4 Multiplication Tables Check tests up to 12 × 12. Here is how they line up from ages 6 to 10.",
    tryLabel: "Jump straight into practice for your child's current stage:",
    tryHref: "/times-tables/",
    tryButton: "Start mixed practice",
    sectionsHTML: `
<h2>Typical progression by age and year</h2>
<table class="guide-table">
  <thead><tr><th>Age</th><th>School year</th><th>Expected tables</th><th>Next step</th></tr></thead>
  <tbody>
    <tr><td>6–7</td><td>Year 2 / Grade 2</td><td>Skip-counting and early <a href="/times-tables/2-times-table/">2×</a>, <a href="/times-tables/5-times-table/">5×</a>, <a href="/times-tables/10-times-table/">10×</a></td><td>Practise doubles and equal groups</td></tr>
    <tr><td>7–8</td><td>Year 3 / Grade 3</td><td>Fluent on 2×, 5×, 10×; add <a href="/times-tables/3-times-table/">3×</a>, <a href="/times-tables/4-times-table/">4×</a> and <a href="/times-tables/8-times-table/">8×</a> (US Grade 3 extends to <span class="nowrap">10 &times; 10</span>)</td><td>Use doubling (2× → 4× → 8×)</td></tr>
    <tr><td>8–9</td><td>Year 4 / Grade 4</td><td><strong>Australia (v9):</strong> fluent to <span class="nowrap">10 &times; 10</span> + mental strategies for larger numbers. <strong>England (MTC):</strong> fluent to <span class="nowrap">12 &times; 12</span> (<a href="/times-tables/6-times-table/">6×</a>, <a href="/times-tables/7-times-table/">7×</a>, <a href="/times-tables/9-times-table/">9×</a>, <a href="/times-tables/11-times-table/">11×</a>, <a href="/times-tables/12-times-table/">12×</a>)</td><td>Build steady recall with <a href="/times-tables/speed-test/">Speed Check</a></td></tr>
    <tr><td>9–10</td><td>Year 5 / Grade 5</td><td>Automatic recall for fractions, area and long division</td><td>5-minute weekly refresh on tricky facts</td></tr>
  </tbody>
</table>

<h2>If your child feels behind</h2>
<p>Fluency can be rebuilt surprisingly quickly once you stop practising all 11 tables at once. Pick one anchor table your child almost knows, spend five calm minutes a day on it with <a href="/times-tables/worksheets/">short 20-question sheets</a>, and only add the next table when that one feels easy.</p>`,
    faqs: [
      { q: "Is it normal for an 8-year-old to still count on their fingers?", a: "Yes, especially on 6×, 7× and 8×. Visual grouping (splitting 7 × 8 into 5 × 8 and 2 × 8) helps bridge the gap from counting to instant recall." },
      { q: "Should we practise division alongside multiplication?", a: "Once a multiplication table feels steady, asking 'what times 7 makes 56?' reinforces both facts together." }
    ]
  },
  {
    slug: "daily-5-minute-times-tables-routine",
    title: "A Calm 5-Minute Daily Times Tables Routine for Home",
    meta: "Short, calm 5-minute sessions beat 30-minute cramming. Follow this simple home routine combining visual practice, printable worksheets and zero timer panic.",
    h1: "A calm 5-minute daily times tables routine",
    cardTitle: "5-minute daily home routine",
    cardSummary: "Why five calm minutes after breakfast or before dinner beats weekend cramming — and exactly how to structure those five minutes.",
    intro: "Thirty-minute Sunday math sessions usually end in tears and almost no memory gain. Memory researchers consistently find that five calm minutes most days beats long, infrequent drills.",
    tryLabel: "Run today's 5-minute session right in the browser:",
    tryHref: "/times-tables/",
    tryButton: "Start 5-minute practice",
    sectionsHTML: `
<h2>The 5-minute structure</h2>
<ol>
  <li><strong>Minute 1 — Warm up on an easy table:</strong> start with 5 quick questions from <a href="/times-tables/2-times-table/">2×</a>, <a href="/times-tables/5-times-table/">5×</a> or <a href="/times-tables/10-times-table/">10×</a> so the session begins with success.</li>
  <li><strong>Minutes 2–4 — Focus on one target table:</strong> do 10–15 questions on one table (for example the <a href="/times-tables/7-times-table/">7 times table</a>). Whenever a question is missed, pause and look at the &ldquo;Show me&rdquo; dot array together rather than rushing on.</li>
  <li><strong>Minute 5 — End on a win:</strong> revisit one fact they missed two minutes earlier so their brain finishes with the right answer fresh.</li>
</ol>

<h2>Three small habits that make a big difference</h2>
<ul>
  <li><strong>Stop while it still feels easy:</strong> ending on minute 5 keeps tomorrow's session battle-free.</li>
  <li><strong>Mix screen and paper:</strong> once or twice a week, print a fresh <a href="/times-tables/worksheets/">20-question worksheet</a> — writing answers by hand builds recall differently from tapping multiple choice.</li>
  <li><strong>Keep timers optional until accuracy is solid:</strong> speed follows accuracy. Turn on the 6-second clock in <a href="/times-tables/speed-test/">Speed Check</a> only after your child knows the facts untimed.</li>
</ul>`,
    faqs: [
      { q: "What time of day works best for times tables practice?", a: "Before school or right after an afternoon snack works much better than right before bed when children are tired." },
      { q: "How can my child practise handwriting answers without printing every day?", a: "In Math Practice, try writing answers with a finger or Apple Pencil in three free Daily Ten games. The one-time Family pack unlocks unlimited handwriting in supported games." }
    ]
  }
];

function buildGuides() {
  // Index page: /times-tables/guides/
  const indexBody = `<div class="page-top">
  <h1>Times tables guides for parents &amp; teachers</h1>
</div>
<p class="guide-intro">Practical, no-fluff guides on teaching times tables calmly to ages 6 to 10 — paired directly with our free online practice, speed check and printable worksheets.</p>

<div class="guides-grid">
  ${GUIDES.map((g) => `<a class="guide-card" href="/times-tables/guides/${g.slug}/">
    <div>
      <h2>${g.cardTitle}</h2>
      <p>${g.cardSummary}</p>
    </div>
    <span class="guide-card-link">Read guide &rarr;</span>
  </a>`).join("")}
</div>

${ctaBandHTML()}`;

  writeOut(
    "times-tables/guides/index.html",
    pageShell({
      title: "Times Tables Guides for Parents & Teachers (Ages 6–10)",
      description: "Practical parent and teacher guides for teaching times tables: best order to learn, Year 4 MTC check prep, hardest facts, age milestones and 5-minute routines.",
      canonical: `${SITE_URL}/times-tables/guides/`,
      activeNav: "guides",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Times Tables Guides for Parents & Teachers",
        url: `${SITE_URL}/times-tables/guides/`,
        description: "Guides for teaching times tables to ages 6–10."
      },
      body: indexBody
    })
  );

  // Individual guide pages
  for (const g of GUIDES) {
    const others = GUIDES.filter((o) => o.slug !== g.slug);
    const body = `<div class="guide-shell">
  <div class="page-top">
    <p class="guide-breadcrumb"><a href="/times-tables/">Times Tables</a> &rsaquo; <a href="/times-tables/guides/">Guides</a></p>
    <h1>${g.h1}</h1>
  </div>
  <p class="guide-intro">${g.intro}</p>

  <article class="guide-article">
    ${g.sectionsHTML}
    <div class="guide-try-box">
      <p><strong>${g.tryLabel}</strong></p>
      <a class="btn-primary" href="${g.tryHref}">${g.tryButton}</a>
    </div>
  </article>
</div>

${ctaBandHTML()}

<section class="content-section" aria-label="Common questions">
  <h2>Common questions</h2>
  <div class="faq-list">
    ${g.faqs.map((f) => `<div class="faq-item">
      <h3>${f.q}</h3>
      <p>${f.a}</p>
    </div>`).join("")}
  </div>
</section>

<section class="content-section" aria-label="More guides">
  <h2>More times tables guides</h2>
  <div class="guides-grid">
    ${others.slice(0, 4).map((o) => `<a class="guide-card" href="/times-tables/guides/${o.slug}/">
      <div>
        <h3>${o.cardTitle}</h3>
        <p>${o.cardSummary}</p>
      </div>
      <span class="guide-card-link">Read guide &rarr;</span>
    </a>`).join("")}
  </div>
</section>`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.title,
        description: g.meta,
        url: `${SITE_URL}/times-tables/guides/${g.slug}/`,
        datePublished: "2026-12-28",
        dateModified: MODIFIED,
        author: { "@type": "Person", name: "Priyans Brahmbhatt", url: SITE_URL }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: g.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      }
    ];

    writeOut(
      `times-tables/guides/${g.slug}/index.html`,
      pageShell({
        title: g.title,
        description: g.meta,
        canonical: `${SITE_URL}/times-tables/guides/${g.slug}/`,
        activeNav: "guides",
        wrapClass: "guide-wrap",
        jsonLd,
        body
      })
    );
  }
}

// 4b. Printable 12x12 Times Tables Chart: /times-tables/chart/
function buildChartPage() {
  const body = `<div class="page-top">
  <h1>Printable times tables chart <span class="nowrap">(1 to 12)</span></h1>
</div>

<section data-chart-root>
  <div class="chart-toolbar">
    <p class="chart-readout" data-chart-readout aria-live="polite">Tap any square</p>
    <button type="button" class="btn-primary" data-chart-print>Print / Save PDF poster</button>
  </div>
  <p class="post-print-tip" data-post-print-tip hidden>For offline times tables practice on iPhone or iPad, try <a href="${APP_STORE_URL}" rel="noopener">Math Practice</a>.</p>

  <div class="chart-card">
    <h2 class="chart-print-header">Times Tables Chart (1 to 12)</h2>
    <div class="mult-grid" data-chart-grid role="grid" aria-label="1 to 12 multiplication chart"></div>
    <p class="chart-print-footer">priyans.com/times-tables</p>
  </div>
</section>

${ctaBandHTML()}

<section class="content-section" aria-label="How to use the multiplication chart">
  <h2>Using the 12 &times; 12 chart</h2>
  <div class="faq-list">
    <div class="faq-item">
      <h3>Why are the diagonal squares outlined?</h3>
      <p>The diagonal marks square numbers (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144). Everything above the diagonal mirrors everything below it, cutting the facts to memorise nearly in half.</p>
    </div>
    <div class="faq-item">
      <h3>How does the printout fit on one page?</h3>
      <p>Click <strong>Print / Save PDF poster</strong>. All site menus hide automatically and the 12 &times; 12 grid prints cleanly in black on white for both A4 and US Letter paper.</p>
    </div>
  </div>
</section>`;

  writeOut(
    "times-tables/chart/index.html",
    pageShell({
      title: "Printable Times Tables Chart 1 to 12 (Interactive Grid & PDF)",
      description: "Interactive 1 to 12 times tables chart with row/column highlight and one-click printable A4/Letter wall poster PDF. Free, zero ads or sign-in.",
      canonical: `${SITE_URL}/times-tables/chart/`,
      activeNav: "hub",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Printable Times Tables Chart (1 to 12)",
        url: `${SITE_URL}/times-tables/chart/`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description: "Interactive 1–12 multiplication chart and printable single-page PDF wall poster."
      },
      body
    })
  );
}

// 4c. Online Flashcards: /times-tables/flashcards/
function buildFlashcardsPage() {
  const chipsHTML = [
    `<button type="button" class="chip" data-fc-table="mixed" aria-pressed="true">Mixed</button>`,
    `<button type="button" class="chip" data-fc-table="tricky" aria-pressed="false">Tricky 10</button>`,
    ...TABLES.map((t) => `<button type="button" class="chip" data-fc-table="${t.n}" aria-pressed="false">${t.n}&times;</button>`)
  ].join("");

  const body = `<div class="page-top">
  <h1>Times tables flashcards</h1>
</div>

<section data-flashcards-root>
  <div class="chips" role="group" aria-label="Choose flashcard set">${chipsHTML}</div>

  <div class="flash-shell">
    <div class="flash-meta-row">
      <span>Flip to check</span>
      <span data-fc-progress>1 of 12</span>
    </div>
    <button type="button" class="flash-card" data-fc-card aria-live="polite">
      <div class="flash-face" data-fc-face>
        <p class="flash-q">7 &times; 8</p>
        <p class="flash-hint">Tap card or press Space to flip</p>
      </div>
    </button>
    <div class="flash-actions" data-fc-actions hidden>
      <button type="button" class="btn-secondary" data-fc-again>Practise again</button>
      <button type="button" class="btn-primary" data-fc-got>Got it</button>
    </div>
  </div>
</section>

${ctaBandHTML()}

<section class="content-section" aria-label="About flashcards">
  <h2>Calm flashcard review</h2>
  <div class="faq-list">
    <div class="faq-item">
      <h3>What does &ldquo;Practise again&rdquo; do?</h3>
      <p>It slips the card back into the deck three cards later so your child recalls the answer while the visual dot array is still fresh.</p>
    </div>
    <div class="faq-item">
      <h3>What is in the Tricky 10 set?</h3>
      <p>The ten multiplication facts children miss most often: 7&times;8, 6&times;8, 6&times;7, 7&times;7, 8&times;9, 7&times;9, 7&times;12, 8&times;12, 9&times;12 and 12&times;12.</p>
    </div>
  </div>
</section>`;

  writeOut(
    "times-tables/flashcards/index.html",
    pageShell({
      title: "Free Online Times Tables Flashcards (2× to 12× & Tricky 10)",
      description: "Practise multiplication flashcards free online. Tap or press Space to flip and see a visual dot explanation on the back. No ads, timers or sign-in.",
      canonical: `${SITE_URL}/times-tables/flashcards/`,
      activeNav: "hub",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Free Online Times Tables Flashcards",
        url: `${SITE_URL}/times-tables/flashcards/`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description: "Interactive times tables flashcards for 2×–12× and Tricky 10 with visual dot arrays on the back."
      },
      body
    })
  );
}

// 4d. Year 2, Year 3, Year 4 Worksheet pages
const YEAR_PAGES = [
  {
    slug: "year-2-worksheets",
    year: "Year 2",
    title: "Year 2 Times Tables Worksheets PDF (2×, 5× & 10× — Free Printable)",
    meta: "Free printable Year 2 times tables worksheets (24 questions + answer key). Switch between England (2, 5, 10), Australia v9 (equal groups & 2s) and US Grade 2.",
    h1: "Year 2 times tables worksheets",
    rows: [
      { label: "Australia v9", text: "AC9M2N04: equal groups, arrays, skip-counting and early 2s." },
      { label: "England", text: "Multiplication and division facts for the 2, 5 and 10 tables (this sheet covers multiplication)." },
      { label: "US (Grade 2)", text: "Equal groups and rectangular arrays up to 5 × 5." }
    ],
    config: {
      uk: { title: "Year 2 Times Tables Worksheet (2×, 5×, 10×)", tables: [2, 5, 10], maxMultiplier: 12 },
      au: { title: "Year 2 Multiplication Worksheet — Australia (2×, 5×, 10× starter)", tables: [2, 5, 10], maxMultiplier: 10 },
      us: { title: "Grade 2 Multiplication Worksheet (2× to 5× arrays)", tables: [2, 3, 4, 5], maxMultiplier: 5 }
    }
  },
  {
    slug: "year-3-worksheets",
    year: "Year 3",
    title: "Year 3 Times Tables Worksheets PDF (Free Printable — AU, UK & US)",
    meta: "Free printable Year 3 times tables worksheets (24 questions + answer key). Switch between England (3, 4, 8), Australia v9 (3, 4, 5, 10) and US Grade 3.",
    h1: "Year 3 times tables worksheets",
    rows: [
      { label: "Australia v9", text: "AC9M3A03: recall and proficiency with 3, 4, 5 and 10 times tables." },
      { label: "England", text: "Multiplication and division facts for the 3, 4 and 8 tables (this sheet covers multiplication)." },
      { label: "US (Grade 3)", text: "Know from memory all products of two one-digit numbers (up to 9 × 9)." }
    ],
    config: {
      uk: { title: "Year 3 Times Tables Worksheet — England (3×, 4×, 8×)", tables: [3, 4, 8], maxMultiplier: 12 },
      au: { title: "Year 3 Times Tables Worksheet — Australia v9 (3×, 4×, 5×, 10×)", tables: [3, 4, 5, 10], maxMultiplier: 10 },
      us: { title: "Grade 3 Multiplication Worksheet — US (2× to 9×)", tables: [2, 3, 4, 5, 6, 7, 8, 9], maxMultiplier: 9 }
    }
  },
  {
    slug: "year-4-worksheets",
    year: "Year 4",
    title: "Year 4 Times Tables Worksheets PDF (MTC & Australia v9 — Free)",
    meta: "Free printable Year 4 times tables worksheets (24 questions + answer key). Switch between England MTC (to 12×12), Australia v9 (to 10×10) and US Grade 4.",
    h1: "Year 4 times tables worksheets",
    rows: [
      { label: "Australia v9", text: "AC9M4A02: recall all multiplication facts up to 10 × 10 and extend mentally." },
      { label: "England", text: "Multiplication and division facts up to 12 × 12 for the MTC (this sheet covers multiplication)." },
      { label: "US (Grade 4)", text: "Review all facts to 12 × 12 to support multi-digit multiplication." }
    ],
    config: {
      uk: { title: "Year 4 Times Tables Worksheet — England MTC (2× to 12×)", tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], maxMultiplier: 12 },
      au: { title: "Year 4 Times Tables Worksheet — Australia v9 (2× to 10×)", tables: [2, 3, 4, 5, 6, 7, 8, 9, 10], maxMultiplier: 10 },
      us: { title: "Grade 4 Multiplication Review Worksheet — US (2× to 12×)", tables: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], maxMultiplier: 12 }
    }
  }
];

function buildYearWorksheetPages() {
  for (const y of YEAR_PAGES) {
    const configAttr = JSON.stringify(y.config).replace(/"/g, "&quot;");
    const body = `<div class="page-top">
  <h1>${y.h1}</h1>
</div>

<ul class="curriculum-rows" aria-label="${y.year} curriculum targets">
  ${y.rows.map((r) => `<li><strong>${r.label}</strong><span>${r.text}</span></li>`).join("")}
</ul>

<section data-year-ws-root data-year-config="${configAttr}">
  <div class="card ws-controls-card">
    <div class="year-bar">
      <div>
        <span class="control-group-label">Curriculum set</span>
        <div class="segmented" role="group" aria-label="Choose curriculum">
          <button type="button" data-year-country="uk" aria-pressed="true">England</button>
          <button type="button" data-year-country="au" aria-pressed="false">Australia v9</button>
          <button type="button" data-year-country="us" aria-pressed="false">US</button>
        </div>
      </div>
      <label class="check-toggle">
        <input type="checkbox" data-year-key checked>
        <span>Answer key (page 2)</span>
      </label>
      <div class="ws-actions" style="margin-top:0;">
        <button type="button" class="btn-primary" data-year-print>Print / Save PDF</button>
        <button type="button" class="btn-secondary" data-year-shuffle>New questions</button>
      </div>
    </div>
    <p class="post-print-tip" data-post-print-tip hidden>For offline times tables practice on iPhone or iPad, try <a href="${APP_STORE_URL}" rel="noopener">Math Practice</a>.</p>
  </div>

  <div class="ws-preview-wrap" data-year-preview aria-live="polite"></div>
</section>

${ctaBandHTML()}

<section class="content-section" aria-label="More year worksheets">
  <h2>Other school years &amp; tools</h2>
  <div class="other-tables">
    ${YEAR_PAGES.filter((o) => o.slug !== y.slug).map((o) => `<a class="chip" href="/times-tables/${o.slug}/">${o.year} worksheets</a>`).join("")}
    <a class="chip" href="/times-tables/worksheets/">Custom worksheet builder</a>
    <a class="chip" href="/times-tables/chart/">Printable 12&times;12 chart</a>
    <a class="chip" href="/times-tables/speed-test/">25-question speed check</a>
  </div>
</section>`;

    writeOut(
      `times-tables/${y.slug}/index.html`,
      pageShell({
        title: y.title,
        description: y.meta,
        canonical: `${SITE_URL}/times-tables/${y.slug}/`,
        activeNav: "worksheets",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: y.h1,
          url: `${SITE_URL}/times-tables/${y.slug}/`,
          learningResourceType: "Worksheet",
          educationalLevel: y.year,
          isAccessibleForFree: true,
          description: y.meta
        },
        body
      })
    );
  }
}

// 5. sitemap.xml & robots.txt
function buildSeoFiles() {
  const urls = [
    { loc: `${SITE_URL}/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/`, priority: "1.0" },
    ...TABLES.map((t) => ({ loc: `${SITE_URL}/times-tables/${t.slug}/`, priority: "0.9" })),
    { loc: `${SITE_URL}/times-tables/chart/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/flashcards/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/worksheets/`, priority: "0.9" },
    ...YEAR_PAGES.map((y) => ({ loc: `${SITE_URL}/times-tables/${y.slug}/`, priority: "0.9" })),
    { loc: `${SITE_URL}/times-tables/speed-test/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/guides/`, priority: "0.8" },
    ...GUIDES.map((g) => ({ loc: `${SITE_URL}/times-tables/guides/${g.slug}/`, priority: "0.8" })),
    { loc: `${SITE_URL}/math-practice/`, priority: "0.7" },
    { loc: `${SITE_URL}/math-practice/privacy.html`, priority: "0.3" },
    { loc: `${SITE_URL}/shlokdeep/`, priority: "0.7" },
    { loc: `${SITE_URL}/record-me/`, priority: "0.7" }
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  writeOut("sitemap-times-tables.xml", sitemap);
  const indexEntries = [`  <sitemap><loc>${SITE_URL}/sitemap-times-tables.xml</loc><lastmod>${MODIFIED}</lastmod></sitemap>`];
  if (fs.existsSync(path.join(ROOT, "sitemap-gita.xml"))) {
    indexEntries.push(`  <sitemap><loc>${SITE_URL}/sitemap-gita.xml</loc><lastmod>${MODIFIED}</lastmod></sitemap>`);
  }
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexEntries.join("\n")}
</sitemapindex>
`;
  writeOut("sitemap.xml", indexXml);
  writeOut("robots.txt", robots);
}

buildHub();
TABLES.forEach(buildTablePage);
buildChartPage();
buildFlashcardsPage();
buildWorksheets();
buildYearWorksheetPages();
buildSpeedTest();
buildGuides();
buildSeoFiles();

console.log(`Built ${14 + 1 + GUIDES.length + 2 + YEAR_PAGES.length} times-tables pages + sitemap.xml + robots.txt`);
