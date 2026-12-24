// 5分間操作がなければ、トップページに戻る（動画の再生中は数えない）
const IDLE_LIMIT_MS = 5 * 60 * 1000;
const videos = Array.from(document.querySelectorAll("video"));
let timerId;

function backToHome() {
  location.href = "index.html";
}

function isVideoPlaying() {
  return videos.some((video) => !video.paused && !video.ended);
}

// 今のタイマーを取り消し、動画が止まっていれば最初から数え直す
function resetTimer() {
  clearTimeout(timerId);

  if (!isVideoPlaying()) {
    timerId = setTimeout(backToHome, IDLE_LIMIT_MS);
  }
}

// 画面の操作
["pointerdown", "scroll", "keydown"].forEach((eventName) => {
  document.addEventListener(eventName, resetTimer, { passive: true });
});

// 動画の再生と停止
videos.forEach((video) => {
  ["play", "pause", "ended"].forEach((eventName) => {
    video.addEventListener(eventName, resetTimer);
  });
});

resetTimer();
