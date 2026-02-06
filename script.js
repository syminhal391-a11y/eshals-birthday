/* 👑 PRINCESS MAGIC SCRIPT 👑
   Made with love for Princess Eshal 💖
*/

// ✨ SPARKLING STARS BACKGROUND
for (let i = 0; i < 50; i++) {
    const star = document.createElement("div");
    star.style.position = "fixed";
    star.style.width = Math.random() * 4 + 4 + "px";
    star.style.height = star.style.width;
    star.style.borderRadius = "50%";
    star.style.background = "white";
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.opacity = Math.random();
    star.style.zIndex = "0";
    star.style.animation = `twinkle ${Math.random() * 4 + 3}s infinite`;
    document.body.appendChild(star);
}

// 💖 FLOATING HEARTS (AUTOMATIC)
setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "💗";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-20px";
    heart.style.fontSize = Math.random() * 15 + 15 + "px";
    heart.style.animation = "floatHeart 6s linear";
    heart.style.zIndex = "2";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}, 800);

// ✨ FAIRY DUST ON MOUSE MOVE
document.addEventListener("mousemove", (e) => {
    const dust = document.createElement("div");
    dust.style.position = "fixed";
    dust.style.left = e.clientX + "px";
    dust.style.top = e.clientY + "px";
    dust.style.width = "6px";
    dust.style.height = "6px";
    dust.style.borderRadius = "50%";
    dust.style.background = "rgba(255,182,217,0.8)";
    dust.style.pointerEvents = "none";
    dust.style.animation = "dustFade 1s linear";
    dust.style.zIndex = "3";
    document.body.appendChild(dust);

    setTimeout(() => dust.remove(), 1000);
});

// 🎀 CONFETTI ON PAGE LOAD
window.onload = () => {
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.width = "8px";
        confetti.style.height = "8px";
        confetti.style.borderRadius = "50%";
        confetti.style.background = `hsl(${Math.random() * 360},100%,70%)`;
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-10px";
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 3}s linear`;
        confetti.style.zIndex = "1";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
};

// 👑 ADD MAGIC CSS ANIMATIONS
const style = document.createElement("style");
style.innerHTML = `
@keyframes twinkle {
    0%,100% { opacity: 0.3; }
    50% { opacity: 1; }
}

@keyframes floatHeart {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(-110vh); opacity: 0; }
}

@keyframes dustFade {
    from { transform: scale(1); opacity: 1; }
    to { transform: scale(3); opacity: 0; }
}

@keyframes confettiFall {
    0% { transform: translateY(0) rotate(0deg); }
    100% { transform: translateY(110vh) rotate(360deg); }
}
`;
document.head.appendChild(style);
heart.style.background = "#ff2b4f";       // princess red
heart.style.boxShadow = "0 0 20px #ff5c7a";
