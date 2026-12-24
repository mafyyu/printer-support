// 手順の動画を左右に切り替えるカルーセル（スワイプは CSS の scroll-snap が担当する）
function setUpCarousel(carousel) {
  const track = carousel.querySelector(".carousel-track");
  const videos = Array.from(track.querySelectorAll("video"));
  const dotList = carousel.querySelector(".carousel-dots");
  const arrows = Array.from(carousel.querySelectorAll(".carousel-arrow"));

  // 今表示している手順の番号（0 始まり）
  function currentIndex() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }

  function showStep(index) {
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }

  // 丸の置き場所（.carousel-dots）があるときだけ、手順の数だけ丸を作る。
  // 丸を押すと、その手順に移動する
  const dots = !dotList ? [] : videos.map((video, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `手順${i + 1}を表示`);
    dot.addEventListener("click", () => showStep(i));
    dotList.append(dot);
    return dot;
  });

  arrows.forEach((arrow) => {
    arrow.addEventListener("click", () => showStep(currentIndex() + Number(arrow.dataset.move)));
  });

  // 今の手順の丸を目立たせ、画面の外に出た動画は止める
  function update() {
    const index = currentIndex();

    // 最初と最後では、その先へ進む矢印を押せなくする
    arrows.forEach((arrow) => {
      const next = index + Number(arrow.dataset.move);
      arrow.disabled = next < 0 || next >= videos.length;
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute("aria-current", "step");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    videos.forEach((video, i) => {
      if (i !== index) {
        video.pause();
      }
    });
  }

  track.addEventListener("scroll", update, { passive: true });
  update();
}

document.querySelectorAll(".carousel").forEach(setUpCarousel);
