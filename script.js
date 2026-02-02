const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const buttonsDiv = document.querySelector(".buttons");
const container = document.querySelector(".container");

/* 💖 YES BUTTON */
yesBtn.addEventListener("click", () => {
  // Show message
  result.classList.remove("hidden");

  // Hide buttons
  buttonsDiv.style.display = "none";

  // Heart burst animation
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.innerText = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = "24px";
    heart.style.animation = "floatUp 3s linear forwards";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
});

/* 😈 NO BUTTON ESCAPE */
function moveNoButton() {
  const padding = 10;
  const rect = container.getBoundingClientRect();

  const maxX = rect.width - noBtn.offsetWidth - padding;
  const maxY = rect.height - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
