let index = 0;

const questions = [
  {
    q: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    q: "5 + 3 = ?",
    options: ["6", "7", "8", "9"],
    answer: "8"
  }
];

function load() {
  if(index >= questions.length) {
    document.getElementById("question").innerText = "Quiz Completed! 🎉";
    document.querySelector(".options").style.display = "none";
    document.getElementById("result").innerText = "Great Job!";
    return;
  }

  let q = questions[index];

  document.getElementById("question").innerText = q.q;

  let btns = document.querySelectorAll(".options button");

  btns.forEach((btn, i) => {
    btn.innerText = q.options[i];
    btn.onclick = () => answer(q.options[i]);
  });

  updateBar();
}

function answer(ans) {
  if (ans === questions[index].answer) {
    document.getElementById("result").innerText = "✅ Correct!";
  } else {
    document.getElementById("result").innerText = "❌ Wrong!";
  }

  index++;

  updateBar();

  if (index <= questions.length) {
    setTimeout(() => {
        document.getElementById("result").innerText = "";
        load();
    }, 1000);
  }
}

function updateBar() {
  let bar = document.getElementById("bar");
  if(bar) {
    let progress = Math.min((index / questions.length) * 100, 100);
    bar.style.width = progress + "%";
  }
}

document.addEventListener("DOMContentLoaded", load);