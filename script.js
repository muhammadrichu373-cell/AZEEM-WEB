// Matrix Digital Rain Effect Background
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Translucent black to show trail
    ctx.fillStyle = 'rgba(3, 10, 5, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0'; // Neon green text
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 40);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Scroll Reveal Animation (Intersection Observer)
const sections = document.querySelectorAll('.fade-in');
const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Terminal Typing Effect for Hero Section
const terminalText = [
    { text: "whoami", isCommand: true },
    { text: "ethical_hacker_user_19", isCommand: false },
    { text: "./run_security_audit.sh", isCommand: true },
    { text: "[*] Initializing reconnaissance phase...", isCommand: false },
    { text: "[+] Target identified. No vulnerabilities found.", isCommand: false },
    { text: "Building secure infrastructures...", isCommand: false }
];

const terminalContainer = document.getElementById("terminal-text");
let currentLine = 0;

async function typeWriter(textObj) {
    const p = document.createElement('div');
    terminalContainer.appendChild(p);

    if (textObj.isCommand) {
        const promptSpan = document.createElement('span');
        promptSpan.className = 'prompt';
        promptSpan.textContent = 'root@kali:~# ';
        p.appendChild(promptSpan);
        
        const cmdSpan = document.createElement('span');
        cmdSpan.className = 'command';
        p.appendChild(cmdSpan);

        for (let i = 0; i < textObj.text.length; i++) {
            cmdSpan.textContent += textObj.text.charAt(i);
            await new Promise(r => setTimeout(r, 50));
        }
    } else {
        p.className = 'terminal-output';
        p.textContent = textObj.text;
    }
}

async function startTerminalAnimation() {
    for (let i = 0; i < terminalText.length; i++) {
        await typeWriter(terminalText[i]);
        await new Promise(r => setTimeout(r, 500)); // Pause between lines
    }
    
    // Add blinking cursor at the end
    const lastLine = document.createElement('div');
    const promptSpan = document.createElement('span');
    promptSpan.className = 'prompt';
    promptSpan.textContent = 'root@kali:~# ';
    
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';
    
    lastLine.appendChild(promptSpan);
    lastLine.appendChild(cursorSpan);
    terminalContainer.appendChild(lastLine);
}

// Start terminal animation after a slight delay
setTimeout(startTerminalAnimation, 1000);
