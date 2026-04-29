let subject = "maths";
let classLevel = 1;

const videos = {
  maths: {
    1: {
      title: "Addition Basics",
      file: "videos/maths/addsub.mp4",
      summary: "Addition means putting things together."
    },
    2: {
      title: "Subtraction Basics",
      file: "videos/maths/subtraction.mp4",
      summary: "Subtraction means taking away objects."
    }
  },

  english: {
    1: {
      title: "English Alphabets",
      file: "videos/english/alphabets.mp4",
      summary: "A for Apple, B for Ball, C for Cat, D for Dog."
    },
    2: {
      title: "Basic English Words",
      file: "videos/english/words.mp4",
      summary: "Learn simple daily English words."
    }
  }
};

function loadSubject(s) {
  subject = s;
  updateVideo();
}

function loadClass(c) {
  classLevel = c;
  updateVideo();
}

function updateVideo() {
  let data = videos[subject]?.[classLevel];

  if (!data) {
    document.getElementById("title").innerText = "Coming Soon";
    document.getElementById("summary").innerText = "No video available.";
    document.getElementById("videoPlayer").src = "";
    return;
  }

  document.getElementById("videoPlayer").src = data.file;
  document.getElementById("title").innerText = data.title;
  document.getElementById("summary").innerText = data.summary;
}

function speakSummary() {
  let text = document.getElementById("summary").innerText;
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

document.addEventListener("DOMContentLoaded", updateVideo);