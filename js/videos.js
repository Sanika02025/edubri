document.addEventListener("DOMContentLoaded", function () {
  // Set initial active tabs
  document.querySelectorAll('.tabs').forEach((tabGroup) => {
    if(tabGroup.children.length > 0) {
      tabGroup.children[0].classList.add('active');
    }
  });
  updateVideo();
});

function generateSummary(){
  let text = "Addition means combining objects. Example: 2 apples + 2 apples = 4 apples.";
  document.getElementById("summary").innerText = text;
  window.summaryText = text;
}

function speak(text){
  let msg = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(msg);
}

let currentSubject = "maths";
let currentClass = 1;

const videos = {
  maths: {
    1: {
      title: "Addition Basics",
      file: "videos/maths/addsub.mp4",
      summary: "Addition means putting things together like apples + apples = more apples."
    }
  },
  english: {
    1: null
  }
};

function loadSubject(sub) {
  currentSubject = sub;
  
  // Update active tab UI
  let subjectTabs = document.querySelectorAll('.tabs')[0].querySelectorAll('button');
  subjectTabs.forEach(btn => btn.classList.remove('active'));
  subjectTabs.forEach(btn => {
    if(btn.innerText.toLowerCase() === sub) btn.classList.add('active');
  });

  updateVideo();
}

function loadClass(c) {
  currentClass = c;
  
  // Update active tab UI
  let classTabs = document.querySelectorAll('.tabs')[1].querySelectorAll('button');
  classTabs.forEach(btn => btn.classList.remove('active'));
  classTabs.forEach(btn => {
    if(btn.innerText.toLowerCase() === "class " + c) btn.classList.add('active');
  });

  updateVideo();
}

function updateVideo() {
  let data = videos[currentSubject] ? videos[currentSubject][currentClass] : null;

  if (!data) {
    document.getElementById("title").innerText = "Coming Soon";
    document.getElementById("summary").innerText = "No video yet for this section.";
    document.getElementById("videoPlayer").src = "";
    document.getElementById("videoPlayer").style.display = "none";
    return;
  }

  document.getElementById("videoPlayer").style.display = "block";
  document.getElementById("videoPlayer").src = data.file;
  document.getElementById("title").innerText = data.title;
  document.getElementById("summary").innerText = data.summary;
}

function speakSummary() {
  let text = document.getElementById("summary").innerText;
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}