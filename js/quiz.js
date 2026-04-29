let subject = "maths";
let classLevel = 1;
let index = 0;
let score = 0;

const quizData = {
  maths: {
    1: [
      { q: "2 + 2 = ?", options: ["3","4","5","6"], answer: 1 },
      { q: "1 + 3 = ?", options: ["2","3","4","5"], answer: 2 },
      { q: "5 - 2 = ?", options: ["1","2","3","4"], answer: 2 },
      { q: "10 - 5 = ?", options: ["3","4","5","6"], answer: 2 },
      { q: "3 + 3 = ?", options: ["5","6","7","8"], answer: 1 }
    ],
    2: [
      { q: "10 + 10 = ?", options: ["10","20","30","40"], answer: 1 },
      { q: "15 - 5 = ?", options: ["5","10","15","20"], answer: 1 },
      { q: "6 + 4 = ?", options: ["8","9","10","11"], answer: 2 }
    ]
  },

  english: {
    1: [
      { q: "A for ?", options: ["Apple","Ball","Cat","Dog"], answer: 0 },
      { q: "B for ?", options: ["Ball","Apple","Cat","Dog"], answer: 0 },
      { q: "C for ?", options: ["Dog","Cat","Apple","Bat"], answer: 1 },
      { q: "D for ?", options: ["Dog","Egg","Fish","Goat"], answer: 0 },
      { q: "E for ?", options: ["Elephant","Dog","Cat","Ant"], answer: 0 }
    ],
    2: [
      { q: "Choose noun:", options: ["Run","Table","Quickly","Happy"], answer: 1 },
      { q: "Opposite of Hot?", options: ["Warm","Cold","Heat","Fire"], answer: 1 },
      { q: "He ___ playing.", options: ["is","are","am","be"], answer: 0 }
    ]
  }
};

function loadQuizSubject(s) {
  subject = s;
  resetQuiz();
}

function loadQuizClass(c) {
  classLevel = c;
  resetQuiz();
}

function resetQuiz() {
  index = 0;
  score = 0;
  document.getElementById("result").innerText = "";
  load();
}

function load() {
  let data = quizData[subject]?.[classLevel];

  if (!data || data.length === 0) {
    document.getElementById("question").innerText = "🚧 Coming Soon...";
    document.getElementById("bar").style.width = "0%";
    return;
  }

  let q = data[index];

  document.getElementById("question").innerText = q.q;

  let btns = document.querySelectorAll(".options button");

  btns.forEach((btn, i) => {
    btn.innerText = q.options[i] || "";
    btn.onclick = () => check(i, q.answer);
  });

  updateBar(data.length);
}

function check(selected, correct) {
  if (selected === correct) {
    score++;
    document.getElementById("result").innerText = "✅ Correct!";
  } else {
    document.getElementById("result").innerText = "❌ Wrong!";
  }

  index++;

  let data = quizData[subject]?.[classLevel];

  if (index < data.length) {
    setTimeout(load, 600);
  } else {
    document.getElementById("result").innerText =
      `🎉 Quiz Completed! Score: ${score}/${data.length}`;
  }

  updateBar(data.length);
}

function updateBar(total) {
  let bar = document.getElementById("bar");
  if (!total) return (bar.style.width = "0%");
  bar.style.width = (index / total) * 100 + "%";
}

document.addEventListener("DOMContentLoaded", load);