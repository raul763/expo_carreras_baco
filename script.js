// ---- Efecto máquina de escribir ----
const text = "EXPO-CARRERAS ¡5TO.BACO!";
let i = 0;
const speed = 80; // Velocidad de escritura
let typewriter = document.getElementById("typewriter");

function typeEffect() {
    if (i < text.length) {
        typewriter.textContent += text.charAt(i);
        i++;
        let randomSpeed = Math.random() * 100 + 50; // entre 50ms y 150ms
        setTimeout(typeEffect, randomSpeed);
    }
}


typeEffect();

// ---- Confeti azul ----
let confettiCanvas = document.getElementById('confetti');
let ctxC = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let particles = [];
for (let j = 0; j < 170; j++) {
    particles.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height,
        r: Math.random() * 8 + 2,
        d: Math.random() * 50,
        color: `rgba(0, 150, 255, 0.8)`,
        tilt: Math.random() * 10 - 10
    });
}

function drawConfetti() {
    ctxC.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach(p => {
        ctxC.beginPath();
        ctxC.fillStyle = p.color;
        ctxC.fillRect(p.x, p.y, p.r, p.r);
        ctxC.closePath();
    });
    updateConfetti();
}

function updateConfetti() {
    particles.forEach(p => {
        
        p.y += Math.cos(p.d) + 0.3 + p.r / 5;

        p.x += Math.sin(p.d);
        if (p.y > confettiCanvas.height) {
            p.x = Math.random() * confettiCanvas.width;
            p.y = -10;
        }
    });
}

setInterval(drawConfetti, 20);

// ---- Desaparecer presentación lentamente ----
setTimeout(() => {
    document.getElementById("presentation").classList.add("fade-out");
}, 5000); // 6 segundos después de iniciar

// ---- Fondo burbujas ----
let bubblesCanvas = document.getElementById('bubbles');
let ctxB = bubblesCanvas.getContext('2d');
bubblesCanvas.width = window.innerWidth;
bubblesCanvas.height = window.innerHeight;

let bubbles = [];
for (let k = 0; k < 50; k++) {
    bubbles.push({
        x: Math.random() * bubblesCanvas.width,
        y: Math.random() * bubblesCanvas.height,
        r: Math.random() * 10 + 5,
        dx: (Math.random() - 0.5) * 0.7,
        dy: (Math.random() - 0.5) * 0.7,
        color: "rgba(0, 150, 255, 0.5)"
    });
}

function drawBubbles() {
    ctxB.clearRect(0, 0, bubblesCanvas.width, bubblesCanvas.height);
    bubbles.forEach(b => {
        ctxB.beginPath();
        ctxB.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctxB.fillStyle = b.color;
        ctxB.fill();
        ctxB.closePath();
    });
    updateBubbles();
}

function updateBubbles() {
    bubbles.forEach(b => {
        b.x += b.dx;
        b.y += b.dy;
        if (b.x < 0 || b.x > bubblesCanvas.width) b.dx *= -1;
        if (b.y < 0 || b.y > bubblesCanvas.height) b.dy *= -1;
    });
}

setInterval(drawBubbles, 30);

// Ajustar tamaño si cambia ventana
window.addEventListener('resize', () => {
    bubblesCanvas.width = window.innerWidth;
    bubblesCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});
