(function () {
  "use strict";

  const CORE_CATEGORIES = [
    "Number Series",
    "Logical Reasoning",
    "Shapes & Patterns",
    "Mathematical & Verbal Reasoning"
  ];
  const CATEGORIES = [
    ...CORE_CATEGORIES,
    "Mixed Reasoning"
  ];
  const LEVEL_NAMES = {
    1: "Easy",
    2: "Medium",
    3: "Hard",
    4: "Expert"
  };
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

  function addQuestion(category, optionType, question, options, correctAnswer, explanation, diagram, difficulty) {
    QUESTION_BANK.push({
      id: QUESTION_BANK.length + 1,
      category, optionType, question, options, correctAnswer,
      explanation, diagram: diagram || null,
      difficulty: difficulty || 1
    });
  }

  function addBankEntry(entry) {
    const mixed = shuffle([entry.correct, ...entry.distractors]);
    addQuestion(
      entry.category,
      entry.optionType,
      entry.question,
      mixed,
      mixed.indexOf(entry.correct),
      entry.explanation,
      entry.diagram || null,
      entry.difficulty
    );
  }

  const RAW_QUESTIONS = [
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the next number in the series: 11, 20, 29, 38, 47, ?",
    "correct": "56",
    "distractors": [
      "54",
      "55",
      "58"
    ],
    "explanation": "Each term increases by 9. Adding 9 to 47 gives 56.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "What comes next? 83, 76, 69, 62, 55, ?",
    "correct": "48",
    "distractors": [
      "46",
      "49",
      "50"
    ],
    "explanation": "Each term decreases by 7. Subtracting 7 from 55 gives 48.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Identify the next term: 3, 6, 12, 24, 48, ?",
    "correct": "96",
    "distractors": [
      "72",
      "90",
      "108"
    ],
    "explanation": "Each term is double the previous term. 48 × 2 = 96.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which number completes the sequence? 2, 6, 18, 54, 162, ?",
    "correct": "486",
    "distractors": [
      "324",
      "432",
      "488"
    ],
    "explanation": "Each term is multiplied by 3. 162 × 3 = 486.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the missing number: 4, 6, 10, 16, 24, ?",
    "correct": "34",
    "distractors": [
      "32",
      "33",
      "36"
    ],
    "explanation": "The differences increase by 2 each step (+2, +4, +6, +8). The next difference is +10, so 24 + 10 = 34.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "What is the next number? 5, 15, 23, 29, 33, ?",
    "correct": "35",
    "distractors": [
      "34",
      "36",
      "37"
    ],
    "explanation": "The differences decrease by 2 each time (+10, +8, +6, +4). Next is +2, giving 33 + 2 = 35.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Complete the series: 16, 25, 36, 49, 64, ?",
    "correct": "81",
    "distractors": [
      "72",
      "79",
      "85"
    ],
    "explanation": "These are consecutive perfect squares: 4², 5², 6², 7², 8². The next is 9² = 81.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the next number: 1, 8, 27, 64, 125, ?",
    "correct": "216",
    "distractors": [
      "196",
      "225",
      "256"
    ],
    "explanation": "These are consecutive cubes: 1³, 2³, 3³, 4³, 5³. The next term is 6³ = 216.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which number follows? 1, 3, 6, 10, 15, ?",
    "correct": "21",
    "distractors": [
      "19",
      "20",
      "24"
    ],
    "explanation": "The differences are +2, +3, +4, +5. Adding 6 to 15 gives 21 (the 6th triangular number).",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the next term: 10, 15, 13, 18, 16, ?",
    "correct": "21",
    "distractors": [
      "18",
      "19",
      "23"
    ],
    "explanation": "The pattern alternates between +5 and −2. Since the last step was −2, the next step is +5: 16 + 5 = 21.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Identify the next number: 2, 5, 7, 12, 19, 31, ?",
    "correct": "50",
    "distractors": [
      "68",
      "74",
      "78"
    ],
    "explanation": "Each term from the third onward is the sum of the two preceding terms. 19 + 31 = 50.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "What comes next in this sequence? 3, 7, 15, 31, 63, ?",
    "correct": "127",
    "distractors": [
      "125",
      "126",
      "129"
    ],
    "explanation": "Each term is doubled and increased by 1. 63 × 2 + 1 = 127.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the missing term: 3, 8, 15, 24, 35, ?",
    "correct": "48",
    "distractors": [
      "45",
      "47",
      "50"
    ],
    "explanation": "Each term is n² − 1 for n = 2, 3, 4, 5, 6. For n = 7, 7² − 1 = 48.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "What is the next term? 640, 320, 160, 80, 40, ?",
    "correct": "20",
    "distractors": [
      "10",
      "15",
      "25"
    ],
    "explanation": "Each term is half of the previous term. 40 ÷ 2 = 20.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which number completes the pattern? 7, 10, 16, 19, 25, ?",
    "correct": "28",
    "distractors": [
      "27",
      "29",
      "31"
    ],
    "explanation": "The increments alternate between +3 and +6. After +6 comes +3: 25 + 3 = 28.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the next number: 2, 5, 12, 23, 38, ?",
    "correct": "57",
    "distractors": [
      "54",
      "56",
      "61"
    ],
    "explanation": "The differences are +3, +7, +11, +15 (increasing by 4 each time). Next difference is +19: 38 + 19 = 57.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "What comes next? 10, 6, 15, 12, 20, 24, ?",
    "correct": "25",
    "distractors": [
      "28",
      "30",
      "48"
    ],
    "explanation": "Two interleaved series: odd positions increase by 5 (10, 15, 20, 25) while even positions double (6, 12, 24). The 7th term is 25.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Identify the next term: 7, 11, 19, 35, 67, ?",
    "correct": "131",
    "distractors": [
      "125",
      "128",
      "137"
    ],
    "explanation": "Each term is multiplied by 2 and then 3 is subtracted. 67 × 2 − 3 = 131.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Complete the sequence: 4, 5, 7, 9, 13, 15, ?",
    "correct": "19",
    "distractors": [
      "17",
      "18",
      "21"
    ],
    "explanation": "Each term is a prime number plus 2 (2+2, 3+2, 5+2, 7+2, 11+2, 13+2). The next prime is 17, giving 17 + 2 = 19.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the missing number: 2, 6, 12, 20, 30, ?",
    "correct": "42",
    "distractors": [
      "38",
      "40",
      "44"
    ],
    "explanation": "Each term equals n(n + 1): 1×2, 2×3, 3×4, 4×5, 5×6. The next is 6×7 = 42.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "What is the next number? 4, 10, 28, 82, 244, ?",
    "correct": "730",
    "distractors": [
      "724",
      "728",
      "732"
    ],
    "explanation": "Each term is multiplied by 3 and reduced by 2. 244 × 3 − 2 = 730.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Which number completes the series? 3, 6, 10, 20, 24, 48, ?",
    "correct": "52",
    "distractors": [
      "50",
      "56",
      "96"
    ],
    "explanation": "Operations alternate between ×2 and +4 (3, 6, 10, 20, 24, 48). Next is +4: 48 + 4 = 52.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the next term: 2, 9, 28, 65, 126, ?",
    "correct": "217",
    "distractors": [
      "197",
      "215",
      "226"
    ],
    "explanation": "Each term is n³ + 1 for n = 1, 2, 3, 4, 5. For n = 6, 6³ + 1 = 217.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "What comes next? 2, 2, 4, 12, 48, ?",
    "correct": "240",
    "distractors": [
      "192",
      "216",
      "288"
    ],
    "explanation": "Multipliers increase by 1 each step (×1, ×2, ×3, ×4). Next is ×5: 48 × 5 = 240.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Identify the next number: 2.5, 4, 6, 8.5, 11.5, ?",
    "correct": "15",
    "distractors": [
      "14",
      "14.5",
      "15.5"
    ],
    "explanation": "The differences increase by 0.5 each step (+1.5, +2, +2.5, +3). Adding 3.5 to 11.5 gives 15.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the next term: 100, 99, 95, 86, 70, ?",
    "correct": "45",
    "distractors": [
      "40",
      "42",
      "48"
    ],
    "explanation": "Consecutive squares are subtracted (−1, −4, −9, −16). Next is −25: 70 − 25 = 45.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "What completes the sequence? 2, 3, 6, 10, 17, 28, ?",
    "correct": "46",
    "distractors": [
      "65",
      "66",
      "68"
    ],
    "explanation": "Each term after the second is the sum of the previous two terms plus 1. 17 + 28 + 1 = 46.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the missing number: 10, 7, 14, 11, 22, 19, ?",
    "correct": "38",
    "distractors": [
      "33",
      "39",
      "44"
    ],
    "explanation": "The steps alternate between −3 and ×2 (10, 7, 14, 11, 22, 19). Next is ×2: 19 × 2 = 38.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "Which number follows? 1, 2, 5, 12, 27, ?",
    "correct": "58",
    "distractors": [
      "54",
      "56",
      "60"
    ],
    "explanation": "Each term follows 2ⁿ − n for n = 1, 2, 3, 4, 5. For n = 6, 2⁶ − 6 = 64 − 6 = 58.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 2,
    "optionType": "text",
    "question": "What comes next? 1, 1, 4, 8, 9, 27, 16, ?",
    "correct": "64",
    "distractors": [
      "25",
      "36",
      "49"
    ],
    "explanation": "Odd positions are squares (1², 2², 3², 4²) and even positions are cubes (1³, 2³, 3³). The 8th term is 4³ = 64.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the next number: 2, 10, 30, 68, 130, ?",
    "correct": "222",
    "distractors": [
      "216",
      "220",
      "228"
    ],
    "explanation": "Each term equals n³ + n (1³+1, 2³+2, 3³+3, 4³+4, 5³+5). For n = 6, 6³ + 6 = 222.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "What comes next? 1, 4, 15, 64, 325, ?",
    "correct": "1956",
    "distractors": [
      "840",
      "846",
      "852"
    ],
    "explanation": "Rule: multiply the previous term by n and add n (×2+2, ×3+3, ×4+4, ×5+5). Next is ×6+6: 325 × 6 + 6 = 1956.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Identify the next term: 6, 15, 35, 77, 143, ?",
    "correct": "221",
    "distractors": [
      "195",
      "209",
      "247"
    ],
    "explanation": "Each term is the product of two consecutive prime numbers: 2×3, 3×5, 5×7, 7×11, 11×13. Next is 13×17 = 221.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the missing number: 1, 2, 3, 7, 22, ?",
    "correct": "155",
    "distractors": [
      "147",
      "153",
      "156"
    ],
    "explanation": "Each term from the third onward is the product of the two previous terms plus 1. 7 × 22 + 1 = 155.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Which number completes the sequence? 2, 5, 14, 29, 86, ?",
    "correct": "173",
    "distractors": [
      "164",
      "166",
      "248"
    ],
    "explanation": "Operations alternate between ×2 + 1 and ×3 − 1. Next is ×2 + 1: 86 × 2 + 1 = 173.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the next number: 12, 14, 18, 26, 38, ?",
    "correct": "62",
    "distractors": [
      "54",
      "58",
      "64"
    ],
    "explanation": "Add the product of a number's digits to itself: 12+(1×2)=14, 14+(1×4)=18, 18+(1×8)=26, 26+(2×6)=38, 38+(3×8)=62.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "What comes next? 0, 1, 5, 23, 119, ?",
    "correct": "719",
    "distractors": [
      "599",
      "720",
      "721"
    ],
    "explanation": "Each term is n! − 1 for n = 1, 2, 3, 4, 5. For n = 6, 6! − 1 = 720 − 1 = 719.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Identify the next term: 3, 5, 13, 49, 241, ?",
    "correct": "1441",
    "distractors": [
      "1960",
      "1965",
      "1975"
    ],
    "explanation": "The pattern is ×2−1, ×3−2, ×4−3, ×5−4. Next is ×6−5: 241 × 6 − 5 = 1441.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the next number: 3, 5, 10, 11, 19, 23, 30, ?",
    "correct": "47",
    "distractors": [
      "43",
      "45",
      "49"
    ],
    "explanation": "Odd positions add 7, 9, 11 (3, 10, 19, 30). Even positions follow ×2 + 1 (5, 11, 23). Next even term: 23 × 2 + 1 = 47.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Complete the sequence: 0, 4, 18, 48, 100, ?",
    "correct": "180",
    "distractors": [
      "162",
      "172",
      "196"
    ],
    "explanation": "Each term equals n³ − n² = n²(n − 1) for n = 1..5. For n = 6, 216 − 36 = 180.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "What is the next number? 4, 5, 6, 8, 11, 16, ?",
    "correct": "24",
    "distractors": [
      "22",
      "23",
      "25"
    ],
    "explanation": "The differences between consecutive terms form the Fibonacci sequence: +1, +1, +2, +3, +5. Next difference is +8: 16 + 8 = 24.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Which number completes the series? 11, 4, 16, 49, 169, ?",
    "correct": "256",
    "distractors": [
      "196",
      "225",
      "289"
    ],
    "explanation": "Each term after the first is the square of the sum of the digits of the previous term: (1+1)²=4, 4²=16, (1+6)²=49, (4+9)²=169, (1+6+9)²=16²=256.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the next term: 64, 32, 48, 24, 36, 18, ?",
    "correct": "27",
    "distractors": [
      "9",
      "24",
      "30"
    ],
    "explanation": "Operations alternate between ÷2 and ×1.5 (or ×3/2). Since 36 ÷ 2 = 18, the next term is 18 × 1.5 = 27.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "What comes next? 3, 8, 17, 32, 57, ?",
    "correct": "100",
    "distractors": [
      "96",
      "98",
      "104"
    ],
    "explanation": "Each term follows 2ⁿ + n² for n = 1, 2, 3, 4, 5. For n = 6, 2⁶ + 6² = 64 + 36 = 100.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 3,
    "optionType": "text",
    "question": "Identify the next number: 20, 22, 19, 24, 17, 28, ?",
    "correct": "15",
    "distractors": [
      "13",
      "17",
      "41"
    ],
    "explanation": "Consecutive prime numbers are added and subtracted alternately: +2, −3, +5, −7, +11. Next is −13: 28 − 13 = 15.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the next number: 1, 2, 5, 12, 29, 70, ?",
    "correct": "169",
    "distractors": [
      "140",
      "159",
      "179"
    ],
    "explanation": "Each term equals twice the previous term plus the term before that (aₙ = 2aₙ₋₁ + aₙ₋₂). 2×70 + 29 = 169.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "What comes next? 14, 46, 69, 101, 106, ?",
    "correct": "606",
    "distractors": [
      "111",
      "506",
      "611"
    ],
    "explanation": "Reverse the digits of each term and add 5: 14→41+5=46, 46→64+5=69, 69→96+5=101, 101→101+5=106, 106→601+5=606.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Identify the next term in this prime-based series: 3, 5, 11, 17, 31, ?",
    "correct": "41",
    "distractors": [
      "37",
      "43",
      "47"
    ],
    "explanation": "These are the super-primes (primes at prime positions): 2nd prime=3, 3rd=5, 5th=11, 7th=17, 11th=31. Next is the 13th prime, 41.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the missing number: 3, 7, 16, 41, 90, ?",
    "correct": "211",
    "distractors": [
      "171",
      "190",
      "219"
    ],
    "explanation": "The differences are the squares of consecutive primes (+2², +3², +5², +7²). Next difference is +11² = +121: 90 + 121 = 211.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "What is the next number? 2, 3, 7, 46, ?",
    "correct": "2109",
    "distractors": [
      "2099",
      "2116",
      "2123"
    ],
    "explanation": "Each term from the third onward equals the square of the previous term minus the term before it: 3²−2=7, 7²−3=46, 46²−7=2109.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Which number completes the pattern? 1, 2, 3, 4, 8, 12, 9, 18, ?",
    "correct": "27",
    "distractors": [
      "24",
      "28",
      "36"
    ],
    "explanation": "Read in triplets (n², 2n², 3n²): (1, 2, 3), (4, 8, 12), (9, 18, 27). The missing term is 3 × 9 = 27.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the next term: 0, 12, 72, 240, 600, ?",
    "correct": "1260",
    "distractors": [
      "1200",
      "1224",
      "1296"
    ],
    "explanation": "Each term equals n⁴ − n² = n²(n² − 1) for n = 1..5. For n = 6, 1296 − 36 = 1260.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "What comes next? 1, 5, 11, 25, 71, ?",
    "correct": "145",
    "distractors": [
      "142",
      "209",
      "213"
    ],
    "explanation": "Operations alternate between ×2 + 3 and ×3 − 4 (1, 5, 11, 25, 71). Next is ×2 + 3: 71 × 2 + 3 = 145.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Identify the next number: 3, 5, 11, 29, 83, ?",
    "correct": "245",
    "distractors": [
      "235",
      "243",
      "251"
    ],
    "explanation": "The differences triple each step (+2, +6, +18, +54). Next difference is +162: 83 + 162 = 245.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the next number in this mathematical sequence: 1, 1, 2, 5, 14, 42, ?",
    "correct": "132",
    "distractors": [
      "120",
      "126",
      "144"
    ],
    "explanation": "These are the Catalan numbers: Cₙ = (2n)! / ((n+1)! n!). After C₅ = 42 comes C₆ = 132.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "What is the missing term? 1, 2, 5, 18, 85, ?",
    "correct": "492",
    "distractors": [
      "486",
      "504",
      "510"
    ],
    "explanation": "Rule: aₙ = n·aₙ₋₁ − aₙ₋₂ (3×2−1=5, 4×5−2=18, 5×18−5=85). Next: 6×85 − 18 = 492.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the next number: 7, 8, 10, 16, 40, ?",
    "correct": "160",
    "distractors": [
      "136",
      "154",
      "184"
    ],
    "explanation": "The differences are consecutive factorials (+1!, +2!, +3!, +4! = +1, +2, +6, +24). Next is +5! = +120: 40 + 120 = 160.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "What comes next? 2, 3, 6, 9, 36, 41, ?",
    "correct": "246",
    "distractors": [
      "47",
      "205",
      "252"
    ],
    "explanation": "Operations alternate + and × with consecutive integers: +1, ×2, +3, ×4, +5. Next is ×6: 41 × 6 = 246.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Complete the sequence: 1, 1, 2, 4, 7, 13, 24, ?",
    "correct": "44",
    "distractors": [
      "42",
      "46",
      "48"
    ],
    "explanation": "Each term from the fourth onward is the sum of the previous three terms. 7 + 13 + 24 = 44.",
    "diagram": null
  },
  {
    "category": "Number Series",
    "difficulty": 4,
    "optionType": "text",
    "question": "Which number completes this digit-transformation sequence? 77, 49, 36, 18, ?",
    "correct": "8",
    "distractors": [
      "6",
      "9",
      "12"
    ],
    "explanation": "Each term is the product of the digits of the previous term: 7×7=49, 4×9=36, 3×6=18, 1×8=8.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "All oaks are trees. All trees need sunlight. Which conclusion must be true?",
    "correct": "All oaks need sunlight.",
    "distractors": [
      "All things needing sunlight are oaks.",
      "Some oaks do not need sunlight.",
      "Only oaks are trees."
    ],
    "explanation": "Since oaks are a subset of trees and all trees need sunlight, every oak must need sunlight.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "No reptiles are mammals. All snakes are reptiles. Which statement is necessarily true?",
    "correct": "No snakes are mammals.",
    "distractors": [
      "All reptiles are snakes.",
      "Some mammals are snakes.",
      "No mammals are vertebrates."
    ],
    "explanation": "Snakes belong entirely to reptiles, and reptiles share no members with mammals, so no snakes are mammals.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Amina is taller than Bilal. Bilal is taller than Tariq. Daniyal is taller than Amina. Who is the shortest?",
    "correct": "Tariq",
    "distractors": [
      "Bilal",
      "Amina",
      "Daniyal"
    ],
    "explanation": "From tallest to shortest: Daniyal > Amina > Bilal > Tariq. Thus Tariq is the shortest.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Pointing to a photograph, Ali says, 'This man is the only son of my father's father.' Who is the man in the photograph?",
    "correct": "Ali's father",
    "distractors": [
      "Ali's brother",
      "Ali's uncle",
      "Ali himself"
    ],
    "explanation": "Ali's father's father is Ali's paternal grandfather, whose only son is Ali's father.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If you face North, turn 90° clockwise, and then turn 180°, which direction are you facing now?",
    "correct": "West",
    "distractors": [
      "East",
      "South",
      "North"
    ],
    "explanation": "North + 90° clockwise = East. Turning 180° from East faces West.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If January 1 of a non-leap year is a Monday, what day of the week is January 22 of the same year?",
    "correct": "Monday",
    "distractors": [
      "Sunday",
      "Tuesday",
      "Wednesday"
    ],
    "explanation": "22 − 1 = 21 days later, which is exactly 3 full weeks, so it falls on Monday again.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "In a line of 19 people, Zara is 7th from the front. What is her position from the back?",
    "correct": "13th",
    "distractors": [
      "12th",
      "14th",
      "11th"
    ],
    "explanation": "Position from the back = 19 − 7 + 1 = 13th.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If the alarm sounds, the gate locks. The gate is not locked. What can be concluded with certainty?",
    "correct": "The alarm did not sound.",
    "distractors": [
      "The alarm sounded.",
      "The gate is broken.",
      "Someone opened the gate."
    ],
    "explanation": "By modus tollens (contrapositive), if the gate is not locked, the alarm could not have sounded.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Five books—Math, History, Art, Physics, and Biology—are stacked. Art is on top of Biology, and Physics is directly below Biology. Math is at the very bottom. History is above Art. Which book is in the middle (3rd from top)?",
    "correct": "Biology",
    "distractors": [
      "Art",
      "Physics",
      "History"
    ],
    "explanation": "From top to bottom: History, Art, Biology, Physics, Math. The 3rd book from the top is Biology.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "In a code, each letter is shifted forward by 1 in the alphabet (A→B, B→C, ..., Z→A). How is 'PLAN' written?",
    "correct": "QMBO",
    "distractors": [
      "OKZM",
      "QMBP",
      "RNCP"
    ],
    "explanation": "Shifting each letter by +1: P→Q, L→M, A→B, N→O gives QMBO.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Every student in the Robotics Club also joined the Coding Club. Farhan is in the Coding Club, but not in the Math Club. Which statement MUST be true?",
    "correct": "Farhan is in the Coding Club.",
    "distractors": [
      "Farhan is in the Robotics Club.",
      "Farhan is not in the Robotics Club.",
      "No Math Club member is in the Robotics Club."
    ],
    "explanation": "We are explicitly told Farhan is in the Coding Club; whether he is in the Robotics Club cannot be concluded from being in the Coding Club alone.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Raza walks 4 km East, turns left and walks 3 km, then turns left again and walks 4 km. How far is he from his starting point?",
    "correct": "3 km",
    "distractors": [
      "4 km",
      "5 km",
      "11 km"
    ],
    "explanation": "Walking 4 km East, 3 km North, and 4 km West leaves him 3 km due North of his starting point.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Four friends sit in a row facing North: Sara is to the immediate left of Omar. Hiba is at the far right. Bilal is to the left of Sara. Who sits second from the left?",
    "correct": "Sara",
    "distractors": [
      "Bilal",
      "Omar",
      "Hiba"
    ],
    "explanation": "From left to right: Bilal, Sara, Omar, Hiba. Second from the left is Sara.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Some musicians are painters. All painters are creative. Which conclusion MUST follow?",
    "correct": "Some musicians are creative.",
    "distractors": [
      "All musicians are creative.",
      "All creative people are musicians.",
      "No musicians are painters."
    ],
    "explanation": "The musicians who are painters must also be creative because all painters are creative.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A password must contain a vowel and a digit. Which of the following satisfies the rule?",
    "correct": "K9E2",
    "distractors": [
      "B7C4",
      "AEIO",
      "3579"
    ],
    "explanation": "K9E2 contains a vowel (E) and digits (9, 2), whereas the others lack either a vowel or a digit.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "If the server overheats, the cooling fan activates. If the cooling fan activates, the status LED turns blue. The status LED is red, not blue. What follows?",
    "correct": "The server did not overheat.",
    "distractors": [
      "The cooling fan activated.",
      "The server overheated, but the LED failed.",
      "The cooling fan is always on."
    ],
    "explanation": "LED not blue → cooling fan did not activate → server did not overheat (contrapositive chain).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Six people (A, B, C, D, E, F) sit around a circular table facing inward. A is opposite D. B is immediately to A's right. C is opposite B. E is immediately to D's right. Who is immediately to C's left?",
    "correct": "D",
    "distractors": [
      "A",
      "E",
      "F"
    ],
    "explanation": "Place A at 6 o'clock, D at 12 o'clock. B is at 5 o'clock (A's right), so C is at 11 o'clock (opposite B). Facing inward at 11 o'clock, C's left is 12 o'clock, which is D.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Three boxes are labeled 'Apples', 'Oranges', and 'Mixed'. Every label is wrong. You pick one fruit from the box labeled 'Mixed' and get an apple. What is inside the box labeled 'Oranges'?",
    "correct": "Mixed",
    "distractors": [
      "Apples",
      "Oranges",
      "Cannot be determined"
    ],
    "explanation": "Since 'Mixed' has a wrong label and gave an apple, it must be 'Apples'. The box labeled 'Oranges' cannot be Oranges or Apples, so it must be 'Mixed'.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Three friends—Kiran, Laila, and Mona—have different professions: doctor, lawyer, engineer. Kiran is not the doctor. Laila is not the lawyer. The engineer is older than Laila. Who is the lawyer?",
    "correct": "Kiran",
    "distractors": [
      "Laila",
      "Mona",
      "Cannot be determined"
    ],
    "explanation": "Laila is neither lawyer nor engineer (engineer is older than Laila), so Laila is the doctor. Kiran is not the doctor, and Laila already is, so Kiran must be the lawyer (Mona is the engineer).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Among three speakers, one always tells the truth and two always lie. A says: 'B is the truth-teller.' B says: 'I am not the truth-teller.' C says: 'A is lying.' Who is the truth-teller?",
    "correct": "C",
    "distractors": [
      "A",
      "B",
      "None of them"
    ],
    "explanation": "The truth-teller cannot say 'I am not the truth-teller', so B lies. Thus A's claim that B tells the truth is a lie. Therefore C's statement ('A is lying') is true, making C the truth-teller.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a class of 38 students, Saad ranks 14th from the top and Usman ranks 18th from the bottom. How many students rank strictly between Saad and Usman?",
    "correct": "6",
    "distractors": [
      "5",
      "7",
      "8"
    ],
    "explanation": "Usman's rank from the top = 38 − 18 + 1 = 21st. Students strictly between 14th and 21st = 21 − 14 − 1 = 6.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A is the mother of B. C is the brother of A. D is the father of C. E is the sister of D. How is B related to D?",
    "correct": "Grandchild",
    "distractors": [
      "Nephew or niece",
      "Child",
      "Cousin"
    ],
    "explanation": "D is C's father and C is A's brother, so D is A's father. Since A is B's mother, D is B's maternal grandfather, making B D's grandchild.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a certain cipher, 'BRIDGE' is encoded as 'DTKFIG'. Using the same rule, how is 'CASTLE' encoded?",
    "correct": "ECUVNG",
    "distractors": [
      "DBUVMF",
      "ECUVMG",
      "FDVWOH"
    ],
    "explanation": "Each letter is shifted forward by 2 positions: B→D, R→T, I→K, D→F, G→I, E→G. Applying +2 to CASTLE gives C→E, A→C, S→U, T→V, L→N, E→G (ECUVNG).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "No poets are accountants. Some teachers are poets. Which conclusion MUST be true?",
    "correct": "Some teachers are not accountants.",
    "distractors": [
      "No teachers are accountants.",
      "All teachers are poets.",
      "Some accountants are poets."
    ],
    "explanation": "The teachers who are poets cannot be accountants (since no poets are accountants), so at least some teachers are not accountants.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Four tasks P, Q, R, S must be done one at a time. Q must happen before R. S must happen immediately after P. R cannot be last. Which task MUST be last?",
    "correct": "S",
    "distractors": [
      "P",
      "Q",
      "R"
    ],
    "explanation": "S immediately follows P (PS). Since R cannot be last and Q is before R, the last task must be P or S; since S follows P, S must be last (e.g., Q, R, P, S).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "You have two hourglasses: a 4-minute glass and a 7-minute glass. What is the shortest time in which you can measure exactly 9 minutes?",
    "correct": "9 minutes",
    "distractors": [
      "11 minutes",
      "13 minutes",
      "14 minutes"
    ],
    "explanation": "Start both at t=0. At t=4, flip 4-min. At t=7, flip 7-min. At t=8 (4-min ends), flip 7-min immediately—it has 1 minute of sand in the bottom, so it finishes at t=9.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Five runners finish a race with no ties. Ali beats Babar. Hamza beats Daniyal but loses to Babar. Ehsan finishes between Ali and Babar. Who finishes 3rd?",
    "correct": "Babar",
    "distractors": [
      "Ehsan",
      "Hamza",
      "Ali"
    ],
    "explanation": "Order from 1st to 5th: Ali > Ehsan > Babar > Hamza > Daniyal. The 3rd-place finisher is Babar.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A statement reads: 'Only members with a badge may enter the lab.' Which of the following is logically equivalent?",
    "correct": "If someone enters the lab, they are a member with a badge.",
    "distractors": [
      "If someone has a badge, they must enter the lab.",
      "All members have a badge.",
      "No one with a badge can stay outside."
    ],
    "explanation": "'Only P may Q' means 'If Q then P'. Thus entering the lab implies being a member with a badge.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a family of 6, there are two married couples. P is the father of Q and R. S is the mother of T. Q is married to S. How is T related to P?",
    "correct": "Grandchild",
    "distractors": [
      "Child",
      "Sibling",
      "Niece or nephew"
    ],
    "explanation": "P is Q's father, and Q is married to S who is T's mother. Thus Q and S are T's parents, making T the grandchild of P.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A clock is set right at 8:00 AM. It gains 5 minutes every hour. What will the clock show when the true time is 2:00 PM the same day?",
    "correct": "2:30 PM",
    "distractors": [
      "2:25 PM",
      "2:35 PM",
      "1:30 PM"
    ],
    "explanation": "From 8:00 AM to 2:00 PM is 6 true hours. Gaining 5 minutes per hour adds 30 minutes, so the clock shows 2:30 PM.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Four houses in a row (1 to 4, left to right) are painted Red, Blue, Green, Yellow. The Red house is immediately left of the Blue house. The Green house is not at either end. The Yellow house is to the left of the Green house. Which house is #4?",
    "correct": "Blue",
    "distractors": [
      "Red",
      "Green",
      "Yellow"
    ],
    "explanation": "Yellow is left of Green, and Green is 2 or 3. If Green=2, Yellow=1, leaving 3-4 for Red-Blue. If Green=3, Yellow is 1 or 2, leaving no two adjacent spots for Red-Blue! Thus order is Yellow(1), Green(2), Red(3), Blue(4). House #4 is Blue.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "On an island of Knights (always tell the truth) and Knaves (always lie), you meet A, B, and C. A says: 'All of us are Knaves.' B says: 'Exactly one of us is a Knight.' Which of the following is true?",
    "correct": "A is a Knave, B is a Knight, C is a Knave.",
    "distractors": [
      "A is a Knight, B is a Knave, C is a Knave.",
      "A is a Knave, B is a Knave, C is a Knight.",
      "All three are Knaves."
    ],
    "explanation": "A cannot be a Knight (a Knight wouldn't call himself a Knave), so A is a Knave. If B were a Knave, then neither A nor B is a Knight, so C would have to be a Knight—which would make 'Exactly one of us is a Knight' true, contradicting B being a Knave! Thus B is a Knight, and C must be a Knave.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Five speakers (P, Q, R, S, T) present 1st to 5th. R goes immediately after S. P goes before S. Q is 5th. T is not 4th. Who MUST present 4th?",
    "correct": "R",
    "distractors": [
      "S",
      "P",
      "T"
    ],
    "explanation": "Q=5, leaving slots 1–4 for P, S, R, T with P < S and S immediately before R. Since T≠4, R or S or P is 4th. Because S must be followed immediately by R, neither P nor S can be 4th. Thus R MUST be 4th.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "You have 8 identical-looking coins, one of which is slightly heavier than the others. Using a standard balance scale, what is the minimum number of weighings needed to guarantee finding the heavy coin?",
    "correct": "2",
    "distractors": [
      "3",
      "4",
      "1"
    ],
    "explanation": "Weigh 3 vs 3. If balanced, weigh the remaining 1 vs 1 (2nd weighing). If unbalanced, take the heavier 3 and weigh 1 vs 1 (2nd weighing).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Rule: 'The rocket launches ONLY IF wind speed is at most 30 knots AND visibility exceeds 5 km.' Which scenario violates this rule?",
    "correct": "Wind is 32 knots, visibility is 8 km, and the rocket launches.",
    "distractors": [
      "Wind is 20 knots, visibility is 8 km, and the launch is canceled.",
      "Wind is 35 knots, visibility is 3 km, and the launch is canceled.",
      "Wind is 25 knots, visibility is 6 km, and the rocket launches."
    ],
    "explanation": "'Launches ONLY IF C' means launching without C being true violates the rule. At 32 knots, the wind condition fails, yet the rocket launches.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a code, 'MANGO' = 50 and 'PEAR' = 40 (where A=1, B=2, ..., Z=26). What is 'GRAPE'?",
    "correct": "47",
    "distractors": [
      "45",
      "50",
      "52"
    ],
    "explanation": "Each word equals the sum of its letter positions: G(7) + R(18) + A(1) + P(16) + E(5) = 47.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Six people (A, B, C, D, E, F) sit in a row facing North. C is 4th from the left. D is to the immediate left of C. B is between C and E. A is at an extreme end and next to F. Who is at the far right?",
    "correct": "E",
    "distractors": [
      "B",
      "F",
      "A"
    ],
    "explanation": "C=4 and D=3. B is between C(4) and E, forcing B=5 and E=6. A at an end next to F gives A=1 and F=2. Thus E is at the far right.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "All X are Y. Some Y are not Z. No Z are W. Which statement MUST be true?",
    "correct": "None of the other three conclusions is guaranteed.",
    "distractors": [
      "Some X are not Z.",
      "No X are W.",
      "Some Y are W."
    ],
    "explanation": "Even though some Y are not Z, those Y might not be X; and X could overlap with W or Z. None of the specific claims is forced.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A detective knows: (1) If the window was forced, footprints are in the garden. (2) Either there are footprints in the garden OR the alarm was disabled from inside. (3) The alarm was NOT disabled from inside. What must be true?",
    "correct": "There are footprints in the garden.",
    "distractors": [
      "The window was forced.",
      "The window was not forced.",
      "The thief entered through the roof."
    ],
    "explanation": "From (2) and (3), footprints must be in the garden. However, (1) only says forced window → footprints, not the converse, so we cannot conclude whether the window was forced.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a round-robin tournament of 5 teams (each plays every other team once, no ties), Team A wins 4 games, Team B wins 3, Team C wins 2, and Team D wins 1. How many games does Team E win?",
    "correct": "0",
    "distractors": [
      "1",
      "2",
      "3"
    ],
    "explanation": "Total games = 5×4/2 = 10, so total wins = 10. 4 + 3 + 2 + 1 = 10, leaving 0 wins for Team E.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Three switches outside a closed room control three bulbs inside. You can flip switches as you like, then enter the room ONCE. How can you identify which switch controls which bulb?",
    "correct": "Turn Switch 1 on for 5 minutes, turn it off, turn Switch 2 on, then enter.",
    "distractors": [
      "Turn Switch 1 and Switch 2 on, then enter.",
      "Turn all three switches on for 5 minutes, then turn two off.",
      "It is impossible with only one entry."
    ],
    "explanation": "The lit bulb is Switch 2; the warm unlit bulb is Switch 1; the cool unlit bulb is Switch 3.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "P is Q's father. R is P's sister. S is R's mother. T is S's husband. U is T's only son. V is U's daughter. How is V related to Q?",
    "correct": "Sister",
    "distractors": [
      "Cousin",
      "Niece",
      "Aunt"
    ],
    "explanation": "Since R is P's sister and S & T are R's parents, P is T's son. Because U is T's ONLY son, U must be P. Thus V (U's daughter) and Q (P's child) are siblings, so V is Q's sister.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Four cards have a letter on one side and a number on the other. Showing: A, K, 4, 7. Rule to test: 'If a card has a vowel on one side, it has an even number on the other side.' Which two cards MUST you flip to test the rule?",
    "correct": "A and 7",
    "distractors": [
      "A and 4",
      "K and 4",
      "K and 7"
    ],
    "explanation": "To falsify 'Vowel → Even', you must check 'A' (could have an odd number) and '7' (an odd number that could have a vowel on the back). K and 4 cannot falsify the rule.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Five cities P, Q, R, S, T are connected by one-way flights: P→Q, Q→R, R→S, S→P, and Q→T. If you start at P and want to visit T without visiting any city twice, which route works?",
    "correct": "P → Q → T",
    "distractors": [
      "P → S → Q → T",
      "P → Q → R → T",
      "No such route exists"
    ],
    "explanation": "P→Q→T visits P, Q, T with no repeated city, whereas R has no direct flight to T and P has no flight to S.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A jar doubles its bacteria count every minute. It is completely full at 12:00 PM. At what time was it one-quarter (1/4) full?",
    "correct": "11:58 AM",
    "distractors": [
      "3:00 AM",
      "11:56 AM",
      "11:59 AM"
    ],
    "explanation": "At 11:59 AM it was 1/2 full; one minute earlier at 11:58 AM it was 1/4 full.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Three boxes contain: (1) two gold coins, (2) two silver coins, (3) one gold and one silver coin. You pick a box at random and draw one coin, which is gold. What is the probability that the OTHER coin in that same box is also gold?",
    "correct": "2/3",
    "distractors": [
      "1/2",
      "1/3",
      "3/4"
    ],
    "explanation": "Bertrand's box paradox: there are 3 equally likely gold coins you could have drawn. Two of them belong to the gold-gold box, so the probability the other coin is gold is 2/3.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Four suspects (A, B, C, D) are questioned. Exactly ONE is guilty, and ONLY the guilty person tells the truth. A: 'B is guilty.' B: 'C is innocent.' C: 'D is innocent.' D: 'A is guilty.' Who is guilty?",
    "correct": "C",
    "distractors": [
      "A",
      "B",
      "D"
    ],
    "explanation": "Test each suspect as the lone truth-teller: if C is guilty, A lies ('B is guilty'), B lies ('C is innocent'), C tells the truth ('D is innocent'), and D lies ('A is guilty'). No other suspect yields exactly one truth-teller.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "You have 12 identical-looking coins; one is counterfeit (either heavier or lighter, unknown which). Using a balance scale, what is the minimum number of weighings guaranteed to identify the counterfeit coin AND whether it is heavier or lighter?",
    "correct": "3",
    "distractors": [
      "2",
      "4",
      "5"
    ],
    "explanation": "Each weighing has 3 outcomes (left, right, balanced), so 3 weighings give 3³ = 27 outcomes—enough for the 24 possibilities (12 coins × 2 states). Weighing 4 vs 4 first solves it in 3 weighings.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Five people (A, B, C, D, E) sit around a circular table. A is not next to B or C. D is not next to C or E. Going clockwise, C sits immediately after E. Who sits directly between A and B?",
    "correct": "D",
    "distractors": [
      "E",
      "C",
      "No one (they are adjacent)"
    ],
    "explanation": "Fix A at position 1. Since A is not next to B or C, positions 2 and 5 must be D and E. Since C follows E clockwise, E must be at 2 and C at 3 (if E were at 5, C would be at 1). Thus D is at 5 and B is at 4. Going around: A(1)–E(2)–C(3)–B(4)–D(5), so D sits between A and B.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In formal logic, what is the negation of the statement: 'All programmers who drink coffee work late'?",
    "correct": "At least one programmer who drinks coffee does not work late.",
    "distractors": [
      "No programmers who drink coffee work late.",
      "All programmers who work late drink coffee.",
      "Some programmers who do not drink coffee work late."
    ],
    "explanation": "The negation of a universal statement ('All P are Q') is an existential counterexample ('At least one P is not Q').",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Three logicians walk into a cafe. The barista asks: 'Does everyone want coffee?' Logician 1 says: 'I don't know.' Logician 2 says: 'I don't know.' Logician 3 says: 'Yes!' What can you conclude?",
    "correct": "All three want coffee.",
    "distractors": [
      "Only Logician 3 wants coffee.",
      "Logicians 1 and 2 do not want coffee.",
      "Logician 1 wants coffee, but Logician 2 does not."
    ],
    "explanation": "If Logician 1 didn't want coffee, they would have answered 'No.' Saying 'I don't know' means 1 wants coffee. Same for 2. Knowing 1 and 2 want coffee, Logician 3 (who also wants coffee) can answer 'Yes!'",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "100 prisoners are lined up single-file, each wearing a red or blue hat (random, can't see own, can see everyone in front). From back to front, each states one color; if right, they survive. Using a parity strategy, what is the MAXIMUM number of prisoners guaranteed to survive?",
    "correct": "99",
    "distractors": [
      "50",
      "98",
      "100"
    ],
    "explanation": "The backmost prisoner counts the red hats ahead and says 'Red' if odd, 'Blue' if even (50% chance for themselves, but gives exact parity). Every subsequent prisoner deduces their own hat color from that parity and the hats ahead, guaranteeing 99 survivors.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A bridge can hold at most 2 people at once, and it is dark with 1 flashlight. Four people take 1, 2, 5, and 10 minutes to cross. A pair moves at the slower person's speed. What is the minimum total time for all four to cross?",
    "correct": "17 minutes",
    "distractors": [
      "19 minutes",
      "20 minutes",
      "21 minutes"
    ],
    "explanation": "1 & 2 cross (2m); 1 returns (1m); 5 & 10 cross (10m); 2 returns (2m); 1 & 2 cross (2m). Total = 2 + 1 + 10 + 2 + 2 = 17 minutes.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In a certain town, 100% of residents either always tell the truth (Knights) or always lie (Knaves). You ask X: 'Are you a Knight?' What will X answer?",
    "correct": "Yes, regardless of whether X is a Knight or a Knave.",
    "distractors": [
      "Yes if Knight, No if Knave.",
      "No, regardless of type.",
      "A Knave cannot answer."
    ],
    "explanation": "A Knight truthfully says 'Yes.' A Knave lies about being a Knight and therefore also says 'Yes.'",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Five teams play a single round-robin (10 games total). A win = 3 pts, draw = 1 pt, loss = 0 pts. Total points across all 5 teams is 27. How many games ended in a draw?",
    "correct": "3",
    "distractors": [
      "2",
      "4",
      "5"
    ],
    "explanation": "Each decisive game awards 3 points; each draw awards 2 points (1+1). Let d = draws: 3(10 − d) + 2d = 27 → 30 − d = 27 → d = 3.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Statement: 'If a number is divisible by 6, it is divisible by 3.' Which of the following is logically equivalent to this statement?",
    "correct": "If a number is not divisible by 3, it is not divisible by 6.",
    "distractors": [
      "If a number is divisible by 3, it is divisible by 6.",
      "If a number is not divisible by 6, it is not divisible by 3.",
      "A number is divisible by 6 if and only if it is divisible by 3."
    ],
    "explanation": "An implication (P → Q) is always logically equivalent to its contrapositive (¬Q → ¬P).",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Four keys fit four locked boxes (one-to-one). In the worst case, how many total key trials are needed to match every key to its box?",
    "correct": "6",
    "distractors": [
      "4",
      "8",
      "10"
    ],
    "explanation": "Box 1 needs at most 3 trials (if all 3 fail, the 4th key fits); Box 2 needs at most 2; Box 3 needs at most 1; Box 4 needs 0. Total = 3 + 2 + 1 + 0 = 6.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Two envelopes contain money, one with twice as much as the other. You pick one and see \\$100. If you only know the other envelope has either \\$50 or \\$200 with equal 1/2 probability, what is the expected value of switching?",
    "correct": "\\$125",
    "distractors": [
      "\\$100",
      "\\$150",
      "\\$112.50"
    ],
    "explanation": "Under the premise of equal 1/2 probability for \\$50 and \\$200, expected value = 0.5(50) + 0.5(200) = \\$125.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In a race of 6 horses (H1–H6), H2 finishes ahead of H5 and behind H1. H3 finishes immediately behind H6. H4 finishes last. H1 does not finish 1st. Which horse MUST finish 1st?",
    "correct": "H6",
    "distractors": [
      "H1",
      "H3",
      "H2"
    ],
    "explanation": "H4 = 6th. H1 < H2 < H5, and H1 ≠ 1st, so H1 is at earliest 2nd. H6-H3 is an adjacent pair; if H6 were not 1st, H1 would have to be 1st (impossible) or H5/H2 would be 1st (impossible since H1 < H2 < H5). Thus H6 = 1st, H3 = 2nd.",
    "diagram": null
  },
  {
    "category": "Logical Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A king wants to test 8 barrels of wine, one of which is poisoned (fatal after 24 hours). Using the minimum number of tasters, how many tasters are needed to identify the poisoned barrel in 24 hours?",
    "correct": "3",
    "distractors": [
      "4",
      "7",
      "8"
    ],
    "explanation": "Each taster has 2 states (lives/dies), so k tasters distinguish 2^k barrels. Since 2³ = 8, numbering barrels 000–111 in binary and assigning each bit to a taster identifies the barrel with 3 tasters.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "The arrow shown is rotated 90° clockwise. Which figure shows the result?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>"
    ],
    "explanation": "Rotating an upward-pointing arrow 90° clockwise makes it point right.",
    "diagram": "<svg width=\"248\" height=\"84\" viewBox=\"0 0 248 84\" role=\"img\" aria-label=\"Arrow rotated 90 degrees clockwise\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"44\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#334155\">+90° CW →</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which tile continues the rotation sequence?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>"
    ],
    "explanation": "The figure rotates 90° clockwise at each step (0°, 90°, 180°), so the 4th tile is rotated 270° clockwise.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Four-step rotation sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which figure is the exact mirror image across the vertical dashed line?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"58,16 34,16 34,32 48,32 48,60 58,60\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"52\" r=\"7\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"18,16 42,16 42,32 28,32 28,60 18,60\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"52\" r=\"7\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"18,60 42,60 42,44 28,44 28,16 18,16\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"7\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"58,60 34,60 34,44 48,44 48,16 58,16\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "A vertical mirror flips left and right while preserving top and bottom: the top arm points left and the red dot moves to the bottom-left.",
    "diagram": "<svg width=\"160\" height=\"88\" viewBox=\"0 0 160 88\" role=\"img\" aria-label=\"Vertical mirror reflection\"><rect x=\"4\" y=\"4\" width=\"152\" height=\"80\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><g transform=\"translate(4,6)\"><polygon points=\"18,16 42,16 42,32 28,32 28,60 18,60\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"52\" r=\"7\" fill=\"#dc2626\"/></g><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"120\" y=\"52\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which figure is the odd one out?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 58.9,31.4 51.2,56.7 24.8,56.7 17.1,31.4\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "Triangle, square, and pentagon are straight-sided polygons; the circle has a curved boundary with no vertices.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which tile completes the sequence?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"47\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"47\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"47\" r=\"3.5\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "Each square adds 1 dot (1, 2, 3 → 4) while the fill alternates blue, white, blue → white.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Dot sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "A square sheet of paper is folded in half from left to right and a circular hole is punched as shown. What does it look like when unfolded?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"38\" r=\"5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"38\" r=\"5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"38\" r=\"5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"26\" r=\"5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"50\" r=\"5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"26\" r=\"5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"50\" r=\"5\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "Unfolding across the vertical centerline duplicates the hole symmetrically on the left and right halves.",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Square paper folded in half vertically with a hole punched\"><rect x=\"8\" y=\"8\" width=\"68\" height=\"68\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"42\" y1=\"6\" x2=\"42\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><rect x=\"42\" y=\"8\" width=\"34\" height=\"68\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"59\" cy=\"42\" r=\"6\" fill=\"#0f172a\"/><path d=\"M 18 42 Q 30 28 40 34\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" marker-end=\"url(#arr)\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which quadrant completes the circle in the bottom-right corner?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 58 20 A 38 38 0 0 1 20 58\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 20 20 A 38 38 0 0 1 58 58\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 20 58 A 38 38 0 0 1 58 20\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"20\" x2=\"58\" y2=\"58\" stroke=\"#1d4ed8\" stroke-width=\"4\"/></svg>"
    ],
    "explanation": "The bottom-right quadrant needs an arc curving outward toward the bottom-right, connecting the right midpoint to the bottom midpoint.",
    "diagram": "<svg width=\"92\" height=\"92\" viewBox=\"0 0 92 92\" role=\"img\" aria-label=\"2x2 circle missing bottom-right arc\"><rect x=\"4\" y=\"4\" width=\"84\" height=\"84\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"46\" y1=\"4\" x2=\"46\" y2=\"88\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><line x1=\"4\" y1=\"46\" x2=\"88\" y2=\"46\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><path d=\"M 46 18 A 28 28 0 0 0 18 46\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><path d=\"M 46 18 A 28 28 0 0 1 74 46\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><path d=\"M 18 46 A 28 28 0 0 0 46 74\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><text x=\"64\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "The first shape transforms into the second. Apply the same transformation to the third shape.",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,38 38,60 16,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "The transformation fills the white shape with solid blue while keeping the same shape.",
    "diagram": "<svg width=\"568\" height=\"84\" viewBox=\"0 0 568 84\" role=\"img\" aria-label=\"Shape fill analogy\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(246,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">::</text></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(406,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(486,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which diagram contains EXACTLY 4 triangles in total?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,16 34,34 10,34\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"56,16 66,34 42,34\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"20,44 34,62 10,62\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"56,44 66,62 42,62\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"44\" height=\"44\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"16\" y1=\"16\" x2=\"60\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,60 14,60\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"38\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "The correct tile shows 4 separate triangles (total 4). The others have 1, 2, and 3 triangles (2 small + 1 large) respectively.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which tile completes the 3×3 matrix?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "Row 3 contains triangles, and Column 3 uses dark blue fill, so the bottom-right cell is a dark blue triangle.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 shape and color matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"20\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"20\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"20\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"20.0\" width=\"36.0\" height=\"36.0\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"20.0\" width=\"36.0\" height=\"36.0\" rx=\"2\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"20.0\" width=\"36.0\" height=\"36.0\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,18 58,55.0 18,55.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,18 58,55.0 18,55.0\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "You are facing North as shown. If you turn 90° counter-clockwise (left), which arrow shows your new facing direction?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>"
    ],
    "explanation": "Turning 90° counter-clockwise from North (up) faces West (left).",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Compass pointing North\"><circle cx=\"42\" cy=\"42\" r=\"34\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"42\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">N</text><text x=\"42\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">S</text><text x=\"69\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">E</text><text x=\"15\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">W</text><g transform=\"translate(42,42)\"><polygon points=\"0,-16 7,4 0,0 -7,4\" fill=\"#dc2626\"/></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which tile continues the concentric pattern?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"26\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"33\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"26\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"33\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"12\" width=\"52\" height=\"52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "Each step adds one larger concentric circle, alternating black and blue strokes (so the 4th ring is blue).",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Concentric circles sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"26\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which figure does NOT have a vertical line of symmetry?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,38 38,60 16,38\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>"
    ],
    "explanation": "The triangle, diamond, and upward arrow are all symmetric across a vertical centerline, whereas the L-shaped flag is asymmetric.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "This cube net uses faces with 1 to 6 dots. Which face belongs in the '?' square?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"12\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"22\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"22\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"26\" cy=\"38\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"38\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"26\" cy=\"54\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"54\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"12\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"26\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"50\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"12\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"26\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"26\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"26\" cy=\"50\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"50\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"12\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"52\" cy=\"24\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"38\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"24\" cy=\"52\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"52\" cy=\"52\" r=\"4.5\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "The net already displays faces 1, 2, 3, 4, and 5, so the missing face is 6.",
    "diagram": "<svg width=\"84\" height=\"108\" viewBox=\"0 0 84 108\" role=\"img\" aria-label=\"Cube net with 1, 2, 3, 4, 5 dots and one missing face\"><rect x=\"30\" y=\"6\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"18\" r=\"3\" fill=\"#0f172a\"/><rect x=\"6\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"14\" cy=\"38\" r=\"2.5\" fill=\"#0f172a\"/><circle cx=\"22\" cy=\"46\" r=\"2.5\" fill=\"#0f172a\"/><rect x=\"30\" y=\"30\" width=\"24\" height=\"24\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"42\" y=\"47\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1d4ed8\">?</text><rect x=\"54\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"62\" cy=\"38\" r=\"2.5\" fill=\"#0f172a\"/><circle cx=\"70\" cy=\"46\" r=\"2.5\" fill=\"#0f172a\"/><circle cx=\"66\" cy=\"42\" r=\"2.5\" fill=\"#0f172a\"/><rect x=\"30\" y=\"54\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"37\" cy=\"61\" r=\"2.3\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"61\" r=\"2.3\" fill=\"#0f172a\"/><circle cx=\"37\" cy=\"71\" r=\"2.3\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"71\" r=\"2.3\" fill=\"#0f172a\"/><rect x=\"30\" y=\"78\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"37\" cy=\"85\" r=\"2.2\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"85\" r=\"2.2\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"90\" r=\"2.2\" fill=\"#0f172a\"/><circle cx=\"37\" cy=\"95\" r=\"2.2\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"95\" r=\"2.2\" fill=\"#0f172a\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 1,
    "optionType": "graphic",
    "question": "Which figure is the mirror reflection across the horizontal dashed line?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,20 58,20 38,56\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"30\" r=\"5\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,56 58,56 38,20\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"46\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,20 58,20 38,56\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"46\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,56 58,56 38,20\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"28\" r=\"5\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "Reflecting across a horizontal line flips top and bottom: the triangle points downward and the red dot sits closer to the top edge (the mirror line).",
    "diagram": "<svg width=\"88\" height=\"160\" viewBox=\"0 0 88 160\" role=\"img\" aria-label=\"Horizontal mirror reflection\"><rect x=\"4\" y=\"4\" width=\"80\" height=\"152\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><g transform=\"translate(6,4)\"><polygon points=\"20,56 58,56 38,20\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"46\" r=\"5\" fill=\"#dc2626\"/></g><line x1=\"10\" y1=\"80\" x2=\"78\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"44\" y=\"125\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Each move right or down rotates the arrow 90° clockwise and cycles the red dot count (1→2→3→1). Which tile completes the matrix?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"34\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "From top-left (0°, 1 dot), moving 2 right and 2 down gives 4 steps: 4 × 90° = 360° (pointing up, 0°), and dot count 1→2→3→1→2 dots.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 arrow rotation and dot matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"34\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"34\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"25\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"34\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><circle cx=\"16\" cy=\"60\" r=\"3\" fill=\"#dc2626\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Three of these tiles show the same shape rotated in 2D. Which tile is a mirror-flipped odd one out?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>"
    ],
    "explanation": "Rotating the L-flag keeps the top bar extending clockwise from the vertical stem; only the mirror-flipped tile reverses that handedness.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "A square sheet is folded in half vertically, then in half horizontally into the top-right quarter, and a hole is punched near the outer corner. Which shows the unfolded sheet?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"54\" cy=\"22\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"22\" cy=\"54\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"54\" cy=\"54\" r=\"4\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"44\" cy=\"32\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"32\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"44\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"54\" cy=\"54\" r=\"4\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"54\" cy=\"22\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"54\" cy=\"54\" r=\"4\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "Unfolding twice reflects the outer-corner hole across both centerlines, placing one hole near each of the four outer corners.",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Square folded into quarters with hole near outer corner\"><rect x=\"8\" y=\"8\" width=\"68\" height=\"68\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"42\" y1=\"6\" x2=\"42\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><line x1=\"6\" y1=\"42\" x2=\"78\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><rect x=\"42\" y=\"8\" width=\"34\" height=\"34\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"20\" r=\"5\" fill=\"#0f172a\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Apply the same transformation from the first pair to the third figure.",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,38 38,62 14,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,28 48,46.5 28,46.5\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,38 38,62 14,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,28 48,46.5 28,46.5\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,28 48,38 38,48 28,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,28 48,46.5 28,46.5\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "The outer and inner shapes swap positions while keeping their original colors (white outer, blue inner): white outer diamond with blue inner triangle.",
    "diagram": "<svg width=\"568\" height=\"84\" viewBox=\"0 0 568 84\" role=\"img\" aria-label=\"Outer-inner swap analogy\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><rect x=\"28.1\" y=\"28.1\" width=\"19.8\" height=\"19.8\" rx=\"2\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(246,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">::</text></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,28 48,38 38,48 28,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(406,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(486,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Which tile continues the sequence?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"-5\" y=\"-27\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"-22\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(135)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"-5\" y=\"-27\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(225)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"-5\" y=\"-27\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></svg>"
    ],
    "explanation": "The hand rotates 45° clockwise each step (0°, 45°, 90°, 135° → 180°) and the tip alternates circle, square, circle, square → square.",
    "diagram": "<svg width=\"408\" height=\"84\" viewBox=\"0 0 408 84\" role=\"img\" aria-label=\"45-degree clock hand sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"-22\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"-5\" y=\"-27\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"-22\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(135)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-22\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"-5\" y=\"-27\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Which tile completes the symmetric pattern in the bottom-right quadrant?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"12\" y1=\"12\" x2=\"64\" y2=\"64\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><circle cx=\"54\" cy=\"54\" r=\"5\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"64\" y1=\"12\" x2=\"12\" y2=\"64\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><circle cx=\"54\" cy=\"54\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"12\" y1=\"12\" x2=\"64\" y2=\"64\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><circle cx=\"22\" cy=\"22\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"12\" y1=\"12\" x2=\"64\" y2=\"64\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><circle cx=\"54\" cy=\"22\" r=\"5\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "The diagonal runs from the center (top-left of this quadrant) to the outer bottom-right corner, with a red dot near the outer corner.",
    "diagram": "<svg width=\"92\" height=\"92\" viewBox=\"0 0 92 92\" role=\"img\" aria-label=\"Symmetric X pattern missing bottom-right\"><rect x=\"4\" y=\"4\" width=\"84\" height=\"84\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"46\" y1=\"4\" x2=\"46\" y2=\"88\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><line x1=\"4\" y1=\"46\" x2=\"88\" y2=\"46\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><line x1=\"4\" y1=\"4\" x2=\"46\" y2=\"46\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><line x1=\"88\" y1=\"4\" x2=\"46\" y2=\"46\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><line x1=\"4\" y1=\"88\" x2=\"46\" y2=\"46\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"76\" cy=\"16\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"16\" cy=\"76\" r=\"4\" fill=\"#dc2626\"/><text x=\"66\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "In which diagram is EXACTLY half (50%) of the square shaded blue?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,14 62,14 62,62\" fill=\"#1d4ed8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"14\" y=\"14\" width=\"24\" height=\"24\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"14\" y=\"14\" width=\"16\" height=\"48\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"38\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\"/></svg>"
    ],
    "explanation": "A single diagonal splits the square into two congruent right triangles, so shading one triangle covers exactly 50% of the square.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Which 3D cube can be folded from the given net?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"47\" r=\"5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"47\" r=\"5\" fill=\"#0f172a\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"46\" y=\"42\" width=\"9\" height=\"9\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "In the net, Blue is opposite Yellow, Red is opposite Red, and Circle is opposite Square. Only the valid cube shows one face from each opposite pair (Blue, Red, and Circle) meeting at a corner.",
    "diagram": "<svg width=\"84\" height=\"108\" viewBox=\"0 0 84 108\" role=\"img\" aria-label=\"Cube net with colored and patterned faces\"><rect x=\"30\" y=\"6\" width=\"24\" height=\"24\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"6\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"18\" cy=\"42\" r=\"5\" fill=\"#0f172a\"/><rect x=\"30\" y=\"30\" width=\"24\" height=\"24\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"54\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"61\" y=\"37\" width=\"10\" height=\"10\" fill=\"#0f172a\"/><rect x=\"30\" y=\"54\" width=\"24\" height=\"24\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"78\" width=\"24\" height=\"24\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Following the path from the green start dot to the red end dot, which arrow shows the direction of the final segment?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></g></svg>"
    ],
    "explanation": "The path goes up, turns right, and then turns upward to reach the red dot, so the final segment points North (up).",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Grid path from green dot to red dot\"><rect x=\"6\" y=\"6\" width=\"72\" height=\"72\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"6\" x2=\"30\" y2=\"78\" stroke=\"#cbd5e1\"/><line x1=\"54\" y1=\"6\" x2=\"54\" y2=\"78\" stroke=\"#cbd5e1\"/><line x1=\"6\" y1=\"30\" x2=\"78\" y2=\"30\" stroke=\"#cbd5e1\"/><line x1=\"6\" y1=\"54\" x2=\"78\" y2=\"54\" stroke=\"#cbd5e1\"/><polyline points=\"18,66 18,42 42,42 42,18\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"66\" r=\"4\" fill=\"#16a34a\"/><circle cx=\"42\" cy=\"18\" r=\"4\" fill=\"#dc2626\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "In each row, the third tile combines all line segments from the first two tiles. Which tile completes Row 3?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>"
    ],
    "explanation": "Row 3 combines horizontal (Left + Right) with vertical (Top + Bottom), producing all four segments (a full plus sign).",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 line overlay matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Which tile shows the mirror reflection across the vertical dashed line?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"18\" width=\"12\" height=\"40\" fill=\"#0f172a\"/><polygon points=\"48,18 20,30 48,42\" fill=\"#1d4ed8\"/><circle cx=\"28\" cy=\"52\" r=\"6\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"18\" width=\"12\" height=\"40\" fill=\"#0f172a\"/><polygon points=\"28,18 56,30 28,42\" fill=\"#1d4ed8\"/><circle cx=\"48\" cy=\"52\" r=\"6\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"18\" width=\"12\" height=\"40\" fill=\"#0f172a\"/><polygon points=\"48,34 20,46 48,58\" fill=\"#1d4ed8\"/><circle cx=\"28\" cy=\"24\" r=\"6\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"18\" width=\"12\" height=\"40\" fill=\"#0f172a\"/><polygon points=\"28,34 56,46 28,58\" fill=\"#1d4ed8\"/><circle cx=\"48\" cy=\"24\" r=\"6\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "Across a vertical mirror, the dark bar moves to the right, the blue pennant points left at the top, and the red dot stays at the bottom-left.",
    "diagram": "<svg width=\"160\" height=\"88\" viewBox=\"0 0 160 88\" role=\"img\" aria-label=\"Vertical mirror of flag and circle\"><rect x=\"4\" y=\"4\" width=\"152\" height=\"80\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><g transform=\"translate(4,6)\"><rect x=\"16\" y=\"18\" width=\"12\" height=\"40\" fill=\"#0f172a\"/><polygon points=\"28,18 56,30 28,42\" fill=\"#1d4ed8\"/><circle cx=\"48\" cy=\"52\" r=\"6\" fill=\"#dc2626\"/></g><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"120\" y=\"52\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Which polygon continues the sequence?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"27.0,19.080000000000002 49.0,19.080000000000002 60,38 49.0,56.92 27.0,56.92 16,38\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,38 38,60 16,38\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "The number of sides increases by 1 at each step (3 → 4 → 5), so the 4th figure is a 6-sided hexagon.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Polygon side progression\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 58.9,31.4 51.2,56.7 24.8,56.7 17.1,31.4\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Rotate the right-pointing arrow 135° counter-clockwise. Which figure results?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(315)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(225)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(45)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>"
    ],
    "explanation": "Starting at 90° (East) and rotating 135° counter-clockwise reaches 90° − 135° = −45° (315°, pointing North-West).",
    "diagram": "<svg width=\"248\" height=\"84\" viewBox=\"0 0 248 84\" role=\"img\" aria-label=\"135 degree counter-clockwise rotation\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"44\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#334155\">135° CCW →</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "Three of these tiles follow a numerical rule. Which tile is the odd one out?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"29\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"38\" cy=\"47\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,38 38,62 14,38\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"29\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"47\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "Three tiles contain an even number of dots (2, 4, 2), whereas only one tile contains an odd number of dots (3).",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 2,
    "optionType": "graphic",
    "question": "The first figure rotates 180° and doubles its inner dot. Which figure completes the analogy?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"54,20 22,38 54,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"43\" cy=\"31\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"43\" cy=\"45\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"54,20 22,38 54,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"43\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"22,20 54,38 22,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"22,20 54,38 22,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"31\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"32\" cy=\"45\" r=\"4\" fill=\"#1d4ed8\"/></svg>"
    ],
    "explanation": "Rotating the right-pointing triangle 180° makes it point left, and doubling the dot places two blue dots inside.",
    "diagram": "<svg width=\"568\" height=\"84\" viewBox=\"0 0 568 84\" role=\"img\" aria-label=\"180 rotation and dot doubling analogy\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,54 56,54 38,20\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"20,22 56,22 38,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"31\" cy=\"34\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"45\" cy=\"34\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(246,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">::</text></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"22,20 54,38 22,56\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(406,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(486,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "In each row, the 3rd tile keeps ONLY the line segments that appear in exactly ONE of the first two tiles (overlapping segments cancel out). Which tile completes Row 3?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>"
    ],
    "explanation": "Row 3 Col 1 has all 4 segments (T, R, B, L) and Col 2 has (T, B). Canceling the shared T and B segments leaves only L and R.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 XOR line matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"14\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"38\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "A square sheet is folded in half vertically, then horizontally into the top-right quarter. The inner center corner is cut off diagonally as shown. What shape appears when unfolded?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,26 50,38 38,50 26,38\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"28\" y=\"28\" width=\"20\" height=\"20\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,14 26,14 14,26\" fill=\"#0f172a\"/><polygon points=\"62,14 50,14 62,26\" fill=\"#0f172a\"/><polygon points=\"14,62 26,62 14,50\" fill=\"#0f172a\"/><polygon points=\"62,62 50,62 62,50\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"38\" r=\"10\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "The diagonal cut at the folded center corner unfolds across all four quadrants to form a centered diamond cutout.",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Quarter-folded sheet with center corner cut off\"><rect x=\"8\" y=\"8\" width=\"68\" height=\"68\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"42\" y1=\"6\" x2=\"42\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><line x1=\"6\" y1=\"42\" x2=\"78\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><rect x=\"42\" y=\"8\" width=\"34\" height=\"34\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"42,30 42,42 54,42\" fill=\"#0f172a\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Two views of the same cube are shown (Top=Star in both). Which face is OPPOSITE to the Blue Circle?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"26\" y=\"26\" width=\"24\" height=\"24\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,24 52,50 24,50\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\">★</text></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"14\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "With ★ fixed on top, rotating the cube 90° clockwise (from above) moves the Red Triangle from the front-right face to the front-left face, bringing the Green Square into view on the front-right—meaning the Green Square is opposite the Blue Circle.",
    "diagram": "<svg width=\"168\" height=\"84\" viewBox=\"0 0 168 84\" role=\"img\" aria-label=\"Two views of the same cube\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"38\" y=\"31\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">★</text><circle cx=\"26\" cy=\"46\" r=\"5\" fill=\"#1d4ed8\"/><polygon points=\"50,40 56,52 44,52\" fill=\"#dc2626\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"38\" y=\"31\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">★</text><polygon points=\"26,40 32,52 20,52\" fill=\"#dc2626\"/><rect x=\"45\" y=\"41\" width=\"10\" height=\"10\" fill=\"#16a34a\"/></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which tile completes the sequence?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"22\" r=\"4.5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "The shape alternates blue square / white circle, while the red dot steps clockwise through the 4 corners (top-left → top-right → bottom-right → bottom-left).",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Dual-rule sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"22\" r=\"4.5\" fill=\"#dc2626\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"54\" cy=\"22\" r=\"4.5\" fill=\"#dc2626\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"54\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which diagram contains EXACTLY 6 triangles in total (counting all sizes)?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 64,60 12,60\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"29\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"47\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 64,60 12,60\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"38\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 64,60 12,60\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"25\" y1=\"37\" x2=\"51\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"38\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"14\" y1=\"14\" x2=\"62\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"62\" y1=\"14\" x2=\"14\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "Dividing a triangle's base into 3 parts from the top vertex creates 3 single-part + 2 double-part + 1 full triangle = 6 triangles. The others have 3, 4, and 8 triangles.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Each row shifts the shape cycle (triangle → pentagon → diamond), each column rotates 90° clockwise, and the fill alternates checkerboard-style. Which tile completes the matrix?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180) translate(-38,-38)\"><polygon points=\"38,18 57.0,32.0 50.0,55.0 26.0,55.0 19.0,32.0\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180) translate(-38,-38)\"><polygon points=\"38,18 57.0,32.0 50.0,55.0 26.0,55.0 19.0,32.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0) translate(-38,-38)\"><polygon points=\"38,18 57.0,32.0 50.0,55.0 26.0,55.0 19.0,32.0\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180) translate(-38,-38)\"><polygon points=\"38,18 58,38 38,58 18,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></svg>"
    ],
    "explanation": "At (Row 3, Col 3), the shape index is (2+2)%3 = 1 (pentagon), rotation is 2×90° = 180° (pointing down), and (2+2) is even so the fill is solid blue.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 shape, rotation, and fill matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0) translate(-38,-38)\"><polygon points=\"38,18 58,55.0 18,55.0\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) translate(-38,-38)\"><polygon points=\"38,18 57.0,32.0 50.0,55.0 26.0,55.0 19.0,32.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180) translate(-38,-38)\"><polygon points=\"38,18 58,38 38,58 18,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0) translate(-38,-38)\"><polygon points=\"38,18 57.0,32.0 50.0,55.0 26.0,55.0 19.0,32.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) translate(-38,-38)\"><polygon points=\"38,18 58,38 38,58 18,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180) translate(-38,-38)\"><polygon points=\"38,18 58,55.0 18,55.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0) translate(-38,-38)\"><polygon points=\"38,18 58,38 38,58 18,38\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) translate(-38,-38)\"><polygon points=\"38,18 58,55.0 18,55.0\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which figure is the mirror reflection across the vertical dashed line?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 58 18 L 22 18 L 22 32 L 42 32 L 42 46 L 26 46 L 26 58 L 58 58 Z\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 18 18 L 54 18 L 54 32 L 34 32 L 34 46 L 50 46 L 50 58 L 18 58 Z\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 58 58 L 22 58 L 22 44 L 42 44 L 42 30 L 26 30 L 26 18 L 58 18 Z\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"51\" r=\"3\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 18 58 L 54 58 L 54 44 L 34 44 L 34 30 L 50 30 L 50 18 L 18 18 Z\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"51\" r=\"3\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "A vertical mirror reverses left and right while keeping top and bottom unchanged: the spine moves to the right, the longer top arm points left, and the red dot stays at the top-right.",
    "diagram": "<svg width=\"160\" height=\"88\" viewBox=\"0 0 160 88\" role=\"img\" aria-label=\"Complex E-shape vertical mirror\"><rect x=\"4\" y=\"4\" width=\"152\" height=\"80\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><g transform=\"translate(4,6)\"><path d=\"M 18 18 L 54 18 L 54 32 L 34 32 L 34 46 L 50 46 L 50 58 L 18 58 Z\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/></g><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"120\" y=\"52\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which wheel is the odd one out based on its internal spoke structure?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"38\" x2=\"60.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"44.8\" y2=\"58.9\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"20.2\" y2=\"50.9\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"20.2\" y2=\"25.1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"44.8\" y2=\"17.1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"38\" x2=\"60.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"38.0\" y2=\"60.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"16.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"38.0\" y2=\"16.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"38\" x2=\"60.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"49.0\" y2=\"57.1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"27.0\" y2=\"57.1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"16.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"27.0\" y2=\"18.9\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"49.0\" y2=\"18.9\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"22\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"38\" x2=\"60.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"53.6\" y2=\"53.6\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"38.0\" y2=\"60.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"22.4\" y2=\"53.6\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"16.0\" y2=\"38.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"22.4\" y2=\"22.4\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"38.0\" y2=\"16.0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"38\" y1=\"38\" x2=\"53.6\" y2=\"22.4\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
    ],
    "explanation": "Wheels with 4, 6, and 8 evenly spaced spokes have an even number of spokes forming straight diameters; the 5-spoke wheel has an odd number of spokes.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "The figure is first rotated 90° clockwise and then reflected horizontally (left-to-right). Which figure results?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>"
    ],
    "explanation": "Rotating 90° clockwise places the stem across the top with the arm pointing down on the right and the red dot at bottom-left; flipping horizontally moves the arm to the left and the red dot to bottom-right.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Rotate 90 CW then horizontal flip\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"43\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">90° CW →</text></g><g transform=\"translate(166,4)\"><text x=\"38\" y=\"43\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">Flip H →</text></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which quadrant completes the 4-fold symmetric design?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 54 20 A 34 34 0 0 1 20 54\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><rect x=\"50\" y=\"50\" width=\"12\" height=\"12\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 20 20 A 34 34 0 0 1 54 54\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><rect x=\"50\" y=\"50\" width=\"12\" height=\"12\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 54 20 A 34 34 0 0 1 20 54\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><rect x=\"14\" y=\"14\" width=\"12\" height=\"12\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 20 54 A 34 34 0 0 1 54 20\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\"/><rect x=\"50\" y=\"14\" width=\"12\" height=\"12\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "Four-fold symmetry requires the blue arc to curve outward toward the bottom-right and a red square in the outer bottom-right corner.",
    "diagram": "<svg width=\"92\" height=\"92\" viewBox=\"0 0 92 92\" role=\"img\" aria-label=\"4-quadrant symmetric pattern missing bottom-right\"><rect x=\"4\" y=\"4\" width=\"84\" height=\"84\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"46\" y1=\"4\" x2=\"46\" y2=\"88\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><line x1=\"4\" y1=\"46\" x2=\"88\" y2=\"46\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><path d=\"M 46 24 A 22 22 0 0 0 24 46\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><path d=\"M 46 24 A 22 22 0 0 1 68 46\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><path d=\"M 24 46 A 22 22 0 0 0 46 68\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3.5\"/><rect x=\"12\" y=\"12\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><rect x=\"70\" y=\"12\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><rect x=\"12\" y=\"70\" width=\"10\" height=\"10\" fill=\"#dc2626\"/><text x=\"66\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Apply the transformation from the first pair to the third figure.",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"27.0,19.080000000000002 49.0,19.080000000000002 60,38 49.0,56.92 27.0,56.92 16,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"27.0,19.080000000000002 49.0,19.080000000000002 60,38 49.0,56.92 27.0,56.92 16,38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 58.9,31.4 51.2,56.7 24.8,56.7 17.1,31.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "The transformation adds 1 side (3→4, so 5→6 hexagon) and inverts the solid dark fill to white.",
    "diagram": "<svg width=\"568\" height=\"84\" viewBox=\"0 0 568 84\" role=\"img\" aria-label=\"Sides +1 and color inversion\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(246,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">::</text></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 58.9,31.4 51.2,56.7 24.8,56.7 17.1,31.4\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(406,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(486,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "The number of dots in each square follows a sequence. Which tile comes 5th?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></svg>"
    ],
    "explanation": "Dot counts follow the Fibonacci sequence (1, 1, 2, 3), so the 5th tile has 2 + 3 = 5 dots.",
    "diagram": "<svg width=\"408\" height=\"84\" viewBox=\"0 0 408 84\" role=\"img\" aria-label=\"Fibonacci dot sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14.599999999999998\" y=\"14.599999999999998\" width=\"46.800000000000004\" height=\"46.800000000000004\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which 3D cube can be folded from this net?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,20 44,32 32,32\" fill=\"#0f172a\"/><circle cx=\"26\" cy=\"46\" r=\"5\" fill=\"#16a34a\"/><line x1=\"44\" y1=\"40\" x2=\"56\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"27\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"26\" cy=\"46\" r=\"5\" fill=\"#16a34a\"/><rect x=\"45\" y=\"41\" width=\"10\" height=\"10\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,20 44,32 32,32\" fill=\"#0f172a\"/><rect x=\"21\" y=\"41\" width=\"10\" height=\"10\" fill=\"#1d4ed8\"/><line x1=\"44\" y1=\"40\" x2=\"56\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,20 44,32 32,32\" fill=\"#0f172a\"/><circle cx=\"50\" cy=\"46\" r=\"5\" fill=\"#16a34a\"/></svg>"
    ],
    "explanation": "Opposite faces cannot appear together: Red is opposite Green, Blue Square is opposite Diagonal Line, and Triangle is opposite Blank. Only the valid cube shows three mutually adjacent faces (Triangle, Green Circle, Diagonal Line).",
    "diagram": "<svg width=\"84\" height=\"108\" viewBox=\"0 0 84 108\" role=\"img\" aria-label=\"Cube net with directional triangle\"><rect x=\"30\" y=\"6\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"18\" r=\"4\" fill=\"#dc2626\"/><rect x=\"6\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"13\" y=\"37\" width=\"10\" height=\"10\" fill=\"#1d4ed8\"/><rect x=\"30\" y=\"30\" width=\"24\" height=\"24\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"42,34 48,46 36,46\" fill=\"#0f172a\"/><rect x=\"54\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"36\" x2=\"72\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"30\" y=\"54\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"66\" r=\"5\" fill=\"#16a34a\"/><rect x=\"30\" y=\"78\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which diagram contains EXACTLY 5 squares (counting all sizes)?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"14\" y1=\"38\" x2=\"62\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18.2\" y=\"18.2\" width=\"39.6\" height=\"39.6\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"26\" width=\"48\" height=\"24\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"26\" x2=\"38\" y2=\"50\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"11\" y=\"11\" width=\"54\" height=\"54\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"29\" y1=\"11\" x2=\"29\" y2=\"65\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"47\" y1=\"11\" x2=\"47\" y2=\"65\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"11\" y1=\"29\" x2=\"65\" y2=\"29\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"11\" y1=\"47\" x2=\"65\" y2=\"47\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>"
    ],
    "explanation": "A 2×2 grid contains 4 small (1×1) squares plus 1 large (2×2) outer square, totaling 5 squares. The 3×3 grid has 14 squares.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 3,
    "optionType": "graphic",
    "question": "Which tile is the odd one out based on the relationship between the dot and the polygon?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,20 56,38 38,56 20,38\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"16\" cy=\"18\" r=\"4\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"20.0\" width=\"36.0\" height=\"36.0\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,16 60,56.7 16,56.7\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"42\" r=\"4\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"20\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"4\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "In three tiles, the red dot is strictly inside the closed shape; in the odd one out, the red dot lies outside the diamond.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Three rules govern this 3×3 matrix: outer shape cycles (circle→square→triangle), inner shape shifts by +1 across columns and +2 down rows, and the red bar rotates 45° per step. Which tile completes the matrix?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,27 49,38 38,49 27,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,27 49,38 38,49 27,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"29\" y1=\"38\" x2=\"47\" y2=\"38\" stroke=\"#dc2626\" stroke-width=\"2.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,27 49,38 38,49 27,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\"/></svg>"
    ],
    "explanation": "At (3,3): outer shape index (2+2)%3 = 1 (square), inner shape index (4+2)%3 = 0 (diamond), fill is blue, and 4×45° = 180° leaves the vertical bar vertical.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 expert multi-rule matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,27 49,38 38,49 27,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(0 38 38)\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(45 38 38)\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><rect x=\"28.1\" y=\"28.1\" width=\"19.8\" height=\"19.8\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(90 38 38)\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16.4\" y=\"16.4\" width=\"43.2\" height=\"43.2\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><rect x=\"28.1\" y=\"28.1\" width=\"19.8\" height=\"19.8\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(45 38 38)\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"38,27 49,38 38,49 27,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(90 38 38)\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(135 38 38)\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(90 38 38)\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><rect x=\"28.1\" y=\"28.1\" width=\"19.8\" height=\"19.8\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"38\" y1=\"29\" x2=\"38\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.5\" transform=\"rotate(135 38 38)\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "A square sheet is folded diagonally along the red dashed line (top-left to bottom-right) into the upper-right triangle, and two holes are punched as shown. Which shows the unfolded sheet?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"24\" cy=\"52\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"34\" cy=\"22\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"22\" cy=\"34\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"52\" cy=\"52\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"34\" cy=\"22\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"34\" cy=\"54\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"24\" cy=\"24\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"34\" cy=\"22\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"22\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"24\" cy=\"52\" r=\"3.5\" fill=\"#0f172a\"/></svg>"
    ],
    "explanation": "Reflecting across the main diagonal (top-left to bottom-right) swaps coordinates (x, y) → (y, x): the top-right hole maps to bottom-left, and the top-edge hole maps to the left edge.",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Diagonal fold with two holes\"><rect x=\"8\" y=\"8\" width=\"68\" height=\"68\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><polygon points=\"8,8 76,8 76,76\" fill=\"#bfdbfe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"8\" y1=\"8\" x2=\"76\" y2=\"76\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><circle cx=\"62\" cy=\"22\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"36\" cy=\"20\" r=\"4.5\" fill=\"#0f172a\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Three views of the same 6-sided cube are shown. Which face is directly OPPOSITE the Black Star (★)?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"38\" r=\"15\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"23\" y=\"23\" width=\"30\" height=\"30\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,20 56,54 20,54\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,20 56,38 38,56 20,38\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "In Views 1 and 2, Red Circle sits on top while Blue, Green, and Yellow wrap around the sides (making Blue opposite Yellow). View 3 tilts Yellow to the top while keeping Green on the front-left, revealing ★ on the front-right—which must be the face opposite Red Circle.",
    "diagram": "<svg width=\"248\" height=\"84\" viewBox=\"0 0 248 84\" role=\"img\" aria-label=\"Three views of a patterned cube\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"27\" r=\"5\" fill=\"#dc2626\"/><rect x=\"21\" y=\"41\" width=\"10\" height=\"10\" fill=\"#1d4ed8\"/><polygon points=\"50,40 56,52 44,52\" fill=\"#16a34a\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"27\" r=\"5\" fill=\"#dc2626\"/><polygon points=\"26,40 32,52 20,52\" fill=\"#16a34a\"/><polygon points=\"50,39 56,46 50,53 44,46\" fill=\"#eab308\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,20 44,27 38,34 32,27\" fill=\"#eab308\"/><polygon points=\"26,40 32,52 20,52\" fill=\"#16a34a\"/><text x=\"50\" y=\"51\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">★</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "The outer square (with blue corner dot) rotates 90° clockwise each step, while the inner red arrow rotates 45° counter-clockwise. Which tile comes 4th?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(225)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(135)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(225)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(225)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></svg>"
    ],
    "explanation": "After 3 steps: outer square rotates 3×90° = 270° clockwise (blue dot at bottom-left), and inner arrow rotates 3×45° = 135° counter-clockwise (pointing South-West, 225°).",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Compound opposite-direction rotation sequence\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(0)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(315)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><rect x=\"-24\" y=\"-24\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"-17\" cy=\"-17\" r=\"4\" fill=\"#1d4ed8\"/></g><g transform=\"translate(38,38) rotate(270)\"><line x1=\"0\" y1=\"12\" x2=\"0\" y2=\"-12\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"0,-16 5,-8 -5,-8\" fill=\"#dc2626\"/></g></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Which figure is topologically different from the other three?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"38\" r=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"46\" cy=\"38\" r=\"14\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"38\" r=\"12\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"38\" r=\"12\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"26\" width=\"20\" height=\"24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><rect x=\"42\" y=\"26\" width=\"20\" height=\"24\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"24,22 36,52 12,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><polygon points=\"52,22 64,52 40,52\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/></svg>"
    ],
    "explanation": "Three tiles show two disjoint shapes (2 interior regions, 0 intersection points); only the overlapping circles intersect to create 3 interior regions.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Which diagram contains EXACTLY 10 triangles in total?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,12 66,62 10,62\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"12\" x2=\"24\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"38\" y1=\"12\" x2=\"38\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"38\" y1=\"12\" x2=\"52\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 64,60 12,60\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"29\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"47\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"14\" y1=\"14\" x2=\"62\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"62\" y1=\"14\" x2=\"14\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 64,60 12,60\" fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"38\" y1=\"14\" x2=\"38\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "Splitting the base into 4 segments from the apex yields 4 + 3 + 2 + 1 = 10 triangles. The others contain 6, 8, and 3 triangles.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "If the figure in the top-left is reflected across the red diagonal mirror line, where does it appear?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"50\" y=\"38\" width=\"10\" height=\"24\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"40\" cy=\"56\" r=\"5\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"50\" width=\"24\" height=\"10\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"56\" cy=\"40\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"50\" y=\"16\" width=\"10\" height=\"24\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"40\" cy=\"20\" r=\"5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"16\" width=\"24\" height=\"10\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"36\" r=\"5\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "Reflecting a horizontal bar near the top-left across a bottom-left to top-right diagonal turns it into a vertical bar near the bottom-right, with the red dot to its left.",
    "diagram": "<svg width=\"84\" height=\"84\" viewBox=\"0 0 84 84\" role=\"img\" aria-label=\"Diagonal mirror reflection\"><rect x=\"4\" y=\"4\" width=\"76\" height=\"76\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><rect x=\"14\" y=\"16\" width=\"24\" height=\"10\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"20\" cy=\"36\" r=\"5\" fill=\"#dc2626\"/><line x1=\"8\" y1=\"76\" x2=\"76\" y2=\"8\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "In each row, a corner dot appears in Column 3 if and only if it appears in EXACTLY ONE of Columns 1 and 2. Which tile completes Row 3?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></svg>"
    ],
    "explanation": "Row 3 Col 1 has (TR, BL) and Col 2 has (TL, TR, BR). The shared TR dot cancels out, leaving TL, BR, and BL.",
    "diagram": "<svg width=\"246\" height=\"246\" viewBox=\"0 0 246 246\" role=\"img\" aria-label=\"3x3 corner-dot XOR matrix\"><g transform=\"translate(6,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(84,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(162,6)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(6,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(84,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(162,84)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(6,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(84,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"48\" height=\"48\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"24\" r=\"5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"52\" r=\"5\" fill=\"#1d4ed8\"/></g><g transform=\"translate(162,162)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "An upward arrow with a red notch on its left side is rotated 180°, then reflected across a vertical line. Which figure results?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><rect x=\"26\" y=\"42\" width=\"6\" height=\"6\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><rect x=\"44\" y=\"42\" width=\"6\" height=\"6\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 56,34 45,34 45,58 31,58 31,34 20,34\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"26\" y=\"28\" width=\"6\" height=\"6\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 56,34 45,34 45,58 31,58 31,34 20,34\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"44\" y=\"28\" width=\"6\" height=\"6\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "Rotating 180° makes the arrow point down with the red notch on the right; reflecting across a vertical line keeps it pointing down and moves the notch back to the left.",
    "diagram": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 56,34 45,34 45,58 31,58 31,34 20,34\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"26\" y=\"28\" width=\"6\" height=\"6\" fill=\"#dc2626\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Apply the exact transformation from the first pair to the third figure.",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></svg>"
    ],
    "explanation": "The transformation rotates the figure 90° clockwise (90° → 180°, pointing down) and changes its blue fill to yellow.",
    "diagram": "<svg width=\"568\" height=\"84\" viewBox=\"0 0 568 84\" role=\"img\" aria-label=\"90 CW rotation and color shift\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#eab308\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(246,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">::</text></g><g transform=\"translate(326,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90)\"><polygon points=\"0,-24 18,-4 7,-4 7,20 -7,20 -7,-4 -18,-4\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"11\" r=\"4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g></g><g transform=\"translate(406,4)\"><text x=\"38\" y=\"45\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">→</text></g><g transform=\"translate(486,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Which quadrant completes the double-ring symmetric figure?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 54 14 A 40 40 0 0 1 14 54\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><path d=\"M 36 14 A 22 22 0 0 1 14 36\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><circle cx=\"34\" cy=\"34\" r=\"4\" fill=\"#dc2626\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 54 14 A 40 40 0 0 1 14 54\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><path d=\"M 36 14 A 22 22 0 0 1 14 36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><circle cx=\"34\" cy=\"34\" r=\"4\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 14 14 A 40 40 0 0 1 54 54\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><path d=\"M 14 36 A 22 22 0 0 1 36 14\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><circle cx=\"34\" cy=\"34\" r=\"4\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 54 14 A 40 40 0 0 1 14 54\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><path d=\"M 36 14 A 22 22 0 0 1 14 36\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><circle cx=\"52\" cy=\"52\" r=\"4\" fill=\"#dc2626\"/></svg>"
    ],
    "explanation": "The outer arc is black, the inner arc is blue (both curving around the top-left center of this quadrant), and the red dot sits between the two rings.",
    "diagram": "<svg width=\"92\" height=\"92\" viewBox=\"0 0 92 92\" role=\"img\" aria-label=\"Concentric double-ring quadrant puzzle\"><rect x=\"4\" y=\"4\" width=\"84\" height=\"84\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"46\" y1=\"4\" x2=\"46\" y2=\"88\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><line x1=\"4\" y1=\"46\" x2=\"88\" y2=\"46\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/><circle cx=\"46\" cy=\"46\" r=\"30\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"46\" cy=\"46\" r=\"16\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><line x1=\"46\" y1=\"4\" x2=\"46\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"46\" x2=\"88\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"30\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"62\" cy=\"30\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"30\" cy=\"62\" r=\"3.5\" fill=\"#dc2626\"/><rect x=\"52\" y=\"52\" width=\"32\" height=\"32\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-dasharray=\"3 3\"/><text x=\"68\" y=\"75\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Each step rotates the four colored squares 90° clockwise around the center. Which tile comes 4th?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>"
    ],
    "explanation": "After three 90° clockwise rotations (270° total), Red moves to bottom-left, Blue to top-left, Yellow to top-right, and Green to bottom-right.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"2x2 cyclic rotation\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><g transform=\"translate(86,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><g transform=\"translate(166,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"22\" height=\"22\" fill=\"#eab308\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"16\" width=\"22\" height=\"22\" fill=\"#16a34a\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"38\" width=\"22\" height=\"22\" fill=\"#dc2626\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"38\" width=\"22\" height=\"22\" fill=\"#1d4ed8\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Three of these triangles have the colored dots in the same clockwise order (Red → Blue → Green). Which tile has the REVERSED order?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"22\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"52\" cy=\"50\" r=\"4.5\" fill=\"#16a34a\"/><circle cx=\"24\" cy=\"50\" r=\"4.5\" fill=\"#1d4ed8\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"22\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"52\" cy=\"50\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"24\" cy=\"50\" r=\"4.5\" fill=\"#16a34a\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"22\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"52\" cy=\"50\" r=\"4.5\" fill=\"#16a34a\"/><circle cx=\"24\" cy=\"50\" r=\"4.5\" fill=\"#dc2626\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,58.4 14,58.4\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"38\" cy=\"22\" r=\"4.5\" fill=\"#16a34a\"/><circle cx=\"52\" cy=\"50\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"24\" cy=\"50\" r=\"4.5\" fill=\"#1d4ed8\"/></svg>"
    ],
    "explanation": "Reading clockwise from the top vertex: three tiles follow Red → Blue → Green, whereas only one reverses it to Red → Green → Blue.",
    "diagram": null
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "Which 3D cube can be folded from this net?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"27\" r=\"4.5\" fill=\"#0f172a\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#86efac\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"27\" r=\"4.5\" fill=\"#0f172a\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#c4b5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#86efac\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"38,14 62,27 38,40 14,27\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"14,27 38,40 38,66 14,53\" fill=\"#86efac\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"38,40 62,27 62,53 38,66\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>"
    ],
    "explanation": "In the net, Red is opposite Yellow, Blue is opposite Green, and Dot is opposite Purple. Only the valid cube shows three mutually adjacent faces (Dot, Yellow, Green).",
    "diagram": "<svg width=\"84\" height=\"108\" viewBox=\"0 0 84 108\" role=\"img\" aria-label=\"Colored cube net\"><rect x=\"30\" y=\"6\" width=\"24\" height=\"24\" fill=\"#fca5a5\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"6\" y=\"30\" width=\"24\" height=\"24\" fill=\"#93c5fd\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"30\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"42\" cy=\"42\" r=\"5\" fill=\"#0f172a\"/><rect x=\"54\" y=\"30\" width=\"24\" height=\"24\" fill=\"#86efac\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"54\" width=\"24\" height=\"24\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"78\" width=\"24\" height=\"24\" fill=\"#c4b5fd\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
  },
  {
    "category": "Shapes & Patterns",
    "difficulty": 4,
    "optionType": "graphic",
    "question": "The figure is reflected vertically (top-to-bottom) and then rotated 90° counter-clockwise. Which figure results?",
    "correct": "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
    "distractors": [
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(90) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(270)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>",
      "<svg width=\"76\" height=\"76\" viewBox=\"0 0 76 76\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(0) scale(-1,1)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></svg>"
    ],
    "explanation": "Flipping vertically moves the arm to the top (pointing left) and the red dot to bottom-left; rotating 90° counter-clockwise places the stem across the top, the arm down on the left, and the red dot at bottom-right.",
    "diagram": "<svg width=\"328\" height=\"84\" viewBox=\"0 0 328 84\" role=\"img\" aria-label=\"Vertical flip then 90 CCW\"><g transform=\"translate(6,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g transform=\"translate(38,38) rotate(180)\"><rect x=\"-18\" y=\"-22\" width=\"10\" height=\"44\" rx=\"2\" fill=\"#0f172a\"/><rect x=\"-8\" y=\"-22\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"12\" cy=\"14\" r=\"5\" fill=\"#dc2626\"/></g></g><g transform=\"translate(86,4)\"><text x=\"38\" y=\"43\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Flip V →</text></g><g transform=\"translate(166,4)\"><text x=\"38\" y=\"43\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">90° CCW →</text></g><g transform=\"translate(246,4)\"><rect x=\"2\" y=\"2\" width=\"72\" height=\"72\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1d4ed8\">?</text></g></svg>"
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A bakery packs 8 muffins into each box. How many muffins are in 14 full boxes?",
    "correct": "112",
    "distractors": [
      "96",
      "108",
      "118"
    ],
    "explanation": "Multiply muffins per box by the number of boxes: 8 × 14 = 112.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "What is 15% of 240?",
    "correct": "36",
    "distractors": [
      "24",
      "32",
      "40"
    ],
    "explanation": "10% of 240 is 24 and 5% is 12, so 15% is 24 + 12 = 36.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "THERMOMETER is to TEMPERATURE as ODOMETER is to:",
    "correct": "DISTANCE",
    "distractors": [
      "SPEED",
      "WEIGHT",
      "PRESSURE"
    ],
    "explanation": "A thermometer measures temperature; an odometer measures distance traveled.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If 5 notebooks cost \\$17.50, how much do 8 notebooks cost at the same unit price?",
    "correct": "\\$28.00",
    "distractors": [
      "\\$24.50",
      "\\$26.00",
      "\\$30.00"
    ],
    "explanation": "One notebook costs \\$17.50 ÷ 5 = \\$3.50. Eight notebooks cost 8 × \\$3.50 = \\$28.00.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which word is the odd one out: Violin, Cello, Flute, Viola?",
    "correct": "Flute",
    "distractors": [
      "Violin",
      "Cello",
      "Viola"
    ],
    "explanation": "Violin, cello, and viola are bowed string instruments, whereas a flute is a woodwind instrument.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "The average of four numbers is 18. If three of the numbers are 14, 19, and 22, what is the fourth number?",
    "correct": "17",
    "distractors": [
      "15",
      "16",
      "19"
    ],
    "explanation": "The total of the four numbers is 4 × 18 = 72. Subtracting 14 + 19 + 22 = 55 leaves 17.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "BOTANIST is to PLANTS as ENTOMOLOGIST is to:",
    "correct": "INSECTS",
    "distractors": [
      "ROCKS",
      "STARS",
      "BIRDS"
    ],
    "explanation": "A botanist studies plants; an entomologist studies insects.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A train travels 180 km in 3 hours at a constant speed. How far will it travel in 5 hours at the same speed?",
    "correct": "300",
    "distractors": [
      "240",
      "270",
      "320"
    ],
    "explanation": "The speed is 180 ÷ 3 = 60 km/h. In 5 hours it travels 60 × 5 = 300 km.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which word is closest in meaning to 'CANDID'?",
    "correct": "Frank",
    "distractors": [
      "Secretive",
      "Cautious",
      "Polite"
    ],
    "explanation": "Candid means truthful, straightforward, and frank.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Two numbers are in the ratio 3:5. If their sum is 64, what is the larger number?",
    "correct": "40",
    "distractors": [
      "24",
      "36",
      "48"
    ],
    "explanation": "Total parts = 3 + 5 = 8. One part = 64 ÷ 8 = 8, so the larger number is 5 × 8 = 40.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "ARCHIVE is to DOCUMENTS as ARMORY is to:",
    "correct": "WEAPONS",
    "distractors": [
      "BOOKS",
      "PAINTINGS",
      "COINS"
    ],
    "explanation": "An archive stores documents; an armory stores weapons.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A shirt originally priced at \\$60 is discounted by 25%. What is the sale price?",
    "correct": "\\$45",
    "distractors": [
      "\\$40",
      "\\$42",
      "\\$48"
    ],
    "explanation": "A 25% discount on \\$60 is \\$15, leaving \\$60 − \\$15 = \\$45.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which word does NOT belong with the others: Pentagon, Hexagon, Cube, Octagon?",
    "correct": "Cube",
    "distractors": [
      "Pentagon",
      "Hexagon",
      "Octagon"
    ],
    "explanation": "Pentagon, hexagon, and octagon are 2D polygons, whereas a cube is a 3D solid.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Sara is twice as old as Omar. In 6 years, Omar will be 15. How old is Sara now?",
    "correct": "18",
    "distractors": [
      "12",
      "16",
      "20"
    ],
    "explanation": "Omar is currently 15 − 6 = 9 years old, so Sara is 2 × 9 = 18 years old.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "EPILOGUE is to NOVEL as CODA is to:",
    "correct": "SYMPHONY",
    "distractors": [
      "PAINTING",
      "BUILDING",
      "NEWSPAPER"
    ],
    "explanation": "An epilogue is the concluding section of a novel; a coda is the concluding passage of a symphony or musical piece.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "6 identical pumps can empty a tank in 10 hours. How long will 4 pumps take at the same rate?",
    "correct": "15 hours",
    "distractors": [
      "12 hours",
      "14 hours",
      "16 hours"
    ],
    "explanation": "Total work is 6 × 10 = 60 pump-hours. With 4 pumps, it takes 60 ÷ 4 = 15 hours.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A jacket is marked up by 25% from its cost price of \\$80, and then sold at a 20% discount off the marked price. What is the final selling price?",
    "correct": "\\$80",
    "distractors": [
      "\\$76",
      "\\$82",
      "\\$84"
    ],
    "explanation": "Marked price = \\$80 × 1.25 = \\$100. After a 20% discount, selling price = \\$100 × 0.80 = \\$80.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A car drives 120 km at 40 km/h and returns the same 120 km at 60 km/h. What is the average speed for the entire round trip?",
    "correct": "48 km/h",
    "distractors": [
      "45 km/h",
      "50 km/h",
      "52 km/h"
    ],
    "explanation": "Outbound time = 120/40 = 3 h; return time = 120/60 = 2 h. Total distance 240 km ÷ 5 h = 48 km/h.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "PROLOGUE is to EPILOGUE as DAWN is to:",
    "correct": "DUSK",
    "distractors": [
      "NOON",
      "MORNING",
      "MIDNIGHT"
    ],
    "explanation": "Prologue and epilogue mark the beginning and end of a work; dawn and dusk mark the beginning and end of daylight.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a class of 45 students, the ratio of boys to girls is 4:5. How many more girls than boys are in the class?",
    "correct": "5",
    "distractors": [
      "4",
      "6",
      "9"
    ],
    "explanation": "Total parts = 9, so 1 part = 45 ÷ 9 = 5. Girls (25) minus boys (20) = 5.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Rearrange the letters of 'EARTH' using each letter once to form a synonym of 'CORE' or 'CENTER'. Which word is it?",
    "correct": "HEART",
    "distractors": [
      "HATER",
      "RATHE",
      "HASTE"
    ],
    "explanation": "EARTH and HEART contain the exact same five letters (E, A, R, T, H), and 'heart' means core or center.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A 30-liter mixture of milk and water contains 20% water. How many liters of pure milk must be added to reduce the water percentage to 15%?",
    "correct": "10",
    "distractors": [
      "5",
      "8",
      "12"
    ],
    "explanation": "Water volume = 20% of 30 = 6 L. For 6 L to be 15% of the new total, total = 6 ÷ 0.15 = 40 L, so 40 − 30 = 10 L of milk must be added.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Which word is MOST OPPOSITE in meaning to 'MITIGATE'?",
    "correct": "Aggravate",
    "distractors": [
      "Alleviate",
      "Postpone",
      "Analyze"
    ],
    "explanation": "Mitigate means to make less severe; aggravate means to make worse or more severe.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A rectangle's length is increased by 20% and its width is decreased by 10%. By what percentage does its area change?",
    "correct": "+8%",
    "distractors": [
      "+10%",
      "+12%",
      "-8%"
    ],
    "explanation": "New area factor = 1.20 × 0.90 = 1.08, which is an 8% increase.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "SCALPEL is to SURGEON as CHISEL is to:",
    "correct": "SCULPTOR",
    "distractors": [
      "PAINTER",
      "TAILOR",
      "CHEMIST"
    ],
    "explanation": "A scalpel is the precision cutting tool of a surgeon; a chisel is the precision carving tool of a sculptor.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "The sum of three consecutive odd integers is 81. What is the largest of the three integers?",
    "correct": "29",
    "distractors": [
      "25",
      "27",
      "31"
    ],
    "explanation": "The middle integer is 81 ÷ 3 = 27, so the three consecutive odd integers are 25, 27, and 29.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A shopkeeper buys 12 pens for \\$15 and sells 10 pens for \\$15. What is his profit percentage?",
    "correct": "20%",
    "distractors": [
      "15%",
      "25%",
      "30%"
    ],
    "explanation": "Cost per pen = \\$1.25; selling price per pen = \\$1.50. Profit = \\$0.25 / \\$1.25 = 20%.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Which pair of words has the SAME relationship as 'DROUGHT : FAMINE'?",
    "correct": "Spark : Wildfire",
    "distractors": [
      "Rain : Umbrella",
      "Winter : Coat",
      "Sleep : Dream"
    ],
    "explanation": "A drought can directly cause a famine; a spark can directly cause a wildfire.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Five years ago, a father was 4 times as old as his son. Today, the sum of their ages is 55. How old is the son today?",
    "correct": "14",
    "distractors": [
      "9",
      "12",
      "16"
    ],
    "explanation": "Five years ago their ages summed to 55 − 10 = 45. Dividing 45 in a 4:1 ratio gives the son 9 then, so he is 9 + 5 = 14 today.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a certain code, 'CAT' = 24 and 'DOG' = 26 (using A=1, B=2, ..., Z=26). What is 'BIRD'?",
    "correct": "33",
    "distractors": [
      "29",
      "31",
      "35"
    ],
    "explanation": "B(2) + I(9) + R(18) + D(4) = 33.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Pipe A can fill a tank in 12 hours and Pipe B can fill it in 15 hours. Pipe C can empty the full tank in 20 hours. If all three are opened together, how long will it take to fill the tank?",
    "correct": "10 hours",
    "distractors": [
      "8 hours",
      "9 hours",
      "12 hours"
    ],
    "explanation": "Net hourly rate = 1/12 + 1/15 − 1/20 = (5 + 4 − 3)/60 = 6/60 = 1/10 of the tank per hour, so it takes 10 hours.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "How many distinct 3-digit even numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition?",
    "correct": "24",
    "distractors": [
      "18",
      "30",
      "36"
    ],
    "explanation": "The units digit must be 2 or 4 (2 choices). The hundreds and tens digits then have 4 × 3 = 12 choices. Total = 2 × 12 = 24.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Two trains 140 m and 160 m long run on parallel tracks in opposite directions at 54 km/h and 36 km/h. How many seconds does it take them to completely clear each other?",
    "correct": "12 seconds",
    "distractors": [
      "10 seconds",
      "15 seconds",
      "18 seconds"
    ],
    "explanation": "Relative speed = 54 + 36 = 90 km/h = 25 m/s. Total distance = 140 + 160 = 300 m. Time = 300 ÷ 25 = 12 seconds.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "EPHEMERAL is to ENDURING as CACOPHONY is to:",
    "correct": "HARMONY",
    "distractors": [
      "VOLUME",
      "ECHO",
      "MELODY"
    ],
    "explanation": "Ephemeral (short-lived) is the antonym of enduring; cacophony (harsh discord) is the antonym of harmony.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A bag has 5 red and 3 blue marbles. Two marbles are drawn without replacement. What is the probability that both are red?",
    "correct": "5/14",
    "distractors": [
      "25/64",
      "3/14",
      "5/16"
    ],
    "explanation": "P(both red) = (5/8) × (4/7) = 20/56 = 5/14.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "The difference between compound interest (compounded annually) and simple interest on a sum at 10% per annum for 2 years is \\$45. What is the principal?",
    "correct": "\\$4,500",
    "distractors": [
      "\\$4,000",
      "\\$4,250",
      "\\$5,000"
    ],
    "explanation": "For 2 years, CI − SI = P × r² = P × (0.10)² = 0.01P. Setting 0.01P = 45 gives P = \\$4,500.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "At a conference, every attendee shakes hands with every other attendee exactly once. If there are 66 handshakes in total, how many attendees are there?",
    "correct": "12",
    "distractors": [
      "11",
      "13",
      "14"
    ],
    "explanation": "n(n − 1)/2 = 66 implies n(n − 1) = 132 = 12 × 11, so n = 12.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Which word best completes the sentence: 'Although the witness's testimony was _____, the documentary evidence left no room for doubt.'?",
    "correct": "equivocal",
    "distractors": [
      "irrefutable",
      "lucid",
      "exhaustive"
    ],
    "explanation": "'Although' signals contrast with 'left no room for doubt', so the testimony was ambiguous or equivocal.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A boat travels 24 km upstream in 4 hours and 24 km downstream in 2 hours. What is the speed of the current?",
    "correct": "3 km/h",
    "distractors": [
      "2 km/h",
      "4 km/h",
      "6 km/h"
    ],
    "explanation": "Upstream speed = 6 km/h, downstream speed = 12 km/h. Current speed = (12 − 6)/2 = 3 km/h.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Working alone, Ali finishes a project in 12 days and Zara finishes it in 18 days. They work together for 4 days, then Ali leaves. How many more days does Zara need to finish?",
    "correct": "8 days",
    "distractors": [
      "6 days",
      "7 days",
      "9 days"
    ],
    "explanation": "Together in 4 days they complete 4 × (1/12 + 1/18) = 4 × (5/36) = 5/9. Remaining 4/9 ÷ (1/18) = 8 days.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "ICONOCLAST is to TRADITION as RECLUSE is to:",
    "correct": "SOCIETY",
    "distractors": [
      "SOLITUDE",
      "ART",
      "RELIGION"
    ],
    "explanation": "An iconoclast rejects or breaks from tradition; a recluse withdraws from society.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a group of 60 people, 35 speak Urdu, 28 speak English, and 10 speak neither. How many speak both languages?",
    "correct": "13",
    "distractors": [
      "10",
      "12",
      "15"
    ],
    "explanation": "At least one language = 60 − 10 = 50. Both = 35 + 28 − 50 = 13.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "If 3^(x + 2) = 243, what is the value of 2^(x + 1)?",
    "correct": "16",
    "distractors": [
      "8",
      "32",
      "64"
    ],
    "explanation": "243 = 3⁵, so x + 2 = 5 and x = 3. Thus 2^(3 + 1) = 2⁴ = 16.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A sum of money doubles itself in 8 years at simple interest. In how many years will it triple itself at the same rate?",
    "correct": "16 years",
    "distractors": [
      "12 years",
      "18 years",
      "24 years"
    ],
    "explanation": "Doubling adds 100% interest in 8 years (12.5%/year). Tripling requires 200% interest, which takes 2 × 8 = 16 years.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "MENDACIOUS is to VERACITY as LETHARGIC is to:",
    "correct": "VIGOR",
    "distractors": [
      "FATIGUE",
      "HONESTY",
      "SLOTH"
    ],
    "explanation": "Mendacious (untruthful) is the opposite of veracity (truthfulness); lethargic (sluggish) is the opposite of vigor (energy).",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "What is the remainder when 7^2026 is divided by 5?",
    "correct": "4",
    "distractors": [
      "1",
      "2",
      "3"
    ],
    "explanation": "7 ≡ 2 (mod 5). Powers of 2 mod 5 cycle with period 4: 2, 4, 3, 1. Since 2026 ≡ 2 (mod 4), 7^2026 ≡ 2² = 4 (mod 5).",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Box A contains 2 gold and 1 silver coin. Box B contains 1 gold and 2 silver coins. A box is chosen at random and one coin is drawn, which turns out to be gold. What is the probability it came from Box A?",
    "correct": "2/3",
    "distractors": [
      "1/2",
      "3/4",
      "2/5"
    ],
    "explanation": "By Bayes' theorem: P(A|G) = (1/2 × 2/3) / (1/2 × 2/3 + 1/2 × 1/3) = (2/3) / (2/3 + 1/3) = 2/3.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "How many integers from 1 to 1000 are divisible by neither 3 nor 5?",
    "correct": "533",
    "distractors": [
      "467",
      "534",
      "600"
    ],
    "explanation": "Divisible by 3: 333. By 5: 200. By 15: 66. Divisible by 3 or 5 = 333 + 200 − 66 = 467. Neither = 1000 − 467 = 533.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A drawer holds 6 black, 8 white, and 10 blue socks in the dark. What is the minimum number of socks you must pull out to guarantee at least one pair of each color?",
    "correct": "20",
    "distractors": [
      "18",
      "19",
      "22"
    ],
    "explanation": "Worst case: pull all 10 blue + all 8 white + 1 black = 19 socks without a black pair. The 20th sock guarantees a pair of every color.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Read the argument: 'Cities with more public libraries have lower crime rates; therefore, building libraries reduces crime.' Which flaw best describes this reasoning?",
    "correct": "Confusing correlation with causation",
    "distractors": [
      "Circular reasoning",
      "False dichotomy",
      "Ad hominem fallacy"
    ],
    "explanation": "Two variables (libraries and lower crime) may correlate due to a third factor like municipal funding or socioeconomic stability.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In how many ways can 5 distinct books be arranged on a shelf so that 2 specific books are NEVER adjacent?",
    "correct": "72",
    "distractors": [
      "48",
      "60",
      "96"
    ],
    "explanation": "Total arrangements = 5! = 120. Arrangements where the 2 books ARE together = 4! × 2! = 48. Never adjacent = 120 − 48 = 72.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A tank has an inlet pipe that fills it in 6 hours and an outlet pipe that empties it in 8 hours. Opened alternately for 1 hour each starting with the inlet, in how many hours is the tank first full?",
    "correct": "41 hours",
    "distractors": [
      "40 hours",
      "43 hours",
      "48 hours"
    ],
    "explanation": "Each 2-hour cycle adds 1/6 − 1/8 = 1/24. After 20 cycles (40 hours), the tank is 20/24 = 5/6 full. In the 41st hour, the inlet adds the final 1/6, filling it at exactly 41 hours.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "SOLILOQUY is to MONOLOGUE as:",
    "correct": "ALLUSION is to REFERENCE",
    "distractors": [
      "SIMILE is to METAPHOR",
      "SONNET is to EPIC",
      "PARADOX is to CONTRADICTION"
    ],
    "explanation": "A soliloquy is a specific kind of monologue (spoken alone on stage); an allusion is a specific kind of indirect reference.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Find the number of positive integer solutions (x, y) to 3x + 5y = 47.",
    "correct": "3",
    "distractors": [
      "2",
      "4",
      "5"
    ],
    "explanation": "Testing y = 1..9 for 47 − 5y divisible by 3: y=1 (42, x=14), y=4 (27, x=9), y=7 (12, x=4). That gives 3 solutions.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A fair 6-sided die is rolled three times. What is the probability that the sum of the three rolls is at most 4?",
    "correct": "1/54",
    "distractors": [
      "1/36",
      "1/27",
      "5/216"
    ],
    "explanation": "Outcomes with sum ≤ 4: (1,1,1) [sum 3] and permutations of (1,1,2) [3 outcomes, sum 4]. Total = 4/216 = 1/54.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A merchant mixes two teas costing \\$18/kg and \\$24/kg to get a blend worth \\$20/kg. In what ratio (cheaper : dearer) must they be mixed?",
    "correct": "2:1",
    "distractors": [
      "1:2",
      "3:2",
      "3:1"
    ],
    "explanation": "By alligation: (24 − 20) : (20 − 18) = 4 : 2 = 2 : 1.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "What is the units digit of 3^45 + 7^23?",
    "correct": "6",
    "distractors": [
      "0",
      "2",
      "4"
    ],
    "explanation": "Powers of 3 end in 3, 9, 7, 1 (45 ≡ 1 mod 4 → 3). Powers of 7 end in 7, 9, 3, 1 (23 ≡ 3 mod 4 → 3). Sum ends in 3 + 3 = 6.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A regular hexagon has side length 4 cm. What is the ratio of its area to that of an equilateral triangle with side length 4 cm?",
    "correct": "6:1",
    "distractors": [
      "3:1",
      "4:1",
      "12:1"
    ],
    "explanation": "A regular hexagon of side 4 cm is composed of 6 congruent equilateral triangles of side 4 cm, so the area ratio is 6:1.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "'Every policy that raises tariffs increases domestic consumer prices. Yet Policy X raised domestic consumer prices, so Policy X must have raised tariffs.' What logical error does this commit?",
    "correct": "Affirming the consequent",
    "distractors": [
      "Denying the antecedent",
      "Equivocation",
      "Hasty generalization"
    ],
    "explanation": "From 'If P then Q' and 'Q', concluding 'P' is the formal fallacy of affirming the consequent.",
    "diagram": null
  },
  {
    "category": "Mathematical & Verbal Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "How many 4-digit numbers can be formed with digits 0, 1, 2, 3, 4 (repetition allowed) that are divisible by 5?",
    "correct": "100",
    "distractors": [
      "125",
      "200",
      "250"
    ],
    "explanation": "Thousands digit: 4 choices (1–4). Hundreds: 5 choices. Tens: 5 choices. Units: 1 choice (0 only, since 5 is not in the set). Total = 4 × 5 × 5 × 1 = 100.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the next term in this alphanumeric series: A2, C4, E6, G8, ?",
    "correct": "I10",
    "distractors": [
      "H9",
      "I9",
      "J10"
    ],
    "explanation": "Letters skip one each time (A, C, E, G → I) and numbers increase by 2 (2, 4, 6, 8 → 10).",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If A = 1, B = 2, C = 3, ..., Z = 26, what is the sum of the letters in 'CODE'?",
    "correct": "27",
    "distractors": [
      "25",
      "29",
      "31"
    ],
    "explanation": "C(3) + O(15) + D(4) + E(5) = 27.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "What is the smaller angle between the hour and minute hands of a clock at 3:00?",
    "correct": "90°",
    "distractors": [
      "60°",
      "75°",
      "120°"
    ],
    "explanation": "At 3:00, the minute hand is at 12 and the hour hand is at 3, spanning 3/12 of 360° = 90°.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If 'STAR' is coded as '19-20-1-18', how is 'MOON' coded?",
    "correct": "13-15-15-14",
    "distractors": [
      "13-14-14-15",
      "14-15-15-13",
      "12-15-15-14"
    ],
    "explanation": "Each letter is replaced by its alphabet position: M=13, O=15, O=15, N=14.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A 3-digit number has digits summing to 12. The hundreds digit is twice the units digit, and the tens digit is 3. What is the number?",
    "correct": "633",
    "distractors": [
      "336",
      "435",
      "831"
    ],
    "explanation": "With tens = 3, hundreds + units = 9. Since hundreds = 2 × units, units = 3 and hundreds = 6 → 633.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Which term does NOT belong: 2B, 4D, 6F, 8I, 10J?",
    "correct": "8I",
    "distractors": [
      "4D",
      "6F",
      "10J"
    ],
    "explanation": "In each valid pair, the number matches the letter's alphabet position (B=2, D=4, F=6, J=10). I is 9th, not 8th.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A wooden cube is painted red on all 6 faces and cut into 8 smaller identical cubes (2×2×2). How many small cubes have 3 painted faces?",
    "correct": "8",
    "distractors": [
      "4",
      "6",
      "0"
    ],
    "explanation": "Every one of the 8 small cubes is a corner cube, so all 8 have 3 painted faces.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If 3 ♦ 4 = 14 and 5 ♦ 2 = 14, following the rule a ♦ b = 2(a + b), what is 6 ♦ 5?",
    "correct": "22",
    "distractors": [
      "19",
      "20",
      "24"
    ],
    "explanation": "6 ♦ 5 = 2(6 + 5) = 22.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "If yesterday was Thursday, what day will it be 10 days from today?",
    "correct": "Monday",
    "distractors": [
      "Sunday",
      "Tuesday",
      "Wednesday"
    ],
    "explanation": "Yesterday = Thursday → Today = Friday. 10 days = 1 week + 3 days. Friday + 3 days = Monday.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the missing number in the pattern: (2, 6, 12), (3, 9, 18), (4, 12, ?)",
    "correct": "24",
    "distractors": [
      "16",
      "20",
      "28"
    ],
    "explanation": "Each triplet follows (n, 3n, 6n). For n = 4, 6 × 4 = 24.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Removing the first letter of which word leaves a true palindrome (reads the same forwards and backwards)?",
    "correct": "SNOON",
    "distractors": [
      "BRAIN",
      "STONE",
      "CHAIR"
    ],
    "explanation": "Removing 'S' from SNOON leaves NOON, which reads the same forwards and backwards.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A snail climbs 3 meters up a wall during the day and slips 1 meter down each night. Starting from the bottom of a 9-meter wall, on which day does it reach the top?",
    "correct": "Day 4",
    "distractors": [
      "Day 3",
      "Day 5",
      "Day 6"
    ],
    "explanation": "After 3 days and nights it is at 3 × (3 − 1) = 6 meters. On Day 4 it climbs 3 meters to reach 9 meters.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "Find the next pair: Z1, Y3, X5, W7, ?",
    "correct": "V9",
    "distractors": [
      "U9",
      "V8",
      "W9"
    ],
    "explanation": "Letters move backward (Z, Y, X, W → V) and numbers increase by 2 (1, 3, 5, 7 → 9).",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "In a code, 'BLUE' is written as 'EULB'. How is 'GREEN' written?",
    "correct": "NEERG",
    "distractors": [
      "NEEGR",
      "GNEER",
      "REENG"
    ],
    "explanation": "The word is simply reversed letter-for-letter.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 1,
    "optionType": "text",
    "question": "A digital clock shows 10:10. How many minutes until it next shows a time whose digits are all the same (like 11:11)?",
    "correct": "61",
    "distractors": [
      "51",
      "60",
      "71"
    ],
    "explanation": "From 10:10 to 11:11 is 1 hour and 1 minute = 61 minutes.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "If a # b = a² − b, what is (4 # 5) # 6?",
    "correct": "115",
    "distractors": [
      "11",
      "109",
      "121"
    ],
    "explanation": "First, 4 # 5 = 4² − 5 = 16 − 5 = 11. Then 11 # 6 = 11² − 6 = 121 − 6 = 115.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A 3×3×3 cube is painted blue on all faces and cut into 27 unit cubes. How many unit cubes have EXACTLY 2 blue faces?",
    "correct": "12",
    "distractors": [
      "6",
      "8",
      "24"
    ],
    "explanation": "Cubes with 2 painted faces sit along the 12 edges (excluding corners). Each edge has 3 − 2 = 1 such cube, so 12 × 1 = 12.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "What is the acute angle between the hour and minute hands of a clock at 4:20?",
    "correct": "10°",
    "distractors": [
      "0°",
      "15°",
      "20°"
    ],
    "explanation": "Minute hand at 20 min = 120°. Hour hand at 4:20 = 4×30 + 20×0.5 = 130°. Difference = 130° − 120° = 10°.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a 3×3 number grid, each row follows the same rule: Row 1: [3, 5, 19], Row 2: [4, 6, 28], Row 3: [5, 7, ?]. What is the missing number?",
    "correct": "39",
    "distractors": [
      "35",
      "37",
      "41"
    ],
    "explanation": "Rule: (first × second) + first + 1? Check: 3×5 + 4 = 19, 4×6 + 4 = 28 -> simply (first × second) + 4! So 5×7 + 4 = 39.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Find the next term in the series: B2D, E4G, H6J, K8M, ?",
    "correct": "N10P",
    "distractors": [
      "M10O",
      "N10O",
      "O10Q"
    ],
    "explanation": "First letters +3 (B, E, H, K → N); numbers +2 (2, 4, 6, 8 → 10); last letters +3 (D, G, J, M → P).",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "If '+' means '×', '−' means '÷', '×' means '−', and '÷' means '+', what is the value of: 12 ÷ 8 + 3 − 4 × 2?",
    "correct": "16",
    "distractors": [
      "12",
      "14",
      "18"
    ],
    "explanation": "Substitute operators: 12 + 8 × 3 ÷ 4 − 2 = 12 + (24 ÷ 4) − 2 = 12 + 6 − 2 = 16.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A cube has faces numbered 1 to 6. View 1 shows 1 (top), 2 (front), 3 (right). View 2 shows 1 (top), 3 (front), 5 (right). Which number is opposite to 2?",
    "correct": "5",
    "distractors": [
      "3",
      "4",
      "6"
    ],
    "explanation": "Rotating View 1 90° left around the vertical axis moves 3 from right to front and brings the face opposite 2 to the right. Thus 5 is opposite 2.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a code, 'TIME' = 47 and 'WORK' = 67 (sum of A=1..Z=26). What is 'REST'?",
    "correct": "62",
    "distractors": [
      "58",
      "60",
      "64"
    ],
    "explanation": "Verify: T(20)+I(9)+M(13)+E(5)=47; W(23)+O(15)+R(18)+K(11)=67. So R(18)+E(5)+S(19)+T(20) = 62.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A book has 150 pages numbered 1 to 150. How many times does the digit '7' appear in the page numbers?",
    "correct": "25",
    "distractors": [
      "20",
      "24",
      "26"
    ],
    "explanation": "Units digit 7: 7,17,...,147 (15 times). Tens digit 7: 70–79 (10 times). Total = 15 + 10 = 25.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "If 2 cats catch 2 mice in 2 minutes, how many cats are needed to catch 18 mice in 6 minutes?",
    "correct": "6",
    "distractors": [
      "3",
      "9",
      "18"
    ],
    "explanation": "Rate per cat = 1 mouse per 2 minutes = 0.5 mice/min. In 6 minutes, 1 cat catches 3 mice. For 18 mice, 18 ÷ 3 = 6 cats.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A father is 36 and his daughter is 8. In how many years will the father be 3 times as old as his daughter?",
    "correct": "6",
    "distractors": [
      "4",
      "5",
      "8"
    ],
    "explanation": "36 + x = 3(8 + x) → 36 + x = 24 + 3x → 2x = 12 → x = 6 years.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "Which 3-letter word can be placed after 'SUN', 'MOON', and 'STAR' to form three valid compound words (or common phrases)?",
    "correct": "LIT",
    "distractors": [
      "SET",
      "RAY",
      "DAY"
    ],
    "explanation": "SUNLIT, MOONLIT, and STARLIT are all valid English words.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "In a sequence of days, Monday=1, Tuesday=2, ..., Sunday=7. If Day X + 45 days = Thursday (4), what day of the week is Day X?",
    "correct": "Monday",
    "distractors": [
      "Sunday",
      "Tuesday",
      "Saturday"
    ],
    "explanation": "45 ≡ 3 (mod 7). Day X + 3 ≡ 4 (mod 7) → Day X ≡ 1 (mod 7), which is Monday.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "A rectangular sheet of paper 12 cm × 8 cm is folded in half along its longer side, then folded in half again along its new longer side. What is the perimeter of the resulting rectangle?",
    "correct": "20 cm",
    "distractors": [
      "16 cm",
      "24 cm",
      "28 cm"
    ],
    "explanation": "12 × 8 folded along the 12 cm side gives 6 × 8. Folded along the 8 cm side gives 6 × 4. Perimeter = 2(6 + 4) = 20 cm.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 2,
    "optionType": "text",
    "question": "If 'WATER' is coded as 'XBUFS' and 'FIRE' is coded as 'GJSF', how is 'EARTH' coded?",
    "correct": "FBSUI",
    "distractors": [
      "FBSUJ",
      "DBQSG",
      "FCTVI"
    ],
    "explanation": "Each letter shifts by +1: E→F, A→B, R→S, T→U, H→I gives FBSUI.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In the cryptarithmetic sum AB + BA = 132 (where A and B are distinct non-zero digits), how many different pairs (A, B) satisfy this equation?",
    "correct": "6",
    "distractors": [
      "4",
      "5",
      "8"
    ],
    "explanation": "11(A + B) = 132 → A + B = 12. Valid distinct non-zero digit pairs (A, B): (3,9), (4,8), (5,7), (7,5), (8,4), (9,3) — 6 pairs.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A 4×4×4 cube is painted green on all faces and sliced into 64 unit cubes. How many unit cubes have NO green paint on any face?",
    "correct": "8",
    "distractors": [
      "4",
      "12",
      "16"
    ],
    "explanation": "Unpainted cubes form the interior (n − 2)³ = (4 − 2)³ = 2³ = 8 cubes.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "At what time between 2:00 and 3:00 do the hour and minute hands of a clock overlap (0° apart)?",
    "correct": "2:10 10/11",
    "distractors": [
      "2:10",
      "2:11",
      "2:12 5/11"
    ],
    "explanation": "At 2:00 the hour hand is 60° ahead. Relative speed = 5.5°/min. Overlap occurs at 60 / 5.5 = 120/11 = 10 10/11 minutes past 2.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Define f(n) = n/2 if n is even, and 3n + 1 if n is odd. Starting with 7 as the 1st term, what is the 6th term?",
    "correct": "52",
    "distractors": [
      "17",
      "26",
      "34"
    ],
    "explanation": "1st: 7, 2nd: 22, 3rd: 11, 4th: 34, 5th: 17, 6th: 3(17) + 1 = 52.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A 3×3 magic square uses the numbers 1 through 9 once each so every row, column, and diagonal sums to 15. What number MUST sit in the center cell?",
    "correct": "5",
    "distractors": [
      "3",
      "4",
      "6"
    ],
    "explanation": "Total sum of 1..9 is 45. Four lines pass through the center (row, column, 2 diagonals) summing to 60, covering all cells once plus the center 3 extra times: 45 + 3c = 60 → c = 5.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Find the next term in the alphanumeric series: Z2A, X4D, V8G, T16J, ?",
    "correct": "R32M",
    "distractors": [
      "R32L",
      "S32M",
      "R24M"
    ],
    "explanation": "First letter −2 (Z,X,V,T→R); number ×2 (2,4,8,16→32); last letter +3 (A,D,G,J→M).",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "Two cyclists start at opposite ends of a 60 km road, riding toward each other at 15 km/h each. A fly starts at one cyclist and flies back and forth between them at 25 km/h until they meet. What total distance does the fly travel?",
    "correct": "50 km",
    "distractors": [
      "40 km",
      "60 km",
      "75 km"
    ],
    "explanation": "Combined cyclist speed = 30 km/h, so they meet in 60 ÷ 30 = 2 hours. In 2 hours, the fly covers 25 × 2 = 50 km.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a code, '134' means 'good and tasty', '478' means 'see good pictures', and '729' means 'pictures are faint'. Which digit stands for 'see'?",
    "correct": "8",
    "distractors": [
      "4",
      "7",
      "9"
    ],
    "explanation": "4 is common to '134' and '478' → 'good'. 7 is common to '478' and '729' → 'pictures'. Thus 8 in '478' stands for 'see'.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A 4×4×4 cube is painted on all faces and cut into 64 unit cubes. How many unit cubes have EXACTLY 1 painted face?",
    "correct": "24",
    "distractors": [
      "16",
      "20",
      "32"
    ],
    "explanation": "1-face cubes sit in the center of each of the 6 faces: 6 × (4 − 2)² = 6 × 4 = 24.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "If 5x + 3y = 31 and x, y are positive integers, what is x + y?",
    "correct": "7",
    "distractors": [
      "6",
      "8",
      "9"
    ],
    "explanation": "Testing y = 1..9 for 31 − 3y divisible by 5: y=2 → 31−6=25 → x=5 (only positive solution). Thus x + y = 5 + 2 = 7.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A clock loses 4 minutes every hour, and another clock gains 2 minutes every hour. Both are set correctly at 12:00 noon. After how many hours will they first be 1 hour apart?",
    "correct": "10 hours",
    "distractors": [
      "8 hours",
      "12 hours",
      "15 hours"
    ],
    "explanation": "They separate by 4 + 2 = 6 minutes per hour. To be 60 minutes apart takes 60 ÷ 6 = 10 hours.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a row of 40 trees, an oak is 12th from the left and a pine is 15th from the right. How many trees are between them?",
    "correct": "13",
    "distractors": [
      "12",
      "14",
      "15"
    ],
    "explanation": "Pine from left = 40 − 15 + 1 = 26th. Trees strictly between 12th and 26th = 26 − 12 − 1 = 13.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "If A * B = A² + B² − AB, what is 5 * 3?",
    "correct": "19",
    "distractors": [
      "16",
      "21",
      "25"
    ],
    "explanation": "5² + 3² − (5 × 3) = 25 + 9 − 15 = 19.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "A palindrome number reads the same forwards and backwards (e.g., 121). How many 3-digit palindrome numbers are there?",
    "correct": "90",
    "distractors": [
      "81",
      "99",
      "100"
    ],
    "explanation": "Form ABA: A has 9 choices (1–9), B has 10 choices (0–9), and the units digit is fixed as A. Total = 9 × 10 = 90.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 3,
    "optionType": "text",
    "question": "In a group of 7 people, each person sends a message to every other person once. How many total messages are sent?",
    "correct": "42",
    "distractors": [
      "21",
      "35",
      "49"
    ],
    "explanation": "Each of the 7 people sends 6 messages: 7 × 6 = 42.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In the cryptarithmetic addition SEND + MORE = MONEY (distinct digits 0–9, S≠0, M≠0), what is the value of the digit E?",
    "correct": "5",
    "distractors": [
      "4",
      "6",
      "7"
    ],
    "explanation": "M=1, S=9, O=0. From E+0(+1)=N and N+R(+1)=E+10, we get R=8 (with carry 1 into tens), D+E=10+Y. Solving yields 9567 + 1085 = 10652, so E = 5.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A 5×5×5 cube is painted red on 4 side faces and blue on the top and bottom faces, then cut into 125 unit cubes. How many unit cubes have BOTH red and blue paint?",
    "correct": "32",
    "distractors": [
      "24",
      "36",
      "40"
    ],
    "explanation": "A unit cube has both red and blue paint only if it lies on the perimeter of the top or bottom layer. Each 5×5 layer has 5² − 3² = 16 perimeter cubes. Since there are two such layers, the total is 16 + 16 = 32.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Two clocks are set correctly at 12:00 noon. Clock A gains 3 minutes per hour, and Clock B loses 2 minutes per hour. How many days until both clocks next show the exact same time?",
    "correct": "6 days",
    "distractors": [
      "5 days",
      "10 days",
      "12 days"
    ],
    "explanation": "They diverge by 5 minutes per hour. On a 12-hour clock face, they next show the same time when separated by 12 hours = 720 minutes: 720 ÷ 5 = 144 hours = 6 days.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In a 23-matchstick game, two players take turns removing 1, 2, or 3 matchsticks. The player forced to take the LAST matchstick loses. Going first, how many should you take to guarantee a win?",
    "correct": "2",
    "distractors": [
      "1",
      "3",
      "No winning move exists"
    ],
    "explanation": "To force your opponent to take the last matchstick, leave them with 4k + 1 (1, 5, 9, 13, 17, 21). From 23, take 2 to leave 21.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Define x ◇ y = (x + y) / (1 − xy) for xy ≠ 1. What is (1 ◇ 2) ◇ 3?",
    "correct": "0",
    "distractors": [
      "-1",
      "1",
      "3"
    ],
    "explanation": "First, 1 ◇ 2 = (1 + 2) / (1 − 2) = −3. Then (−3) ◇ 3 = (−3 + 3) / (1 − (−9)) = 0 / 10 = 0.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A 6-digit number ABCDEF multiplied by 3 gives BCDEFA (where A=1). What is the digit F?",
    "correct": "7",
    "distractors": [
      "3",
      "5",
      "9"
    ],
    "explanation": "This is the cyclic number 142857: 142857 × 3 = 428571. Thus F = 7.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "How many times in a 24-hour day are the hour and minute hands of an analog clock at right angles (90°) to each other?",
    "correct": "44",
    "distractors": [
      "22",
      "24",
      "48"
    ],
    "explanation": "In every 12 hours, the hands are at 90° exactly 22 times (not 24, because 3:00 and 9:00 are shared boundaries). In 24 hours, 22 × 2 = 44 times.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In a certain language, '157' = 'mother always loving', '619' = 'loving cute baby', '952' = 'mother cute child'. Which digit means 'always'?",
    "correct": "7",
    "distractors": [
      "1",
      "5",
      "9"
    ],
    "explanation": "'loving' = 1 (in 157 and 619); 'mother' = 5 (in 157 and 952). Thus 'always' in 157 must be 7.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A 100-meter train enters a 400-meter tunnel at 60 km/h. How many seconds elapse from the moment the front enters until the rear exits?",
    "correct": "30 seconds",
    "distractors": [
      "24 seconds",
      "25 seconds",
      "36 seconds"
    ],
    "explanation": "Total distance = 100 + 400 = 500 m. Speed = 60 km/h = 50/3 m/s. Time = 500 ÷ (50/3) = 30 seconds.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "Four prisoners stand on steps 1–4; a wall separates step 1 from steps 2–4 (2 sees 3,4; 3 sees 4; 4 and 1 see no one). Two wear black hats, two wear white hats. No one speaks until sure of their own hat. Who can deduce their hat color first?",
    "correct": "Prisoner 2 (if 3 and 4 match) or Prisoner 3 (if 3 and 4 differ)",
    "distractors": [
      "Always Prisoner 4",
      "Always Prisoner 1",
      "No one can ever be sure"
    ],
    "explanation": "If Prisoners 3 and 4 wear the same color, Prisoner 2 can deduce that his own hat is the opposite color, because exactly two hats of each color are worn. If their hats differ, Prisoner 2 cannot determine his color and remains silent. Prisoner 3 hears this silence and deduces that his own hat must be opposite to Prisoner 4's hat. Therefore, Prisoner 2 speaks first if 3 and 4 match; otherwise, Prisoner 3 speaks first.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "How many triangles of all sizes are in a regular pentagon with all 5 of its diagonals drawn (a pentagram inscribed in a pentagon)?",
    "correct": "35",
    "distractors": [
      "25",
      "30",
      "40"
    ],
    "explanation": "Count by vertices: 10 small (5 outer points + 5 inner), 10 medium (2-part), 10 large (formed by 1 side + 2 diagonals), 5 spanning (formed by 2 sides + 1 diagonal) = 35 triangles.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "In a sequence, T₁ = 1, T₂ = 2, and Tₙ = Tₙ₋₁ × Tₙ₋₂ + 1 for n ≥ 3. What is the remainder when T₅ is divided by 7?",
    "correct": "1",
    "distractors": [
      "0",
      "3",
      "5"
    ],
    "explanation": "T₃ = 1×2 + 1 = 3; T₄ = 2×3 + 1 = 7; T₅ = 3×7 + 1 = 22. Dividing 22 by 7 leaves remainder 1.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A 3-digit base-10 number equals the sum of the factorials of its digits (e.g., 1! + 4! + 5!). What is this unique 3-digit number?",
    "correct": "145",
    "distractors": [
      "125",
      "245",
      "405"
    ],
    "explanation": "1! + 4! + 5! = 1 + 24 + 120 = 145 (a factorion).",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "If 12% of A equals 15% of B, and 20% of B equals 25% of C, what is the ratio A : C?",
    "correct": "25:16",
    "distractors": [
      "16:25",
      "5:4",
      "4:5"
    ],
    "explanation": "0.12A = 0.15B → A = (5/4)B. 0.20B = 0.25C → B = (5/4)C. Thus A = (25/16)C, so A : C = 25 : 16.",
    "diagram": null
  },
  {
    "category": "Mixed Reasoning",
    "difficulty": 4,
    "optionType": "text",
    "question": "A snail is at one corner of a 1×1×1 unit cube and wants to crawl to the diametrically opposite corner along the surface. What is the shortest possible path length?",
    "correct": "√5",
    "distractors": [
      "√3",
      "1 + √2",
      "3"
    ],
    "explanation": "Unfolding two adjacent faces into a 2×1 rectangle, the straight-line diagonal from corner to opposite corner has length √(2² + 1²) = √5.",
    "diagram": null
  }
];

  RAW_QUESTIONS.forEach(addBankEntry);

  // Validate the intended bank structure before wiring the interface.
  const counts = Object.fromEntries(CATEGORIES.map(c => [c, QUESTION_BANK.filter(q => q.category === c).length]));
  const levelCounts = [1, 2, 3, 4].map(d => QUESTION_BANK.filter(q => q.difficulty === d).length);
  if (QUESTION_BANK.length !== 300 || CATEGORIES.some(c => counts[c] !== 60) || levelCounts.some(c => c !== 75)) {
    throw new Error("Question bank validation failed: expected 300 questions (60 per category, 75 per level).");
  }

  // -----------------------------------------------------------------------
  // QUIZ STATE AND DOM
  // -----------------------------------------------------------------------
   const LEVEL_STORAGE_KEY = "calcconvert_iq_unlocked_level";

  function getSavedLevel() {
    try {
      const saved = Number(localStorage.getItem(LEVEL_STORAGE_KEY));
      return Number.isInteger(saved) && saved >= 1 && saved <= 4 ? saved : 1;
    } catch (e) {
      return 1;
    }
  }

  function saveUnlockedLevel(level) {
    try {
      const saved = getSavedLevel();
      localStorage.setItem(
        LEVEL_STORAGE_KEY,
        String(Math.max(saved, Math.min(4, level)))
      );
    } catch (e) {}
  }

  let currentLevel = getSavedLevel();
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
    const targetLevel = Math.min(4, Math.max(1, currentLevel));
    let available = QUESTION_BANK.filter(q => q.difficulty === targetLevel && !usedQuestionIds.has(q.id));
    const corePoolTooSmall = CORE_CATEGORIES.some(category => available.filter(q => q.category === category).length < 2);
    const mixedPoolTooSmall = available.filter(q => q.category === "Mixed Reasoning").length < 2;
    if (available.length < 10 || corePoolTooSmall || mixedPoolTooSmall) {
      // Once the unused pool for this level is too small for a balanced attempt, reset used IDs for this level.
      QUESTION_BANK.filter(q => q.difficulty === targetLevel).forEach(q => usedQuestionIds.delete(q.id));
      available = QUESTION_BANK.filter(q => q.difficulty === targetLevel);
    }
    const chosen = [];
    CORE_CATEGORIES.forEach(category => {
      const pool = shuffle(available.filter(q => q.category === category));
      chosen.push(...pool.slice(0, 2));
    });
    const mixedPool = shuffle(available.filter(q => q.category === "Mixed Reasoning"));
    const extras = mixedPool.slice(0, 2);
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
    if (levelLabel) levelLabel.textContent = `Level ${currentLevel} (${LEVEL_NAMES[currentLevel] || "Expert"})`;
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
    if (correct >= 8 && currentLevel < 4) {
  saveUnlockedLevel(currentLevel + 1);
}
    scoreDisplay.textContent = `${correct} / ${total}`;
    percentageDisplay.textContent = `${pct}%`;
    correctCountEl.textContent = `Correct: ${correct}`;
    incorrectCountEl.textContent = `Incorrect: ${total - correct}`;
    performanceSummary.textContent = correct >= 8
      ? (currentLevel < 4
          ? `Excellent work! You passed Level ${currentLevel} (${LEVEL_NAMES[currentLevel]}). You can move to the next level.`
          : `Outstanding! You mastered Level 4 (Expert)!`)
      : `You scored ${correct} out of ${total}. Review the explanations and try this level again.`;
    if (categoryPerformance) {
      categoryPerformance.innerHTML = "";
      CATEGORIES.forEach(c => {
        const item = byCategory[c];
        if (item.total > 0) {
          const span = document.createElement("span");
          span.className = "category-result";
          span.textContent = `${c}: ${item.right}/${item.total}`;
          categoryPerformance.appendChild(span);
        }
      });
    }
    if (nextLevelBtn) nextLevelBtn.classList.toggle("hidden", correct < 8 || currentLevel >= 4);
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
    currentLevel = Math.min(4, currentLevel + 1);
    saveUnlockedLevel(currentLevel);
    startTest();
  }

  startBtn.addEventListener("click", startTest);
  prevBtn.addEventListener("click", handlePrev);
  nextBtn.addEventListener("click", handleNext);
  submitBtn.addEventListener("click", handleSubmit);
  restartBtn.addEventListener("click", startTest);
  if (nextLevelBtn) nextLevelBtn.addEventListener("click", goNextLevel);
})();
