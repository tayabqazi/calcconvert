(function () {
  "use strict";

  const CATEGORIES = [
    "Number Series",
    "Logical Reasoning",
    "Shapes & Patterns",
    "Mathematical & Verbal Reasoning"
  ];
  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const QUESTION_BANK = [];

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function uniqueOptions(correct, distractors) {
    const values = [String(correct)];
    distractors.forEach(v => {
      const s = String(v);
      if (!values.includes(s) && values.length < 4) values.push(s);
    });
    let bump = 1;
    while (values.length < 4) {
      const candidate = String(Number(correct) + bump * 7);
      if (!values.includes(candidate)) values.push(candidate);
      bump++;
    }
    const mixed = shuffle(values);
    return { options: mixed, correctAnswer: mixed.indexOf(String(correct)) };
  }

  function difficultyFor(index) { return 1 + Math.floor(index * 9 / 14); }

  function addQuestion(category, optionType, question, options, correctAnswer, explanation, diagram, difficulty) {
    QUESTION_BANK.push({
      id: QUESTION_BANK.length + 1,
      category, optionType, question, options, correctAnswer,
      explanation, diagram: diagram || null,
      difficulty: difficulty || 1
    });
  }

  // -----------------------------------------------------------------------
  // 1. NUMBER SERIES: 5 rule families x 15 parameter sets = 75 questions.
  // -----------------------------------------------------------------------
  for (let i = 0; i < 15; i++) {
    const start = 5 + i * 3;
    const step = 3 + (i % 7) * 2;
    const terms = Array.from({ length: 5 }, (_, n) => start + n * step);
    const answer = start + 5 * step;
    const o = uniqueOptions(answer, [answer + step, answer - step, answer + 2]);
    addQuestion(CATEGORIES[0], "text", `Find the next number: ${terms.join(", ")}, ?`, o.options, o.correctAnswer,
      `The sequence increases by a constant ${step} each time. The next term is ${terms[4]} + ${step} = ${answer}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const start = 2 + (i % 5);
    const multiplier = 2 + (i % 3);
    const add = 1 + (i % 6);
    const terms = [start];
    for (let n = 1; n < 5; n++) terms.push(terms[n - 1] * multiplier + add);
    const answer = terms[4] * multiplier + add;
    const o = uniqueOptions(answer, [terms[4] * multiplier, answer + add, answer - multiplier]);
    addQuestion(CATEGORIES[0], "text", `What comes next? ${terms.join(", ")}, ?`, o.options, o.correctAnswer,
      `Each term is multiplied by ${multiplier} and then ${add} is added. So ${terms[4]} × ${multiplier} + ${add} = ${answer}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const offset = 0 + i;
    const terms = [1, 2, 3, 4, 5].map(n => n * n + offset);
    const answer = 36 + offset;
    const o = uniqueOptions(answer, [49 + offset, 25 + offset, answer + 5]);
    addQuestion(CATEGORIES[0], "text", `Identify the missing term: ${terms.join(", ")}, ?`, o.options, o.correctAnswer,
      `These are consecutive square numbers with ${offset} added: 1² + ${offset}, 2² + ${offset}, …, 6² + ${offset}. The answer is ${answer}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const offset = 1 + i * 2;
    const terms = [1, 3, 6, 10, 15].map(n => n + offset);
    const answer = 21 + offset;
    const o = uniqueOptions(answer, [28 + offset, 20 + offset, answer + 3]);
    addQuestion(CATEGORIES[0], "text", `Which number completes the pattern? ${terms.join(", ")}, ?`, o.options, o.correctAnswer,
      `The differences are +2, +3, +4, +5, so the next difference is +6. ${terms[4]} + 6 = ${answer}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const a = 2 + i;
    const b = a + 5 + (i % 3);
    const d1 = 2 + (i % 4);
    const d2 = d1 + 2;
    const terms = [a, b];
    for (let n = 2; n < 6; n++) terms.push(terms[n - 1] + (n % 2 === 0 ? d1 : d2));
    const answer = terms[5] + d1;
    const o = uniqueOptions(answer, [terms[5] + d2, answer + d1, answer - d2]);
    addQuestion(CATEGORIES[0], "text", `Find the next number in this alternating-step series: ${terms.join(", ")}, ?`, o.options, o.correctAnswer,
      `The increments alternate between +${d1} and +${d2}. The next increment is +${d1}, giving ${terms[5]} + ${d1} = ${answer}.`, null, difficultyFor(i));
  }

  // -----------------------------------------------------------------------
  // 2. LOGICAL REASONING: 5 sound inference families x 15 = 75.
  // -----------------------------------------------------------------------
  const codeNames = [
    ["Neris", "Talons", "Veyas"], ["Orins", "Pelts", "Draxes"], ["Lumes", "Kavins", "Zorbs"],
    ["Mivens", "Rulks", "Sornes"], ["Alders", "Brins", "Cavels"]
  ];
  for (let i = 0; i < 15; i++) {
    const base = codeNames[i % codeNames.length];
    const [a,b,c] = base.map(name => `${name}-${i + 1}`);
    const statements = `All ${a} are ${b}. No ${b} are ${c}.`;
    const correct = `No ${a} are ${c}.`;
    const opts = shuffle([correct, `All ${c} are ${a}.`, `Some ${a} are definitely ${c}.`, `All ${b} are ${a}.`]);
    addQuestion(CATEGORIES[1], "text", `${statements} Which conclusion must be true?`, opts, opts.indexOf(correct),
      `Every ${a} belongs to the ${b} group, and the ${b} group has no members in common with ${c}. Therefore no ${a} can be ${c}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const people = ["Amina", "Bilal", "Daniyal", "Sara", "Haris", "Noor", "Zain", "Mira", "Omar", "Hiba", "Rayan", "Lina", "Usman", "Esha", "Kamil"];
    const x = people[i];
    const y = people[(i + 4) % 15];
    const z = people[(i + 8) % 15];
    const correct = `${x} is ahead of ${z}.`;
    const opts = shuffle([correct, `${z} is ahead of ${x}.`, `${y} is ahead of ${x}.`, `The order of ${x} and ${z} cannot be known.`]);
    addQuestion(CATEGORIES[1], "text", `${x} finishes a race before ${y}. ${y} finishes before ${z}. Which statement must be true?`, opts, opts.indexOf(correct),
      `The order is ${x}, then ${y}, then ${z}. Since ${x} finishes before ${y}, and ${y} before ${z}, ${x} must finish before ${z}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const devices = ["sensor", "router", "printer", "scanner", "server", "camera", "terminal", "switch", "tablet", "monitor", "gateway", "modem", "drive", "controller", "console"];
    const a = devices[i];
    const b = devices[(i + 5) % 15];
    const c = devices[(i + 10) % 15];
    const correct = `${a} was not activated.`;
    const opts = shuffle([correct, `${a} was activated.`, `${b} was definitely faulty.`, `${c} was disconnected.`]);
    addQuestion(CATEGORIES[1], "text", `If ${a} is activated, ${b} starts. If ${b} starts, ${c} displays a warning. No warning is displayed. What follows with certainty?`, opts, opts.indexOf(correct),
      `By working backwards: no warning means ${b} did not start; if ${b} did not start, ${a} was not activated. This uses the contrapositive of both conditional statements.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const total = 24 + i * 2;
    const front = 3 + (i % 7);
    const behind = total - 1 - front;
    const correct = `${front + 1}${front === 0 ? "st" : front === 1 ? "nd" : front === 2 ? "rd" : "th"}`;
    const pos = front + 1;
    const correctText = `The person is ${pos}${pos % 10 === 1 && pos % 100 !== 11 ? "st" : pos % 10 === 2 && pos % 100 !== 12 ? "nd" : pos % 10 === 3 && pos % 100 !== 13 ? "rd" : "th"} from the front.`;
    const opts = shuffle([correctText, `The person is ${pos + 1}th from the front.`, `The person is ${behind + 1}th from the front.`, `The person is ${front}th from the front.`]);
    addQuestion(CATEGORIES[1], "text", `A line has ${total} people. One person has ${front} people ahead and ${behind} people behind. What is that person's position from the front?`, opts, opts.indexOf(correctText),
      `Position from the front equals the number of people ahead plus one: ${front} + 1 = ${pos}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const start = 10 + i * 3;
    const double = start * 2;
    const correct = `${double} is greater than ${start}.`;
    const opts = shuffle([correct, `${start} is greater than ${double}.`, `${double} equals ${start}.`, `The relationship cannot be determined.`]);
    addQuestion(CATEGORIES[1], "text", `A rule states: every value recorded in Box A is doubled before being entered in Box B. A value of ${start} is in Box A. Which statement must be true about its corresponding Box B value?`, opts, opts.indexOf(correct),
      `Doubling ${start} gives ${double}; because ${start} is positive, ${double} is greater than ${start}.`, null, difficultyFor(i));
  }

  // -----------------------------------------------------------------------
  // 3. SHAPES & PATTERNS: 75 unique matrix puzzles with visual answer tiles.
  // -----------------------------------------------------------------------
  const SHAPES = ["circle", "square", "triangle", "diamond", "pentagon"];
  function tileSVG(shapeIndex, dotCount, fillIndex, size) {
    const s = size || 76, c = s / 2, fill = fillIndex % 2 ? "#dbeafe" : "#f8fafc";
    let shape = "";
    if (shapeIndex % 5 === 0) shape = `<circle cx="${c}" cy="${c}" r="${s*.34}" fill="${fill}" stroke="#0f172a" stroke-width="2.4"/>`;
    if (shapeIndex % 5 === 1) shape = `<rect x="${s*.16}" y="${s*.16}" width="${s*.68}" height="${s*.68}" rx="3" fill="${fill}" stroke="#0f172a" stroke-width="2.4"/>`;
    if (shapeIndex % 5 === 2) shape = `<polygon points="${c},${s*.12} ${s*.87},${s*.84} ${s*.13},${s*.84}" fill="${fill}" stroke="#0f172a" stroke-width="2.4"/>`;
    if (shapeIndex % 5 === 3) shape = `<polygon points="${c},${s*.10} ${s*.88},${c} ${c},${s*.90} ${s*.12},${c}" fill="${fill}" stroke="#0f172a" stroke-width="2.4"/>`;
    if (shapeIndex % 5 === 4) shape = `<polygon points="${s*.25},${s*.15} ${s*.75},${s*.15} ${s*.92},${c} ${s*.75},${s*.85} ${s*.25},${s*.85} ${s*.08},${c}" fill="${fill}" stroke="#0f172a" stroke-width="2.4"/>`;
    const dots = Array.from({length: dotCount}, (_,k) => {
      const positions = [[c,c],[c-8,c],[c+8,c],[c,c-8],[c-8,c+7],[c+8,c+7]];
      const p = positions[k % positions.length];
      return `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#1d4ed8"/>`;
    }).join("");
    return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true">${shape}${dots}</svg>`;
  }
  function matrixDiagram(shapeShift, shapeStep, dotShift, dotStep, fillShift) {
    const cell = 78, pad = 7, total = cell * 3 + pad * 2;
    let out = `<svg width="${total}" height="${total}" viewBox="0 0 ${total} ${total}" role="img" aria-label="Three by three visual pattern with one missing tile">`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const x = pad + c * cell, y = pad + r * cell;
      out += `<rect x="${x+3}" y="${y+3}" width="72" height="72" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>`;
      if (r === 2 && c === 2) out += `<rect x="${x+5}" y="${y+5}" width="68" height="68" rx="5" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4 3"/><text x="${x+39}" y="${y+49}" text-anchor="middle" font-size="25" font-weight="700" fill="#1d4ed8">?</text>`;
      else {
        const sh = (shapeShift + (r + c) * shapeStep) % 5;
        const dots = 1 + ((dotShift + (r + c) * dotStep) % 3);
        const fill = (fillShift + r + c) % 2;
        out += `<g transform="translate(${x+4},${y+4})">${tileSVG(sh,dots,fill,70)}</g>`;
      }
    }
    return out + `</svg>`;
  }

  for (let i = 0; i < 15; i++) {
    for (let family = 0; family < 5; family++) {
      const shapeShift = i % 5;
      const shapeStep = [1, 2, 3, 4, 1][family];
      const dotShift = (i * 2 + family) % 3;
      const dotStep = [1, 1, 1, 1, 2][family];
      const fillShift = (i + family) % 2;
      const correctShape = (shapeShift + 4 * shapeStep) % 5;
      const correctDots = 1 + ((dotShift + 4 * dotStep) % 3);
      const correctFill = (fillShift + 4) % 2;
      const correctSVG = tileSVG(correctShape, correctDots, correctFill, 76);
      const distractors = [
        tileSVG((correctShape + 1) % 5, correctDots, correctFill, 76),
        tileSVG(correctShape, correctDots % 3 + 1, correctFill, 76),
        tileSVG(correctShape, correctDots, 1 - correctFill, 76)
      ];
      const mixed = shuffle([correctSVG, ...distractors]);
      const prompt = `Study this 3×3 matrix. The top-left tile is a ${SHAPES[shapeShift]} with ${dotShift + 1} dot${dotShift === 0 ? "" : "s"} and ${fillShift ? "blue" : "white"} fill. Each move right or down advances the shape by ${shapeStep} and the dot count by ${dotStep}; the fill alternates. Which tile completes the bottom-right cell?`;
      const explanation = `Moving one cell right or down advances the shape by ${shapeStep} position(s) in the repeating five-shape cycle and advances the dot count by ${dotStep} step(s) through 1, 2, 3; the fill alternates. The missing tile is the ${SHAPES[correctShape]} with ${correctDots} dot${correctDots === 1 ? "" : "s"} and ${correctFill ? "blue" : "white"} fill.`;
      addQuestion(CATEGORIES[2], "graphic", prompt, mixed, mixed.indexOf(correctSVG), explanation,
        matrixDiagram(shapeShift, shapeStep, dotShift, dotStep, fillShift), 1 + Math.floor((i + family) / 8));
    }
  }

  // -----------------------------------------------------------------------
  // 4. MATHEMATICAL & VERBAL REASONING: 5 families x 15 = 75.
  // -----------------------------------------------------------------------
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 7), b = 3 + (i % 5);
    const answer = a * b;
    const o = uniqueOptions(answer, [answer + a, answer - b, a + b]);
    addQuestion(CATEGORIES[3], "text", `A team packs ${a} cartons per minute. At the same rate, how many cartons will it pack in ${b} minutes?`, o.options, o.correctAnswer,
      `Multiply the rate by the time: ${a} × ${b} = ${answer} cartons.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const total = 80 + i * 20;
    const pct = 5 + (i % 8) * 5;
    const answer = total * pct / 100;
    const o = uniqueOptions(answer, [answer + pct, total - answer, answer + 10]);
    addQuestion(CATEGORIES[3], "text", `What is ${pct}% of ${total}?`, o.options, o.correctAnswer,
      `${pct}% means ${pct}/100. Therefore ${total} × ${pct}/100 = ${answer}.`, null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const workersA = 2 + (i % 4), hoursA = 12 + (i % 5) * 2;
    const workersB = workersA * 2;
    const answer = hoursA / 2;
    const o = uniqueOptions(answer, [hoursA, answer + 2, answer - 2]);
    addQuestion(CATEGORIES[3], "text", `${workersA} identical workers complete a job in ${hoursA} hours. If ${workersB} workers work at the same constant rate, how long will the job take?`, o.options.map(v => `${v} hours`), o.correctAnswer,
      `Doubling the number of identical workers doubles the work rate, so the time is halved: ${hoursA} ÷ 2 = ${answer} hours.`, null, difficultyFor(i));
  }

  const analogyPairs = [
    ["AUTHOR", "NOVEL", "COMPOSER", "MUSIC SCORE", "A writer creates a novel; a composer creates a music score."],
    ["CHEF", "MEAL", "ARCHITECT", "BUILDING PLAN", "A chef prepares a meal; an architect prepares a building plan."],
    ["PAINTER", "CANVAS", "SCULPTOR", "CLAY MODEL", "A painter works on a canvas; a sculptor shapes a clay model."],
    ["DOCTOR", "PATIENT", "TEACHER", "STUDENT", "A doctor cares for a patient; a teacher guides a student."],
    ["KEY", "LOCK", "PASSWORD", "ACCOUNT", "A key gives access to a lock; a password gives access to an account."],
    ["BEE", "HIVE", "ANT", "COLONY", "A bee lives in a hive; an ant lives in a colony."],
    ["FISH", "SCHOOL", "WOLF", "PACK", "A group of fish is called a school; a group of wolves is called a pack."],
    ["THERMOMETER", "TEMPERATURE", "BAROMETER", "AIR PRESSURE", "A thermometer measures temperature; a barometer measures air pressure."],
    ["COMPASS", "DIRECTION", "CLOCK", "TIME", "A compass indicates direction; a clock indicates time."],
    ["SEED", "PLANT", "EGG", "BIRD", "A seed can develop into a plant; an egg can develop into a bird."],
    ["LIBRARY", "BOOKS", "MUSEUM", "ARTIFACTS", "A library stores books; a museum displays artifacts."],
    ["CAPTAIN", "SHIP", "PILOT", "AIRCRAFT", "A captain commands a ship; a pilot operates an aircraft."],
    ["BRUSH", "PAINT", "PEN", "INK", "A brush is commonly used with paint; a pen is commonly used with ink."],
    ["SENTENCE", "WORDS", "PARAGRAPH", "SENTENCES", "A sentence is made of words; a paragraph is made of sentences."],
    ["ROOT", "TREE", "FOUNDATION", "BUILDING", "A root supports a tree; a foundation supports a building."]
  ];
  const analogyDistractors = ["TOOL", "MATERIAL", "WORKPLACE", "RESULT"];
  for (let i = 0; i < 15; i++) {
    const p = analogyPairs[i % analogyPairs.length];
    const answer = p[3];
    const opts = shuffle([answer, analogyDistractors[i % 4], analogyDistractors[(i + 1) % 4], analogyDistractors[(i + 2) % 4]]);
    addQuestion(CATEGORIES[3], "text", `${p[0]} is related to ${p[1]} in the same way that ${p[2]} is related to:`, opts, opts.indexOf(answer), p[4], null, difficultyFor(i));
  }

  for (let i = 0; i < 15; i++) {
    const ratioA = 2 + (i % 5), ratioB = ratioA + 1 + Math.floor(i / 5), units = 4 + i;
    const totalParts = ratioA + ratioB;
    const amountA = ratioA * units, amountB = ratioB * units;
    const answer = amountB;
    const o = uniqueOptions(answer, [amountA, totalParts * units, answer + units]);
    addQuestion(CATEGORIES[3], "text", `Two amounts are in the ratio ${ratioA}:${ratioB}. If the smaller part is ${amountA}, what is the larger part?`, o.options, o.correctAnswer,
      `The ${ratioA} parts equal ${amountA}, so one part is ${amountA} ÷ ${ratioA} = ${units}. The larger amount is ${ratioB} × ${units} = ${answer}.`, null, difficultyFor(i));
  }

  // Validate the intended bank structure before wiring the interface.
  const counts = Object.fromEntries(CATEGORIES.map(c => [c, QUESTION_BANK.filter(q => q.category === c).length]));
  if (QUESTION_BANK.length !== 300 || CATEGORIES.some(c => counts[c] !== 75)) {
    throw new Error("Question bank validation failed: expected 300 questions, 75 in each category.");
  }

  // -----------------------------------------------------------------------
  // QUIZ STATE AND DOM
  // -----------------------------------------------------------------------
  let currentLevel = 1;
  let currentQuestionIndex = 0;
  let attemptQuestions = [];
  let selectedAnswers = [];
  let highlightUnanswered = false;
  const usedQuestionIds = new Set();

  const $ = id => document.getElementById(id);
  const startScreen = $("start-screen"), quizScreen = $("quiz-screen"), resultsScreen = $("results-screen");
  const startBtn = $("start-btn"), prevBtn = $("prev-btn"), nextBtn = $("next-btn"), submitBtn = $("submit-btn"), restartBtn = $("restart-btn");
  const nextLevelBtn = $("next-level-btn");
  const questionCounter = $("question-counter"), questionCategory = $("question-category"), progressFill = $("progress-fill");
  const questionTracker = $("question-tracker"), questionPrompt = $("question-prompt"), questionDiagram = $("question-diagram");
  const optionsContainer = $("options-container"), validationBanner = $("validation-banner"), selectionStatus = $("selection-status");
  const scoreDisplay = $("score-display"), percentageDisplay = $("percentage-display"), performanceSummary = $("performance-summary");
  const correctCountEl = $("correct-count"), incorrectCountEl = $("incorrect-count"), reviewContainer = $("review-container");
  const categoryPerformance = $("category-performance");

  function selectAttemptQuestions() {
    const maxDifficulty = Math.min(10, currentLevel + 2);
    let available = QUESTION_BANK.filter(q => q.difficulty <= maxDifficulty && !usedQuestionIds.has(q.id));
    const categoryPoolTooSmall = CATEGORIES.some(category => available.filter(q => q.category === category).length < 2);
    if (available.length < 10 || categoryPoolTooSmall) {
      // Once the unused eligible pool is too small for a balanced attempt, start a fresh cycle.
      usedQuestionIds.clear();
      available = QUESTION_BANK.filter(q => q.difficulty <= maxDifficulty);
    }
    const chosen = [];
    CATEGORIES.forEach(category => {
      const pool = shuffle(available.filter(q => q.category === category));
      chosen.push(...pool.slice(0, 2));
    });
    const chosenIds = new Set(chosen.map(q => q.id));
    const extras = shuffle(available.filter(q => !chosenIds.has(q.id))).slice(0, 2);
    const result = shuffle([...chosen, ...extras]);
    result.forEach(q => usedQuestionIds.add(q.id));
    return result;
  }

  function startTest() {
    attemptQuestions = selectAttemptQuestions();
    currentQuestionIndex = 0;
    selectedAnswers = new Array(attemptQuestions.length).fill(null);
    highlightUnanswered = false;
    validationBanner.classList.add("hidden");
    startScreen.classList.add("hidden");
    resultsScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    const levelLabel = $("level-label");
    if (levelLabel) levelLabel.textContent = `Level ${currentLevel}`;
    renderCurrentQuestion();
  }

  function renderTracker() {
    questionTracker.innerHTML = "";
    attemptQuestions.forEach((q, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "tracker-pill";
      pill.textContent = String(idx + 1);
      pill.setAttribute("aria-label", `Jump to question ${idx + 1}`);
      if (idx === currentQuestionIndex) pill.classList.add("current");
      else if (selectedAnswers[idx] !== null) pill.classList.add("answered");
      else if (highlightUnanswered) pill.classList.add("unanswered-flag");
      pill.addEventListener("click", () => { currentQuestionIndex = idx; renderCurrentQuestion(); });
      questionTracker.appendChild(pill);
    });
  }

  function renderCurrentQuestion() {
    const q = attemptQuestions[currentQuestionIndex], total = attemptQuestions.length;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
    questionCategory.textContent = q.category;
    progressFill.style.width = `${((currentQuestionIndex + 1) / total) * 100}%`;
    questionPrompt.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
    renderTracker();
    if (q.diagram) { questionDiagram.innerHTML = q.diagram; questionDiagram.classList.remove("hidden"); }
    else { questionDiagram.innerHTML = ""; questionDiagram.classList.add("hidden"); }
    optionsContainer.innerHTML = "";
    optionsContainer.className = q.optionType === "graphic" ? "options-grid-visual" : "options-list";
    q.options.forEach((content, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = q.optionType === "graphic" ? "option-btn option-visual-btn" : "option-btn";
      const selected = selectedAnswers[currentQuestionIndex] === idx;
      if (selected) btn.classList.add("selected");
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
      if (q.optionType === "graphic") btn.innerHTML = `<span class="option-letter">${OPTION_LETTERS[idx]}</span><div>${content}</div>`;
      else btn.innerHTML = `<span class="option-letter">${OPTION_LETTERS[idx]}</span><span>${content}</span>`;
      btn.addEventListener("click", () => { selectedAnswers[currentQuestionIndex] = idx; validationBanner.classList.add("hidden"); renderCurrentQuestion(); });
      optionsContainer.appendChild(btn);
    });
    prevBtn.disabled = currentQuestionIndex === 0;
    const last = currentQuestionIndex === total - 1;
    nextBtn.classList.toggle("hidden", last);
    submitBtn.classList.toggle("hidden", !last);
    selectionStatus.textContent = selectedAnswers[currentQuestionIndex] !== null
      ? `Selected: Option ${OPTION_LETTERS[selectedAnswers[currentQuestionIndex]]}` : "No option selected yet";
  }

  function handleNext() { if (currentQuestionIndex < attemptQuestions.length - 1) { currentQuestionIndex++; renderCurrentQuestion(); } }
  function handlePrev() { if (currentQuestionIndex > 0) { currentQuestionIndex--; renderCurrentQuestion(); } }
  function getUnanswered() { return selectedAnswers.map((a, i) => a === null ? i + 1 : null).filter(Boolean); }

  function handleSubmit() {
    const unanswered = getUnanswered();
    if (unanswered.length) {
      highlightUnanswered = true;
      renderTracker();
      validationBanner.innerHTML = `<div><strong>Unanswered questions:</strong> ${unanswered.join(", ")}</div><div class="validation-actions"><button type="button" id="jump-missing-btn" class="btn btn-secondary btn-small">Go to Question ${unanswered[0]}</button><button type="button" id="force-submit-btn" class="btn btn-submit btn-small">Submit Anyway</button></div>`;
      validationBanner.classList.remove("hidden");
      $("jump-missing-btn").addEventListener("click", () => { currentQuestionIndex = unanswered[0] - 1; renderCurrentQuestion(); });
      $("force-submit-btn").addEventListener("click", renderResults);
      return;
    }
    renderResults();
  }

  function renderResults() {
    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");
    const total = attemptQuestions.length;
    let correct = 0;
    const byCategory = {};
    CATEGORIES.forEach(c => byCategory[c] = { right: 0, total: 0 });
    attemptQuestions.forEach((q, i) => {
      byCategory[q.category].total++;
      if (selectedAnswers[i] === q.correctAnswer) { correct++; byCategory[q.category].right++; }
    });
    const pct = Math.round(correct / total * 100);
    scoreDisplay.textContent = `${correct} / ${total}`;
    percentageDisplay.textContent = `${pct}%`;
    correctCountEl.textContent = `Correct: ${correct}`;
    incorrectCountEl.textContent = `Incorrect: ${total - correct}`;
    performanceSummary.textContent = correct >= 8
      ? `Excellent work! You passed Level ${currentLevel}. You can move to the next level.`
      : `You scored ${correct} out of ${total}. Review the explanations and try this level again.`;
    if (categoryPerformance) {
      categoryPerformance.innerHTML = "";
      CATEGORIES.forEach(c => {
        const item = byCategory[c];
        const span = document.createElement("span");
        span.className = "category-result";
        span.textContent = `${c}: ${item.right}/${item.total}`;
        categoryPerformance.appendChild(span);
      });
    }
    if (nextLevelBtn) nextLevelBtn.classList.toggle("hidden", correct < 8);
    reviewContainer.innerHTML = "";
    attemptQuestions.forEach((q, idx) => {
      const choice = selectedAnswers[idx], right = choice === q.correctAnswer;
      const card = document.createElement("article");
      card.className = `review-item ${right ? "correct" : "incorrect"}`;
      const diagram = q.diagram ? `<div class="diagram-wrapper" style="margin-bottom:14px;">${q.diagram}</div>` : "";
      let answers = "";
      if (q.optionType === "graphic") {
        const cards = q.options.map((svg, oi) => {
          const isRight = oi === q.correctAnswer, isUser = oi === choice;
          const cls = isRight ? "is-correct" : isUser ? "is-user-wrong" : "";
          const label = isRight && isUser ? "Your choice • Correct" : isRight ? "Correct answer" : isUser ? "Your choice" : `Option ${OPTION_LETTERS[oi]}`;
          return `<div class="visual-review-card ${cls}"><div>${svg}</div><span>${label}</span></div>`;
        }).join("");
        answers = `<div class="visual-review-options">${cards}</div>${choice === null ? '<p class="unanswered-note">Your answer: Unanswered</p>' : ""}`;
      } else {
        const your = choice === null ? "Unanswered" : `${OPTION_LETTERS[choice]}. ${q.options[choice]}`;
        const correctText = `${OPTION_LETTERS[q.correctAnswer]}. ${q.options[q.correctAnswer]}`;
        answers = `<div class="review-answers"><div class="answer-box ${right ? "right-ans" : "user-wrong"}"><span class="answer-label">Your selected answer</span>${your}</div><div class="answer-box right-ans"><span class="answer-label">Correct answer</span>${correctText}</div></div>`;
      }
      card.innerHTML = `<div class="review-header"><span class="category-tag">Question ${idx + 1} • ${q.category}</span><span class="status-pill ${right ? "correct" : "incorrect"}">${right ? "Correct" : "Incorrect"}</span></div><div class="review-question">${q.question}</div>${diagram}${answers}<div class="explanation-box"><strong>Explanation:</strong> ${q.explanation}</div>`;
      reviewContainer.appendChild(card);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goNextLevel() {
    currentLevel = Math.min(10, currentLevel + 1);
    startTest();
  }

  startBtn.addEventListener("click", startTest);
  prevBtn.addEventListener("click", handlePrev);
  nextBtn.addEventListener("click", handleNext);
  submitBtn.addEventListener("click", handleSubmit);
  restartBtn.addEventListener("click", startTest);
  if (nextLevelBtn) nextLevelBtn.addEventListener("click", goNextLevel);
})();
