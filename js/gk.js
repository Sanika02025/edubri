const facts = [
  { q: "Capital of India?", a: "New Delhi" },
  { q: "Planet we live on?", a: "Earth" },
  { q: "Largest animal?", a: "Blue Whale" },
  { q: "Sun is a?", a: "Star" },
  { q: "5 + 5 = ?", a: "10" },
  { q: "Color of sky?", a: "Blue" },
  { q: "Spider has how many legs?", a: "8" }
];

let current = {};

function loadFact() {
  let i = Math.floor(Math.random() * facts.length);
  current = facts[i];

  document.getElementById("gk-front").innerText = current.q;
  document.getElementById("gk-back").innerText = current.a;
}

function flipCard() {
  document.getElementById("gk-card").classList.toggle("flipped");
}

function nextFact() {
  document.getElementById("gk-card").classList.remove("flipped");
  setTimeout(loadFact, 300);
}

function speak(text) {
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

document.addEventListener("DOMContentLoaded", loadFact);