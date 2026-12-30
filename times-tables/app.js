(function () {
  "use strict";

  var storeLink = document.querySelector(".header-cta").href;
  var ALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function makeChoices(a, b) {
    var answer = a * b;
    var candidates = [
      a * Math.max(1, b - 1),
      a * (b + 1),
      Math.max(1, a - 1) * b,
      (a + 1) * b,
      answer + 1,
      answer - 1,
      answer + 2,
      answer - 2,
      answer + 10,
      answer - 10,
      a * Math.max(1, b - 2),
      a * (b + 2)
    ];
    var seen = {};
    seen[answer] = true;
    var wrongs = [];
    var pool = shuffle(candidates);
    for (var i = 0; i < pool.length && wrongs.length < 3; i++) {
      var v = pool[i];
      if (v > 0 && !seen[v]) {
        seen[v] = true;
        wrongs.push(v);
      }
    }
    var offset = 3;
    while (wrongs.length < 3) {
      var fallback = answer + offset;
      if (!seen[fallback]) {
        seen[fallback] = true;
        wrongs.push(fallback);
      }
      offset++;
    }
    return wrongs.concat([answer]).sort(function (x, y) {
      return x - y;
    });
  }

  function buildShowMeHTML(a, b) {
    var rows = a;
    var cols = b;
    if (rows > 12) {
      var tmp = rows;
      rows = cols;
      cols = tmp;
    }
    var ans = rows * cols;
    var r = 6;
    var step = 18;
    var split = rows > 5;
    var gap = split ? 10 : 0;
    var pad = 8;
    var width = pad * 2 + (cols - 1) * step + r * 2;
    var height = pad * 2 + (rows - 1) * step + r * 2 + gap;
    var circles = [];

    for (var row = 0; row < rows; row++) {
      var cy = pad + r + row * step + (split && row >= 5 ? gap : 0);
      var isSecond = split && row >= 5;
      for (var col = 0; col < cols; col++) {
        var cx = pad + r + col * step;
        if (isSecond) {
          circles.push(
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 1) +
            '" fill="none" stroke="var(--accent)" stroke-width="2" />'
          );
        } else {
          circles.push(
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + r +
            '" fill="var(--accent)" />'
          );
        }
      }
    }

    var svg =
      '<svg class="show-me-svg" viewBox="0 0 ' + width + ' ' + height +
      '" width="' + Math.min(width, 250) + '" height="' + Math.round(height * Math.min(width, 250) / width) +
      '" role="img" aria-label="' + rows + ' rows of ' + cols + ' dots making ' + ans + '">' +
      circles.join("") + "</svg>";

    var stepsHTML = "";
    if (split) {
      var rest = rows - 5;
      var firstProd = 5 * cols;
      var restProd = rest * cols;
      stepsHTML =
        '<div class="show-me-steps">' +
        '<div class="show-me-step"><span class="dot-swatch is-solid" aria-hidden="true"></span><span>5 &times; ' + cols + " = " + firstProd + "</span></div>" +
        '<div class="show-me-step"><span class="dot-swatch is-outline" aria-hidden="true"></span><span>' + rest + " &times; " + cols + " = " + restProd + "</span></div>" +
        '<div class="show-me-sum">' + firstProd + " + " + restProd + " = " + ans + "</div>" +
        "</div>";
    } else {
      var skips = [];
      for (var k = 1; k <= rows; k++) {
        skips.push(k * cols);
      }
      stepsHTML =
        '<div class="show-me-steps">' +
        '<div class="show-me-step"><span class="dot-swatch is-solid" aria-hidden="true"></span><span>Count in ' + cols + "s: " + skips.join(", ") + "</span></div>" +
        '<div class="show-me-sum">' + rows + " &times; " + cols + " = " + ans + "</div>" +
        "</div>";
    }

    return (
      '<div class="show-me-head"><span class="show-me-title">Show me: ' + rows + " &times; " + cols + "</span></div>" +
      '<div class="show-me-layout">' + svg + stepsHTML + "</div>"
    );
  }

  function initQuiz() {
    var root = document.querySelector("[data-quiz-root]");
    if (!root) return;

    var initialTableAttr = root.getAttribute("data-table") || "mixed";
    var isHub = root.getAttribute("data-quiz-mode") === "hub";
    var activeTable = initialTableAttr === "mixed" ? "mixed" : parseInt(initialTableAttr, 10);
    var inputMode = "tap";
    var answered = 0;
    var correctCount = 0;
    var blockAnswered = 0;
    var blockCorrect = 0;
    var blockMissed = [];
    var inRecap = false;
    var locked = false;
    var advanceTimer = null;
    var retryQueue = [];
    var lastKey = "";
    var current = null;

    var metaEl = root.querySelector("[data-quiz-meta]");
    var quizControls = root.querySelector(".quiz-controls");
    var questionWrap = root.querySelector(".question-wrap");
    var questionEl = root.querySelector("[data-quiz-question]");
    var choicesEl = root.querySelector("[data-quiz-choices]");
    var typeForm = root.querySelector("[data-quiz-type-form]");
    var typeInput = root.querySelector("[data-quiz-type-input]");
    var modeBtn = root.querySelector("[data-quiz-mode-toggle]");
    var showMeBtn = root.querySelector("[data-quiz-showme-btn]");
    var feedbackRow = root.querySelector(".feedback-row");
    var feedbackEl = root.querySelector("[data-quiz-feedback]");
    var nextBtn = root.querySelector("[data-quiz-next]");
    var showMeBox = root.querySelector("[data-quiz-showme-box]");
    var recapBox = root.querySelector("[data-quiz-recap]");

    function pickQuestion() {
      if (retryQueue.length > 0 && answered > 0 && answered % 3 === 0) {
        var r = retryQueue.shift();
        if (r.a + "x" + r.b !== lastKey) return r;
      }
      var a, b, key;
      for (var tries = 0; tries < 12; tries++) {
        if (activeTable === "mixed") {
          a = ALL_TABLES[randInt(0, ALL_TABLES.length - 1)];
          b = randInt(2, 12);
        } else {
          a = activeTable;
          b = randInt(1, 12);
        }
        key = a + "x" + b;
        if (key !== lastKey) break;
      }
      lastKey = key;
      return { a: a, b: b, answer: a * b, choices: makeChoices(a, b) };
    }

    function updateMeta() {
      var label = activeTable === "mixed" ? "Mixed tables" : activeTable + " times table";
      if (answered === 0) {
        metaEl.textContent = label;
      } else {
        metaEl.textContent = label + " · " + correctCount + " of " + answered + " right";
      }
    }

    function showQuizRecap() {
      inRecap = true;
      locked = true;
      if (advanceTimer) {
        clearTimeout(advanceTimer);
        advanceTimer = null;
      }
      questionWrap.hidden = true;
      choicesEl.hidden = true;
      typeForm.hidden = true;
      feedbackRow.hidden = true;
      showMeBox.hidden = true;
      showMeBtn.disabled = true;
      if (quizControls) quizControls.hidden = true;

      var uniq = [];
      var seen = {};
      blockMissed.forEach(function (m) {
        var k = m.a + "x" + m.b;
        if (!seen[k] && uniq.length < 3) {
          seen[k] = true;
          uniq.push(m);
        }
      });

      var trickyHTML = uniq.length
        ? '<p class="quiz-recap-sub">Practise these again</p>' +
          '<ul class="quiz-recap-tricky">' +
          uniq.map(function (m) {
            return "<li>" + m.a + " &times; " + m.b + " = " + m.answer + "</li>";
          }).join("") +
          "</ul>"
        : "";

      recapBox.innerHTML =
        '<p class="quiz-recap-score">' + blockCorrect + " out of 10</p>" +
        trickyHTML +
        '<button type="button" class="btn-primary" data-quiz-keep-going>Keep practising</button>' +
        '<p class="quiz-recap-link">Practise offline with <a href="' + storeLink + '" rel="noopener">Math Practice for iPhone and iPad</a></p>';
      recapBox.hidden = false;

      var keepBtn = recapBox.querySelector("[data-quiz-keep-going]");
      if (keepBtn) {
        keepBtn.addEventListener("click", function () {
          blockAnswered = 0;
          blockCorrect = 0;
          blockMissed = [];
          inRecap = false;
          recapBox.hidden = true;
          questionWrap.hidden = false;
          feedbackRow.hidden = false;
          renderQuestion();
        });
        keepBtn.focus();
      }
    }

    function advanceOrRecap() {
      if (recapBox && blockAnswered >= 10) {
        showQuizRecap();
      } else {
        renderQuestion();
      }
    }

    function renderQuestion() {
      if (advanceTimer) {
        clearTimeout(advanceTimer);
        advanceTimer = null;
      }
      inRecap = false;
      if (recapBox) recapBox.hidden = true;
      if (quizControls) quizControls.hidden = false;
      questionWrap.hidden = false;
      feedbackRow.hidden = false;
      locked = false;
      current = pickQuestion();
      questionEl.textContent = current.a + " × " + current.b;
      feedbackEl.textContent = "";
      feedbackEl.className = "feedback-msg";
      nextBtn.hidden = true;
      showMeBox.hidden = true;
      showMeBox.innerHTML = "";
      showMeBtn.disabled = false;
      updateMeta();

      if (inputMode === "tap") {
        choicesEl.hidden = false;
        typeForm.hidden = true;
        choicesEl.innerHTML = "";
        current.choices.forEach(function (val, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          btn.setAttribute("data-value", String(val));
          btn.innerHTML =
            '<span class="choice-key" aria-hidden="true">' + (idx + 1) + "</span>" +
            '<span>' + val + "</span>";
          btn.addEventListener("click", function () {
            handleChoice(val, btn);
          });
          choicesEl.appendChild(btn);
        });
      } else {
        choicesEl.hidden = true;
        typeForm.hidden = false;
        typeInput.value = "";
        typeInput.className = "type-input";
        typeInput.disabled = false;
        typeInput.focus();
      }
    }

    function revealWrong(pickedVal, pickedBtn) {
      locked = true;
      answered++;
      blockAnswered++;
      blockMissed.push({ a: current.a, b: current.b, answer: current.answer });
      retryQueue.push({
        a: current.a,
        b: current.b,
        answer: current.answer,
        choices: makeChoices(current.a, current.b)
      });
      if (inputMode === "tap") {
        var btns = choicesEl.querySelectorAll(".choice-btn");
        btns.forEach(function (b) {
          b.disabled = true;
          var v = parseInt(b.getAttribute("data-value"), 10);
          if (v === current.answer) {
            b.classList.add("is-correct");
            b.innerHTML += '<span class="choice-mark" aria-hidden="true">✓</span>';
          } else if (b === pickedBtn) {
            b.classList.add("is-wrong");
            b.innerHTML += '<span class="choice-mark" aria-hidden="true">✗</span>';
          } else {
            b.classList.add("is-dim");
          }
        });
      } else {
        typeInput.disabled = true;
        typeInput.classList.add("is-wrong");
      }
      feedbackEl.className = "feedback-msg is-wrong";
      if (pickedVal === null) {
        feedbackEl.textContent = current.a + " × " + current.b + " = " + current.answer;
      } else {
        feedbackEl.textContent = "✗ Not " + pickedVal + " — it's " + current.answer;
      }
      showMeBox.innerHTML = buildShowMeHTML(current.a, current.b);
      showMeBox.hidden = false;
      nextBtn.hidden = false;
      showMeBtn.disabled = true;
      updateMeta();
    }

    function handleChoice(val, btn) {
      if (locked) return;
      if (val === current.answer) {
        locked = true;
        answered++;
        correctCount++;
        blockAnswered++;
        blockCorrect++;
        var btns = choicesEl.querySelectorAll(".choice-btn");
        btns.forEach(function (b) {
          b.disabled = true;
          if (b === btn) {
            b.classList.add("is-correct");
            b.innerHTML += '<span class="choice-mark" aria-hidden="true">✓</span>';
          } else {
            b.classList.add("is-dim");
          }
        });
        feedbackEl.className = "feedback-msg is-correct";
        feedbackEl.textContent = "✓ Yes, " + current.answer;
        updateMeta();
        advanceTimer = setTimeout(advanceOrRecap, 900);
      } else {
        revealWrong(val, btn);
      }
    }

    typeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (locked) {
        advanceOrRecap();
        return;
      }
      var raw = typeInput.value.trim();
      if (!raw) return;
      var val = parseInt(raw, 10);
      if (isNaN(val)) return;
      if (val === current.answer) {
        locked = true;
        answered++;
        correctCount++;
        blockAnswered++;
        blockCorrect++;
        typeInput.disabled = true;
        typeInput.classList.add("is-correct");
        feedbackEl.className = "feedback-msg is-correct";
        feedbackEl.textContent = "✓ Yes, " + current.answer;
        updateMeta();
        advanceTimer = setTimeout(advanceOrRecap, 900);
      } else {
        revealWrong(val, null);
      }
    });

    modeBtn.addEventListener("click", function () {
      inputMode = inputMode === "tap" ? "type" : "tap";
      modeBtn.textContent = inputMode === "tap" ? "Type it" : "Tap choices";
      modeBtn.setAttribute("aria-pressed", inputMode === "type" ? "true" : "false");
      renderQuestion();
    });

    showMeBtn.addEventListener("click", function () {
      if (locked) return;
      revealWrong(null, null);
    });

    nextBtn.addEventListener("click", advanceOrRecap);

    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || inRecap) return;
      if (locked && !nextBtn.hidden && (e.key === "Enter" || e.key === " ")) {
        if (document.activeElement !== nextBtn) {
          e.preventDefault();
          advanceOrRecap();
        }
        return;
      }
      if (inputMode === "tap" && !locked && (e.key >= "1" && e.key <= "4")) {
        var idx = parseInt(e.key, 10) - 1;
        var btns = choicesEl.querySelectorAll(".choice-btn");
        if (btns[idx]) {
          e.preventDefault();
          btns[idx].click();
        }
      }
    });

    if (isHub) {
      var chipBtns = document.querySelectorAll("[data-hub-table]");
      chipBtns.forEach(function (chip) {
        chip.addEventListener("click", function () {
          var t = chip.getAttribute("data-hub-table");
          activeTable = t === "mixed" ? "mixed" : parseInt(t, 10);
          answered = 0;
          correctCount = 0;
          blockAnswered = 0;
          blockCorrect = 0;
          blockMissed = [];
          retryQueue = [];
          chipBtns.forEach(function (c) {
            c.setAttribute("aria-pressed", c === chip ? "true" : "false");
          });
          renderQuestion();
        });
      });
    }

    renderQuestion();
  }

  function buildWorksheetQuestions(tables, count, order, maxMultiplier) {
    var maxM = maxMultiplier || 12;
    var pool = [];
    tables.forEach(function (t) {
      for (var m = 1; m <= maxM; m++) {
        pool.push({ a: t, b: m, answer: t * m });
      }
    });
    if (pool.length === 0) return [];
    var list = [];
    if (order === "ordered") {
      while (list.length < count) {
        list = list.concat(pool);
      }
      return list.slice(0, count);
    }
    while (list.length < count) {
      var batch = shuffle(pool);
      if (list.length > 0 && batch.length > 1) {
        var last = list[list.length - 1];
        if (batch[0].a === last.a && batch[0].b === last.b) {
          var swap = batch[0];
          batch[0] = batch[batch.length - 1];
          batch[batch.length - 1] = swap;
        }
      }
      list = list.concat(batch);
    }
    return list.slice(0, count);
  }

  function renderWorksheetSheet(container, title, questions, includeAnswers) {
    var count = questions.length;
    var cols = count === 40 ? 4 : count === 30 ? 3 : 2;
    var rowClass = count === 24 ? " rows-12" : "";
    var rowsHTML = questions.map(function (q, i) {
      return (
        '<div class="print-row">' +
        '<span class="print-num">' + (i + 1) + ".</span>" +
        '<span class="print-eq">' + q.a + " &times; " + q.b + " =</span>" +
        '<span class="print-blank" aria-hidden="true">&nbsp;</span>' +
        "</div>"
      );
    }).join("");

    var html =
      '<div class="print-sheet">' +
      '<div class="print-sheet-header">' +
      '<h2 class="print-sheet-title">' + title + "</h2>" +
      '<div class="print-sheet-fields">' +
      "<span>Name: ____________________</span>" +
      "<span>Date: ____________</span>" +
      "<span>Score: ____ / " + count + "</span>" +
      "</div>" +
      "</div>" +
      '<div class="print-grid cols-' + cols + rowClass + '">' + rowsHTML + "</div>" +
      '<div class="print-sheet-footer">priyans.com/times-tables</div>' +
      "</div>";

    if (includeAnswers) {
      var ansRowsHTML = questions.map(function (q, i) {
        return (
          '<div class="print-row">' +
          '<span class="print-num">' + (i + 1) + ".</span>" +
          '<span class="print-eq">' + q.a + " &times; " + q.b + " =</span>" +
          '<span class="print-ans">' + q.answer + "</span>" +
          "</div>"
        );
      }).join("");
      html +=
        '<div class="print-sheet answer-key-sheet">' +
        '<div class="print-sheet-header">' +
        '<h2 class="print-sheet-title">' + title + " — Answer Key</h2>" +
        '<div class="print-sheet-fields"><span>' + count + " questions</span></div>" +
        "</div>" +
        '<div class="print-grid cols-' + cols + rowClass + '">' + ansRowsHTML + "</div>" +
        '<div class="print-sheet-footer">priyans.com/times-tables</div>' +
        "</div>";
    }

    container.innerHTML = html;
  }

  function wirePostPrintTip() {
    var tip = document.querySelector("[data-post-print-tip]");
    if (!tip) return;
    var shown = false;
    window.addEventListener("afterprint", function () {
      if (shown) return;
      shown = true;
      tip.hidden = false;
    });
  }

  function initChartPage() {
    var root = document.querySelector("[data-chart-root]");
    if (!root) return;
    document.body.classList.add("is-chart-page");

    var readout = root.querySelector("[data-chart-readout]");
    var grid = root.querySelector("[data-chart-grid]");
    var printBtn = root.querySelector("[data-chart-print]");
    var pinned = null;
    var active = null;

    var html = '<div class="mult-head" aria-hidden="true">&times;</div>';
    for (var c = 1; c <= 12; c++) {
      html += '<div class="mult-head" data-col-head="' + c + '">' + c + "</div>";
    }
    for (var r = 1; r <= 12; r++) {
      html += '<div class="mult-head" data-row-head="' + r + '">' + r + "</div>";
      for (var col = 1; col <= 12; col++) {
        var prod = r * col;
        var cls = (r === col ? " is-square" : "") + (prod >= 100 ? " is-triple" : "");
        html +=
          '<button type="button" class="mult-cell' + cls + '" data-r="' + r + '" data-c="' + col +
          '" aria-label="' + r + " times " + col + " equals " + prod + '">' +
          prod + "</button>";
      }
    }
    grid.innerHTML = html;

    function highlight(r, c) {
      active = { r: r, c: c };
      grid.querySelectorAll(".is-band, .is-active").forEach(function (el) {
        el.classList.remove("is-band", "is-active");
      });
      if (!r || !c) {
        readout.textContent = "Tap any square";
        return;
      }
      var rh = grid.querySelector('[data-row-head="' + r + '"]');
      var ch = grid.querySelector('[data-col-head="' + c + '"]');
      if (rh) rh.classList.add("is-band");
      if (ch) ch.classList.add("is-band");
      grid.querySelectorAll('[data-r="' + r + '"], [data-c="' + c + '"]').forEach(function (el) {
        el.classList.add("is-band");
      });
      var cell = grid.querySelector('[data-r="' + r + '"][data-c="' + c + '"]');
      if (cell) cell.classList.add("is-active");
      readout.textContent = r + " × " + c + " = " + (r * c);
    }

    grid.addEventListener("pointerover", function (e) {
      if (pinned) return;
      var cell = e.target.closest(".mult-cell");
      if (cell) highlight(parseInt(cell.dataset.r, 10), parseInt(cell.dataset.c, 10));
    });

    grid.addEventListener("pointerleave", function () {
      if (!pinned) highlight(null, null);
    });

    grid.addEventListener("click", function (e) {
      var cell = e.target.closest(".mult-cell");
      if (!cell) return;
      var r = parseInt(cell.dataset.r, 10);
      var c = parseInt(cell.dataset.c, 10);
      if (pinned && pinned.r === r && pinned.c === c) {
        pinned = null;
        highlight(null, null);
      } else {
        pinned = { r: r, c: c };
        highlight(r, c);
      }
    });

    grid.addEventListener("keydown", function (e) {
      var cell = e.target.closest(".mult-cell");
      if (!cell) return;
      var r = parseInt(cell.dataset.r, 10);
      var c = parseInt(cell.dataset.c, 10);
      if (e.key === "ArrowRight") c = Math.min(12, c + 1);
      else if (e.key === "ArrowLeft") c = Math.max(1, c - 1);
      else if (e.key === "ArrowDown") r = Math.min(12, r + 1);
      else if (e.key === "ArrowUp") r = Math.max(1, r - 1);
      else return;
      e.preventDefault();
      pinned = { r: r, c: c };
      highlight(r, c);
      var next = grid.querySelector('[data-r="' + r + '"][data-c="' + c + '"]');
      if (next) next.focus();
    });

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  function initFlashcardsPage() {
    var root = document.querySelector("[data-flashcards-root]");
    if (!root) return;

    var TRICKY_10 = [
      [7, 8], [6, 8], [6, 7], [7, 7], [8, 9],
      [7, 9], [7, 12], [8, 12], [9, 12], [12, 12]
    ];

    var deck = [];
    var doneCount = 0;
    var totalTarget = 12;
    var flipped = false;
    var current = null;
    var filter = "mixed";

    var chips = root.querySelectorAll("[data-fc-table]");
    var progressEl = root.querySelector("[data-fc-progress]");
    var cardBtn = root.querySelector("[data-fc-card]");
    var faceEl = root.querySelector("[data-fc-face]");
    var actionsEl = root.querySelector("[data-fc-actions]");
    var againBtn = root.querySelector("[data-fc-again]");
    var gotBtn = root.querySelector("[data-fc-got]");

    function buildDeck() {
      var cards = [];
      if (filter === "tricky") {
        cards = shuffle(TRICKY_10.map(function (p) { return { a: p[0], b: p[1], answer: p[0] * p[1] }; }));
      } else if (filter === "mixed") {
        var used = {};
        while (cards.length < 12) {
          var a = ALL_TABLES[randInt(0, ALL_TABLES.length - 1)];
          var b = randInt(2, 12);
          var k = a + "x" + b;
          if (!used[k]) {
            used[k] = true;
            cards.push({ a: a, b: b, answer: a * b });
          }
        }
      } else {
        var t = parseInt(filter, 10);
        for (var m = 1; m <= 12; m++) {
          cards.push({ a: t, b: m, answer: t * m });
        }
        cards = shuffle(cards);
      }
      deck = cards;
      doneCount = 0;
      totalTarget = cards.length;
      showNext();
    }

    function renderFace(html) {
      faceEl.classList.add("is-fading");
      setTimeout(function () {
        faceEl.innerHTML = html;
        faceEl.classList.remove("is-fading");
      }, 90);
    }

    function showNext() {
      flipped = false;
      actionsEl.hidden = true;
      if (deck.length === 0) {
        current = null;
        progressEl.textContent = totalTarget + " of " + totalTarget;
        renderFace(
          '<p class="flash-answer">Set complete</p>' +
          '<p class="flash-hint">Tap the card to shuffle a fresh set</p>'
        );
        return;
      }
      current = deck.shift();
      progressEl.textContent = (doneCount + 1) + " of " + totalTarget;
      renderFace(
        '<p class="flash-q">' + current.a + " &times; " + current.b + "</p>" +
        '<p class="flash-hint">Tap card or press Space to flip</p>'
      );
    }

    function flip() {
      if (!current) {
        buildDeck();
        return;
      }
      if (flipped) return;
      flipped = true;
      actionsEl.hidden = false;
      renderFace(
        '<p class="flash-back-eq">' + current.a + " &times; " + current.b + "</p>" +
        '<p class="flash-answer">' + current.answer + "</p>" +
        buildShowMeHTML(current.a, current.b)
      );
    }

    cardBtn.addEventListener("click", flip);

    againBtn.addEventListener("click", function () {
      if (!current) return;
      var pos = Math.min(3, deck.length);
      deck.splice(pos, 0, current);
      showNext();
    });

    gotBtn.addEventListener("click", function () {
      if (!current) return;
      doneCount++;
      showNext();
    });

    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        filter = c.getAttribute("data-fc-table");
        chips.forEach(function (x) {
          x.setAttribute("aria-pressed", x === c ? "true" : "false");
        });
        buildDeck();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " && document.activeElement !== againBtn && document.activeElement !== gotBtn) {
        e.preventDefault();
        if (!flipped) flip();
      }
    });

    buildDeck();
  }

  function initYearWorksheetsPage() {
    var root = document.querySelector("[data-year-ws-root]");
    if (!root) return;

    var config = JSON.parse(root.getAttribute("data-year-config"));
    var country = "uk";
    var includeKey = true;

    var countryBtns = root.querySelectorAll("[data-year-country]");
    var keyToggle = root.querySelector("[data-year-key]");
    var printBtn = root.querySelector("[data-year-print]");
    var shuffleBtn = root.querySelector("[data-year-shuffle]");
    var previewEl = root.querySelector("[data-year-preview]");

    function render() {
      var spec = config[country];
      var qs = buildWorksheetQuestions(spec.tables, 24, "mixed", spec.maxMultiplier || 12);
      renderWorksheetSheet(previewEl, spec.title, qs, includeKey);
    }

    countryBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        country = b.getAttribute("data-year-country");
        countryBtns.forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        render();
      });
    });

    keyToggle.addEventListener("change", function () {
      includeKey = keyToggle.checked;
      render();
    });

    shuffleBtn.addEventListener("click", render);
    printBtn.addEventListener("click", function () {
      window.print();
    });

    render();
  }

  function initSingleTablePrint() {
    var btn = document.querySelector("[data-print-table]");
    var target = document.querySelector("[data-table-print-sheet]");
    if (!btn || !target) return;
    var table = parseInt(btn.getAttribute("data-print-table"), 10);
    btn.addEventListener("click", function () {
      var qs = buildWorksheetQuestions([table], 20, "mixed");
      renderWorksheetSheet(target, table + " Times Table Worksheet", qs, true);
      window.print();
    });
  }

  function initWorksheetsPage() {
    var root = document.querySelector("[data-worksheets-root]");
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var paramTable = parseInt(params.get("table") || "", 10);
    var selected = {};
    if (paramTable >= 2 && paramTable <= 12) {
      selected[paramTable] = true;
    } else {
      [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach(function (t) {
        selected[t] = true;
      });
    }

    var count = 20;
    var order = "mixed";
    var includeKey = true;

    var tableBtns = root.querySelectorAll("[data-ws-table]");
    var presetBtns = root.querySelectorAll("[data-ws-preset]");
    var countBtns = root.querySelectorAll("[data-ws-count]");
    var orderBtns = root.querySelectorAll("[data-ws-order]");
    var keyToggle = root.querySelector("[data-ws-key]");
    var shuffleBtn = root.querySelector("[data-ws-shuffle]");
    var printBtn = root.querySelector("[data-ws-print]");
    var previewEl = root.querySelector("[data-ws-preview]");

    function activeTables() {
      return ALL_TABLES.filter(function (t) {
        return !!selected[t];
      });
    }

    function syncTableButtons() {
      tableBtns.forEach(function (b) {
        var t = parseInt(b.getAttribute("data-ws-table"), 10);
        b.setAttribute("aria-pressed", selected[t] ? "true" : "false");
      });
    }

    function titleFor(tables) {
      if (tables.length === 1) return tables[0] + " Times Table Worksheet";
      if (tables.length === ALL_TABLES.length) return "Mixed Times Tables Worksheet (2× to 12×)";
      return "Times Tables Worksheet (" + tables.join("×, ") + "×)";
    }

    function render() {
      var tables = activeTables();
      if (tables.length === 0) {
        selected[7] = true;
        tables = [7];
        syncTableButtons();
      }
      var qs = buildWorksheetQuestions(tables, count, order);
      renderWorksheetSheet(previewEl, titleFor(tables), qs, includeKey);
    }

    tableBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var t = parseInt(b.getAttribute("data-ws-table"), 10);
        var currentList = activeTables();
        if (selected[t] && currentList.length === 1) return;
        selected[t] = !selected[t];
        syncTableButtons();
        render();
      });
    });

    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var list = b.getAttribute("data-ws-preset").split(",").map(Number);
        selected = {};
        list.forEach(function (t) {
          selected[t] = true;
        });
        syncTableButtons();
        render();
      });
    });

    countBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        count = parseInt(b.getAttribute("data-ws-count"), 10);
        countBtns.forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        render();
      });
    });

    orderBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        order = b.getAttribute("data-ws-order");
        orderBtns.forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        render();
      });
    });

    keyToggle.addEventListener("change", function () {
      includeKey = keyToggle.checked;
      render();
    });

    shuffleBtn.addEventListener("click", render);
    printBtn.addEventListener("click", function () {
      window.print();
    });

    syncTableButtons();
    render();
  }

  function initSpeedTest() {
    var root = document.querySelector("[data-speed-root]");
    if (!root) return;

    var TOTAL = 25;
    var LIMIT_MS = 6000;
    var timed = true;
    var questions = [];
    var index = 0;
    var results = [];
    var qStart = 0;
    var timerId = null;
    var rafId = null;
    var locked = false;
    var timerArmed = false;

    var timerToggle = root.querySelector("[data-speed-timer-toggle]");
    var restartBtn = root.querySelector("[data-speed-restart]");
    var progressLabel = root.querySelector("[data-speed-progress-label]");
    var progressFill = root.querySelector("[data-speed-progress-fill]");
    var timerBar = root.querySelector("[data-speed-timer-bar]");
    var timerFill = root.querySelector("[data-speed-timer-fill]");
    var playArea = root.querySelector("[data-speed-play]");
    var recapArea = root.querySelector("[data-speed-recap]");
    var questionEl = root.querySelector("[data-speed-question]");
    var form = root.querySelector("[data-speed-form]");
    var input = root.querySelector("[data-speed-input]");
    var feedbackEl = root.querySelector("[data-speed-feedback]");
    var keypad = root.querySelector("[data-speed-keypad]");

    function generateMTC() {
      var weighted = [6, 7, 8, 9, 12, 6, 7, 8, 9, 12, 3, 4, 5, 11, 2, 10];
      var used = {};
      var list = [];
      var tries = 0;
      while (list.length < TOTAL && tries < 300) {
        tries++;
        var a = weighted[randInt(0, weighted.length - 1)];
        var b = randInt(2, 12);
        var key = a + "x" + b;
        if (!used[key]) {
          used[key] = true;
          list.push({ a: a, b: b, answer: a * b });
        }
      }
      return list;
    }

    function stopTimer() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function tickBar() {
      var elapsed = Date.now() - qStart;
      var pct = Math.max(0, 100 - (elapsed / LIMIT_MS) * 100);
      timerFill.style.width = pct + "%";
      if (elapsed < LIMIT_MS && !locked) {
        rafId = requestAnimationFrame(tickBar);
      }
    }

    function recordAndAdvance(given, timedOut) {
      if (locked) return;
      locked = true;
      stopTimer();
      var q = questions[index];
      var elapsed = Date.now() - qStart;
      var isRight = !timedOut && given === q.answer;
      results.push({ a: q.a, b: q.b, answer: q.answer, given: given, isRight: isRight, ms: elapsed });

      if (isRight) {
        input.classList.add("is-correct");
        feedbackEl.className = "feedback-msg is-correct";
        feedbackEl.textContent = "✓ " + q.answer;
      } else {
        input.classList.add("is-wrong");
        feedbackEl.className = "feedback-msg is-wrong";
        feedbackEl.textContent = timedOut
          ? "Time's up — " + q.a + " × " + q.b + " = " + q.answer
          : "✗ " + q.a + " × " + q.b + " = " + q.answer;
      }

      setTimeout(function () {
        index++;
        if (index >= TOTAL) {
          showRecap();
        } else {
          showQuestion();
        }
      }, isRight ? 450 : 950);
    }

    function startQuestionTimer() {
      if (!timed || timerArmed || locked) return;
      timerArmed = true;
      qStart = Date.now();
      feedbackEl.textContent = "";
      rafId = requestAnimationFrame(tickBar);
      timerId = setTimeout(function () {
        recordAndAdvance(null, true);
      }, LIMIT_MS);
    }

    function showQuestion() {
      stopTimer();
      locked = false;
      timerArmed = false;
      var q = questions[index];
      progressLabel.textContent = "Question " + (index + 1) + " of " + TOTAL;
      progressFill.style.width = (index / TOTAL) * 100 + "%";
      questionEl.textContent = q.a + " × " + q.b;
      input.value = "";
      input.className = "type-input";
      feedbackEl.textContent = index === 0 && timed ? "Timer starts on your first digit" : "";
      feedbackEl.className = "feedback-msg";
      timerBar.hidden = !timed;
      timerFill.style.width = "100%";
      qStart = Date.now();
      input.focus();

      if (timed && index > 0) {
        startQuestionTimer();
      }
    }

    function showRecap() {
      stopTimer();
      playArea.hidden = true;
      recapArea.hidden = false;
      progressLabel.textContent = "Complete · " + TOTAL + " of " + TOTAL;
      progressFill.style.width = "100%";

      var right = results.filter(function (r) { return r.isRight; }).length;
      var avgSec = (
        results.reduce(function (sum, r) { return sum + r.ms; }, 0) /
        results.length / 1000
      ).toFixed(1);
      var missed = results.filter(function (r) { return !r.isRight; });

      var missedHTML = "";
      if (missed.length === 0) {
        missedHTML = "<p>All 25 right. Try another round to keep them sharp.</p>";
      } else {
        missedHTML =
          "<h3>Tricky facts to practise</h3>" +
          '<ul class="tricky-list">' +
          missed.map(function (m) {
            return (
              "<li><span>" + m.a + " &times; " + m.b + " = " + m.answer + "</span>" +
              '<a href="/times-tables/' + m.a + '-times-table/">Practise ' + m.a + "&times;</a></li>"
            );
          }).join("") +
          "</ul>";
      }

      recapArea.innerHTML =
        "<h2>Speed Check complete</h2>" +
        '<div class="recap-stats">' +
        '<div class="recap-stat"><strong>' + right + " / " + TOTAL + "</strong><span>Correct answers</span></div>" +
        '<div class="recap-stat"><strong>' + avgSec + "s</strong><span>Average per question</span></div>" +
        "</div>" +
        missedHTML +
        '<div class="ws-actions"><button type="button" class="btn-primary" data-speed-again>Try another 25</button></div>' +
        '<p class="quiet-cta-line">Try the free Tables Check offline in <a href="' + storeLink + '" rel="noopener">Math Practice for iPhone and iPad</a>. Track personal bests without ads or a subscription.</p>';

      var againBtn = recapArea.querySelector("[data-speed-again]");
      if (againBtn) againBtn.addEventListener("click", start);
    }

    function start() {
      questions = generateMTC();
      index = 0;
      results = [];
      playArea.hidden = false;
      recapArea.hidden = true;
      showQuestion();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = input.value.trim();
      if (!raw) return;
      var val = parseInt(raw, 10);
      if (isNaN(val)) return;
      recordAndAdvance(val, false);
    });

    input.addEventListener("input", function () {
      if (input.value.trim().length > 0) {
        startQuestionTimer();
      }
    });

    if (keypad) {
      keypad.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-key]");
        if (!btn || locked) return;
        var k = btn.getAttribute("data-key");
        if (k === "back") {
          input.value = input.value.slice(0, -1);
        } else if (k === "go") {
          form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit"));
        } else if (input.value.length < 3) {
          input.value += k;
          startQuestionTimer();
        }
      });
    }

    timerToggle.addEventListener("click", function () {
      timed = !timed;
      timerToggle.textContent = timed ? "Timer: 6s" : "Timer: Off";
      timerToggle.setAttribute("aria-pressed", timed ? "true" : "false");
      start();
    });

    restartBtn.addEventListener("click", start);

    start();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initQuiz();
    initSingleTablePrint();
    initWorksheetsPage();
    initSpeedTest();
    initChartPage();
    initFlashcardsPage();
    initYearWorksheetsPage();
    wirePostPrintTip();
  });
})();
