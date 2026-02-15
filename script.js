document.addEventListener("DOMContentLoaded", function () {

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const message = document.getElementById("message");
  const bgMusic = document.getElementById("bgMusic");

  // YES click
  yesBtn.addEventListener("click", () => {
    message.innerHTML =
      "I knew you would pick Yes, mi amor 💖 My heartbeat 💓 Thank you for bringing everything beautiful into my life ✨💕";

    bgMusic.volume = 0.5;
    bgMusic.play();

    createHearts();
  });

  // NO click
  noBtn.addEventListener("click", () => {
    message.innerHTML =
      "No is not an option 😌 It's me and you together forever 💖";
  });

  // NO button runs away
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  });

  // Falling stars
  for (let i = 0; i < 140; i++) {
    let star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.animationDuration = (Math.random() * 4 + 2) + "s";
    star.style.background = Math.random() > 0.5 ? "#ffd700" : "#c8a2ff";
    document.body.appendChild(star);
  }

  // Floating hearts on YES
  function createHearts() {
    for (let i = 0; i < 20; i++) {
      let heart = document.createElement("div");
      heart.innerHTML = "💖";
      heart.style.position = "absolute";
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.top = window.innerHeight + "px";
      heart.style.fontSize = "20px";
      heart.style.animation = "floatUp 4s linear forwards";
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 4000);
    }
  }

});
