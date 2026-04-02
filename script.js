
// ================= VARIABLES =================
let currentQuestion = 0;
let score = 0;
let selectedCategory = "";
let answered = false;
let correctCount = 0;
let wrongCount = 0;

// ================= FIRST PAGE BACKGROUND (PUZZLE) =================
document.body.style.background = `
  linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
  url('https://images.unsplash.com/photo-1606166325683-e6a7f9fbb0d6') no-repeat center/cover
`;

// ================= CATEGORY BACKGROUNDS =================
const categoryBackgrounds = {

  fun: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1506765515384-028b60a970df",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    "https://images.unsplash.com/photo-1495567720989-cebdbdd97913"
  ],

  ds: [
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd",
    "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    "https://images.unsplash.com/photo-1484417894907-623942c8ee29"
  ],

  wt: [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
    "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd"
  ],

  gk: [
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    "https://images.unsplash.com/photo-1506765515384-028b60a970df",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7"
  ]
};

// ================= QUESTIONS =================
const questions = {
  ds: [
    { q: "What is a stack?", o: ["FIFO", "LIFO", "Queue", "Tree"], a: 1 },
    { q: "Queue follows?", o: ["FIFO", "LIFO", "Tree", "Graph"], a: 0 },
    { q: "Binary tree has max children?", o: ["1", "2", "3", "4"], a: 1 },
    { q: "Linked list uses?", o: ["Array", "Pointers", "Stack", "Queue"], a: 1 },
    { q: "Searching fastest?", o: ["Linear", "Binary", "Bubble", "Merge"], a: 1 },
    { q: "Stack operation?", o: ["Push", "Pop", "Both", "None"], a: 2 },
    { q: "Graph has?", o: ["Nodes", "Edges", "Both", "None"], a: 2 },
    { q: "Tree root?", o: ["Top node", "Leaf", "Edge", "None"], a: 0 },
    { q: "Array index starts?", o: ["0", "1", "2", "-1"], a: 0 },
    { q: "DFS uses?", o: ["Stack", "Queue", "Array", "None"], a: 0 }
  ],

  wt: [
    { q: "HTML stands for?", o: ["Hyper Text Markup Language", "High Text", "Hyper Tab", "None"], a: 0 },
    { q: "CSS used for?", o: ["Logic", "Design", "Database", "Server"], a: 1 },
    { q: "JS is?", o: ["Language", "Database", "OS", "None"], a: 0 },
    { q: "Tag for link?", o: ["<a>", "<p>", "<h1>", "<div>"], a: 0 },
    { q: "CSS property?", o: ["color", "loop", "if", "var"], a: 0 },
    { q: "JS keyword?", o: ["let", "int", "float", "char"], a: 0 },
    { q: "HTML tag?", o: ["<body>", "print", "scan", "loop"], a: 0 },
    { q: "Server language?", o: ["PHP", "HTML", "CSS", "None"], a: 0 },
    { q: "Frontend?", o: ["UI", "DB", "Server", "None"], a: 0 },
    { q: "Backend?", o: ["Server", "UI", "Design", "None"], a: 0 }
  ],

  fun: [
    { q: "Color of sky?", o: ["Blue", "Green", "Red", "Yellow"], a: 0 },
    { q: "2+2?", o: ["3", "4", "5", "6"], a: 1 },
    { q: "Animal king?", o: ["Lion", "Tiger", "Dog", "Cat"], a: 0 },
    { q: "Opposite hot?", o: ["Cold", "Warm", "Cool", "Heat"], a: 0 },
    { q: "Sun rises in?", o: ["East", "West", "North", "South"], a: 0 },
    { q: "Water freezes at?", o: ["0°C", "100°C", "50°C", "10°C"], a: 0 },
    { q: "Fastest animal?", o: ["Cheetah", "Lion", "Dog", "Cat"], a: 0 },
    { q: "Primary color?", o: ["Red", "Black", "White", "Gray"], a: 0 },
    { q: "5x5?", o: ["25", "20", "30", "15"], a: 0 },
    { q: "Rainbow colors?", o: ["7", "5", "6", "8"], a: 0 }
  ],

  gk: [
    { q: "Capital of India?", o: ["Delhi", "Mumbai", "Chennai", "Kolkata"], a: 0 },
    { q: "National animal?", o: ["Tiger", "Lion", "Elephant", "Dog"], a: 0 },
    { q: "Largest planet?", o: ["Earth", "Mars", "Jupiter", "Venus"], a: 2 },
    { q: "Water formula?", o: ["H2O", "CO2", "O2", "NaCl"], a: 0 },
    { q: "Independence year?", o: ["1947", "1950", "1930", "1920"], a: 0 },
    { q: "Currency?", o: ["Rupee", "Dollar", "Euro", "Yen"], a: 0 },
    { q: "National bird?", o: ["Peacock", "Sparrow", "Eagle", "Crow"], a: 0 },
    { q: "Sun is?", o: ["Star", "Planet", "Moon", "Asteroid"], a: 0 },
    { q: "Fastest train India?", o: ["Vande Bharat", "Rajdhani", "Shatabdi", "Metro"], a: 0 },
    { q: "PM of India?", o: ["Narendra Modi", "Rahul Gandhi", "APJ Abdul Kalam", "None"], a: 0 }
  ]
};

// ================= START QUIZ =================
function startQuiz(category) {
  selectedCategory = category;
  currentQuestion = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;

  document.getElementById("categoryPage").classList.add("hidden");
  document.getElementById("quizPage").classList.remove("hidden");

  showQuestion();
}

// ================= SHOW QUESTION =================
function showQuestion() {
  answered = false;

  let q = questions[selectedCategory][currentQuestion];
  document.getElementById("question").innerText = q.q;

  // 🎨 Set background based on category + question index
  let bg = categoryBackgrounds[selectedCategory][currentQuestion];

  document.body.style.background = `
    linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
    url('${bg}') no-repeat center/cover
  `;

  let optionsHTML = "";
  q.o.forEach((opt, index) => {
    optionsHTML += `<button class="option-btn" onclick="checkAnswer(this, ${index})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;
}

// ================= CHECK ANSWER =================
function checkAnswer(button, index) {
  if (answered) return;
  answered = true;

  let correctIndex = questions[selectedCategory][currentQuestion].a;
  let buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;

    if (i === correctIndex) {
      btn.style.background = "green";
      btn.style.color = "white";
    }
  });

  if (index === correctIndex) {
    score++;
    correctCount++;
  } else {
    wrongCount++;
    button.style.background = "red";
    button.style.color = "white";
  }
}

// ================= NEXT QUESTION =================
function nextQuestion() {
  if (!answered) {
    alert("Please select an answer!");
    return;
  }

  currentQuestion++;

  if (currentQuestion < 10) {
    showQuestion();
  } else {
    showResult();
  }
}

// ================= RESULT =================
function showResult() {
  document.getElementById("quizPage").classList.add("hidden");
  document.getElementById("resultPage").classList.remove("hidden");

  document.getElementById("score").innerHTML = `
    🎯 Total Score: ${score}/10 <br><br>
    ✅ Correct Answers: ${correctCount} <br>
    ❌ Wrong Answers: ${wrongCount}
  `;
}

// ================= RESTART =================
function restart() {
  location.reload();
}