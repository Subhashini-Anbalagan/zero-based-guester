// ================= ELEMENTS =================
const videoElement = document.getElementById("webcam");
const canvasElement = document.getElementById("canvas");
const canvasCtx = canvasElement.getContext("2d");

const startBtn = document.getElementById("startBtn");
const resultDiv = document.getElementById("result");
const aiGestureDiv = document.getElementById("ai-gesture");
const userGestureDiv = document.getElementById("user-gesture");
const countdownDiv = document.getElementById("countdown");
const timerSpan = document.getElementById("timer");
const scoreValue = document.getElementById("scoreValue");

// ================= GAME STATE =================
let gameRunning = false;
let lastGestureTime = 0;

let userWins = 0;
let aiWins = 0;
const MAX_WINS = 5;

// ================= AUDIO =================
const voiceRPS = new Audio("sounds/rps-voice.mp3");
const winSound  = new Audio("sounds/win.mp3");
const loseSound = new Audio("sounds/lose.mp3");
const tieSound  = new Audio("sounds/tie.mp3");
const bgMusic   = new Audio("sounds/bg-music.mp3");

bgMusic.loop = true;
bgMusic.volume = 0.35;

// ================= GESTURE CLASSIFIER =================
function classifyGesture2D(landmarks) {
  if (!landmarks || landmarks.length !== 21) return null;

  const isExtended = (tip, pip) => landmarks[tip].y < landmarks[pip].y;

  const index = isExtended(8,6);
  const middle = isExtended(12,10);
  const ring = isExtended(16,14);
  const pinky = isExtended(20,18);

  const extendedCount = [index, middle, ring, pinky].filter(Boolean).length;

  if (extendedCount === 0) return "rock";
  if (extendedCount >= 4) return "paper";
  if (index && middle && !ring && !pinky) return "scissors";

  return null;
}

// ================= MEDIAPIPE =================
let hands;

function setupHands() {
  hands = new Hands({
    locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
  });

  hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.6
  });

  hands.onResults(onResults);
}

function onResults(results) {
  canvasCtx.clearRect(0,0,canvasElement.width,canvasElement.height);

  if (results.image) {
    canvasCtx.drawImage(results.image,0,0,canvasElement.width,canvasElement.height);
  }

  if (!gameRunning) return;

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const now = Date.now();
    if (now - lastGestureTime < 1500) return;

    const gesture = classifyGesture2D(results.multiHandLandmarks[0]);
    if (!gesture) return;

    lastGestureTime = now;
    gameRunning = false;

    const aiGesture = ["rock","paper","scissors"][Math.floor(Math.random()*3)];

    userGestureDiv.textContent = `You: ${gesture.toUpperCase()}`;
    aiGestureDiv.textContent = `AI: ${aiGesture.toUpperCase()}`;
    userGestureDiv.classList.remove("hidden");
    aiGestureDiv.classList.remove("hidden");

    let outcome = "";

    if (gesture === aiGesture) {
      outcome = "Tie!";
      tieSound.play().catch(()=>{});
    }
    else if (
      (gesture === "rock" && aiGesture === "scissors") ||
      (gesture === "paper" && aiGesture === "rock") ||
      (gesture === "scissors" && aiGesture === "paper")
    ) {
      outcome = "You Win!";
      userWins++;
      winSound.play().catch(()=>{});
    }
    else {
      outcome = "AI Wins!";
      aiWins++;
      loseSound.play().catch(()=>{});
    }

    resultDiv.textContent = outcome;
    resultDiv.classList.remove("hidden");
    scoreValue.textContent = `${userWins} - ${aiWins}`;

    // ================= CHECK FINAL WINNER =================
    if (userWins === MAX_WINS || aiWins === MAX_WINS) {
      const finalWinner = userWins === MAX_WINS ? "YOU" : "AI";

      localStorage.setItem("finalWinner", finalWinner);
      localStorage.setItem("userWins", userWins);
      localStorage.setItem("aiWins", aiWins);

      resultDiv.textContent = `🏆 ${finalWinner} WON THE GAME!`;

      setTimeout(() => {
        window.location.href = "scoreboard.html";
      }, 2500);

      return;
    }

    startBtn.disabled = false;
  }
}

// ================= COUNTDOWN =================
function startCountdown() {
  let count = 3;
  timerSpan.textContent = count;
  countdownDiv.classList.remove("hidden");

  const interval = setInterval(() => {
    count--;
    if (count > 0) {
      timerSpan.textContent = count;
    } else {
      clearInterval(interval);
      countdownDiv.classList.add("hidden");
      gameRunning = true;
    }
  }, 1000);
}

// ================= START BUTTON =================
startBtn.addEventListener("click", () => {
  startBtn.disabled = true;

  if (bgMusic.paused) bgMusic.play().catch(()=>{});
  voiceRPS.currentTime = 0;
  voiceRPS.play().catch(()=>{});

  resultDiv.classList.add("hidden");
  userGestureDiv.classList.add("hidden");
  aiGestureDiv.classList.add("hidden");

  startCountdown();
});

// ================= CAMERA =================
const camera = new Camera(videoElement, {
  onFrame: async () => {
    if (hands) await hands.send({ image: videoElement });
  },
  width: 640,
  height: 480
});

setupHands();
camera.start();
