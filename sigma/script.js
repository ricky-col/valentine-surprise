const pages = [
    { img: "1.png", text: "madam garu, meekosam okati chesanu", type: "normal" },
    { img: "2.png", text: "chusthara?", type: "choice" },
    { img: "3.png", text: "pleaaase chudachu kada", type: "normal" },
    { img: "4.png", text: "sare sare...", type: "normal" },
    { img: "5.png", text: "gift box click cheyandi", type: "gift" },
    { img: "6.png", text: "phool for my fooool", type: "normal" },
    { img: "7.png", text: "SMILEEEE..", type: "normal" },
    { img: "12.png", text: "Will You Be My Valentine? 💖", type: "end" }
];

let index = 0;

const sticker = document.getElementById("sticker");
const text = document.getElementById("text");
const buttons = document.getElementById("buttons");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const nextBtn = document.getElementById("nextBtn");
const music = document.getElementById("bgMusic");

function renderPage() {
    const page = pages[index];

    sticker.src = page.img;
    text.innerText = page.text;

    buttons.style.display = "none";
    nextBtn.style.display = "none";
    sticker.style.cursor = "default";

    if (page.type === "normal") nextBtn.style.display = "block";
    if (page.type === "choice") buttons.style.display = "flex";
    if (page.type === "gift") sticker.style.cursor = "pointer";
}

renderPage();

nextBtn.addEventListener("click", () => {
    createHearts();
    if (index < pages.length - 1) {
        index++;
        renderPage();
    }
});

yesBtn.addEventListener("click", () => {
    createHearts();
    index = 4;
    renderPage();
});

noBtn.addEventListener("click", () => {
    index = 2;
    renderPage();
});

sticker.addEventListener("click", () => {
    if (pages[index].type === "gift") {
        index++;
        renderPage();
    }
});

function createHearts() {
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement("div");
        heart.innerText = "💖";
        heart.style.position = "absolute";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = "20px";
        heart.style.animation = "explode 1s ease-out forwards";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes explode {
  100% {
    transform: translateY(-150px) scale(2);
    opacity: 0;
  }
}`;
document.head.appendChild(style);



window.addEventListener("load", () => {
  document.body.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    music.play();
  }, { once: true });
});
