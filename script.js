const QUESTIONS = [
  {
    id: 1,
    videoSrc: "./videos/happy.mp4",
    answer: "喜悅",
    description: "第 1 題",
    feedbackWrong: "當出現喜悅微表情時，會自然擠出魚尾紋或兩邊嘴角同時上翹。",
  },
  {
    id: 2,
    videoSrc: "./videos/angre.mp4",
    answer: "憤怒",
    description: "第 2 題",
    feedbackWrong: "當出現憤怒微表情時，眉毛會下降並拉在一起，嘴巴會緊閉縮小。",
  },
  {
    id: 3,
    videoSrc: "./videos/sadness.mp4",
    answer: "悲傷",
    description: "第 3 題",
    feedbackWrong: "當出現悲傷微表情時，最民顯得便是八字眉了，並且嘴角會下降。",
  },
  {
    id: 4,
    videoSrc: "./videos/comtempt.mp4",
    answer: "輕蔑",
    description: "第 4 題",
    feedbackWrong: "當出現輕蔑微表情時，最明顯的是單邊嘴角翹起。",
  },
  {
    id: 5,
    videoSrc: "./videos/disgust.mp4",
    answer: "厭惡",
    description: "第 5 題",
    feedbackWrong: "當出現厭惡微表情時，鼻子會皺起，下嘴唇提高。",
  },
  {
    id: 6,
    videoSrc: "./videos/surpries.mp4",
    answer: "驚訝",
    description: "第 6 題",
    feedbackWrong: "當驚訝微表情出現時，眼睛、嘴巴會張大，眉毛會上抬。",
  },
];

const EMOTIONS = ["喜悅", "憤怒", "悲傷", "厭惡", "驚訝", "輕蔑"];

const player = document.getElementById("player");
const playerSource = document.getElementById("playerSource");
const qIndexEl = document.getElementById("qIndex");
const scoreEl = document.getElementById("score");
const promptTextEl = document.getElementById("promptText");
const feedbackLineEl = document.getElementById("feedbackLine");
const detailLineEl = document.getElementById("detailLine");
const btnReplay = document.getElementById("btnReplay");
const btnNext = document.getElementById("btnNext");

let current = 0;
let score = 0;
let answered = false;

function setFeedback(type, mainText, detailText = "") {
  feedbackLineEl.classList.remove("ok", "bad");
  if (type === "ok") feedbackLineEl.classList.add("ok");
  if (type === "bad") feedbackLineEl.classList.add("bad");
  feedbackLineEl.textContent = mainText;
  detailLineEl.textContent = detailText;
}

function loadQuestion(index) {
  const q = QUESTIONS[index];
  answered = false;

  qIndexEl.textContent = `第 ${index + 1} / ${QUESTIONS.length} 題`;
  scoreEl.textContent = `分數：${score}`;
  promptTextEl.textContent = q.description || "請觀察表情，選擇最符合的情緒。";

  player.pause();
  player.currentTime = 0;
  playerSource.src = q.videoSrc; 
  player.load();

  setFeedback("info", "請播放影片並作答。", "");
}

function handleAnswer(chosenEmotion) {
  const q = QUESTIONS[current];

  if (answered) {
    setFeedback("info", `你已經作答過了（你選：${chosenEmotion}）。`, "可以按「下一題」繼續。");
    return;
  }

  if (!EMOTIONS.includes(chosenEmotion)) return;

  if (chosenEmotion === q.answer) {
    answered = true;
    score += 1;
    scoreEl.textContent = `分數：${score}`;
    setFeedback("ok", "答對了 ✅", `正確答案：${q.answer}`);
  } else {
    answered = true;
    setFeedback(
      "bad",
      "答錯了 ❌",
      `你選：${chosenEmotion}\n正確：${q.answer}\n\n回饋：${q.feedbackWrong || "TODO：請在題庫填入錯誤回饋文字"}`
    );
  }
}

function nextQuestion() {
  if (current < QUESTIONS.length - 1) {
    current += 1;
    loadQuestion(current);
  } else {
    player.pause();
    setFeedback(
      "ok",
      "完成全部題目 🎉",
      `你的分數：${score} / ${QUESTIONS.length}`
    );
    btnNext.disabled = true;
  }
}

document.querySelectorAll(".choice").forEach(btn => {
  btn.addEventListener("click", () => {
    const emotion = btn.getAttribute("data-emotion");
    handleAnswer(emotion);
  });
});

btnReplay.addEventListener("click", () => {
  player.currentTime = 0;
  player.play().catch(() => {});
});

btnNext.addEventListener("click", () => {
  nextQuestion();
});
loadQuestion(current);
