import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_URL = "https://priyans.com";
const APP_ID = "1456677395";
const APP_STORE_URL = `https://apps.apple.com/app/id${APP_ID}`;
const TODAY = "2026-12-28";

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
        q: "Is the 12 times table included in the Year 4 Multiplication Tables Check?",
        a: "Yes. Both the UK Year 4 MTC and Australian primary curricula include tables up to 12 × 12, with extra weight on 6×, 7×, 8×, 9× and 12×."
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
    { href: "/math-practice/", label: "Support", id: "support" }
  ];
  return `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="/times-tables/">
      <img src="/assets/math-practice.png" alt="" width="24" height="24">
      <span>Math Practice</span>
    </a>
    <nav class="top-nav" aria-label="Times tables navigation">
      ${nav.map((item) => `<a href="${item.href}"${activeNav === item.id ? ' aria-current="page"' : ""}>${item.label}</a>`).join("")}
    </nav>
  </div>
</header>`;
}

function footerHTML() {
  return `<footer class="site-footer">
  <div class="wrap">
    <span>Math Practice · No ads, no accounts, no tracking.</span>
    <nav aria-label="Footer">
      <a href="/times-tables/">Practice</a>
      <a href="/times-tables/worksheets/">Worksheets</a>
      <a href="/times-tables/speed-test/">Speed Check</a>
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
    <p class="cta-lead">Practise offline, with handwriting. No ads, no accounts.</p>
    <div class="cta-actions">
      <a class="appstore-badge" href="${APP_STORE_URL}" rel="noopener">${appStoreBadgeSVG()}</a>
      <p class="cta-price">Free to play · One-time Family Pack US$3.99</p>
    </div>
  </div>
  <div class="cta-shot">
    <img src="/assets/math-practice-write.png" alt="Handwriting answer 48 for 6 times 8 in the Math Practice iOS app" width="443" height="960" loading="lazy">
  </div>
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
</section>`;
}

function pageShell({ title, description, canonical, activeNav, jsonLd, body }) {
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
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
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
</head>
<body>
<a class="skip" href="#main">Skip to practice</a>
${headerHTML(activeNav)}
<main id="main" class="wrap">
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
      </div>
    </div>
  </div>

  <div class="ws-preview-wrap" data-ws-preview aria-live="polite"></div>

  <p class="quiet-cta-line">For grown-ups: Generate worksheets and practise offline with handwriting in <a href="${APP_STORE_URL}" rel="noopener">Math Practice for iPhone and iPad</a> — no ads, no accounts, one-time Family Pack US$3.99.</p>
</section>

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
  <h1>Times tables speed check</h1>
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
      title: "Times Tables Speed Test — Free 25-Question MTC Check",
      description: "Practise the 25-question Multiplication Tables Check free online. Optional 6-second timer, on-screen keypad and instant recap of tricky facts. No ads.",
      canonical: `${SITE_URL}/times-tables/speed-test/`,
      activeNav: "speed",
      jsonLd,
      body
    })
  );
}

// 5. sitemap.xml & robots.txt
function buildSeoFiles() {
  const urls = [
    { loc: `${SITE_URL}/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/`, priority: "1.0" },
    ...TABLES.map((t) => ({ loc: `${SITE_URL}/times-tables/${t.slug}/`, priority: "0.9" })),
    { loc: `${SITE_URL}/times-tables/worksheets/`, priority: "0.9" },
    { loc: `${SITE_URL}/times-tables/speed-test/`, priority: "0.9" },
    { loc: `${SITE_URL}/math-practice/`, priority: "0.7" },
    { loc: `${SITE_URL}/math-practice/privacy.html`, priority: "0.3" },
    { loc: `${SITE_URL}/shlokdeep/`, priority: "0.7" },
    { loc: `${SITE_URL}/record-me/`, priority: "0.7" }
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  writeOut("sitemap.xml", sitemap);
  writeOut("robots.txt", robots);
}

buildHub();
TABLES.forEach(buildTablePage);
buildWorksheets();
buildSpeedTest();
buildSeoFiles();

console.log(`Built 14 times-tables pages + sitemap.xml + robots.txt`);
