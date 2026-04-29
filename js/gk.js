document.addEventListener("DOMContentLoaded", () => {
  let q = document.getElementById("quote");

  if (q) {
    const quotes = [
      "Learning never stops!",
      "Be curious every day!",
      "Small steps lead to big success!"
    ];

    let day = new Date().getDate();
    q.innerText = quotes[day % quotes.length];
  }
});

function flip(card) {
  card.classList.toggle("flipped");
}

function speak(text) {
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}