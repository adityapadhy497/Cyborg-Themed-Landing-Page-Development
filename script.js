/* ==========================================================================
   Matrix Rain Canvas Effect
   ========================================================================== */
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+{}[]|;:<>?'.split('');
const fontSize = 14;
let columns = width / fontSize;
let drops = [];

// Initialize drops array
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Translucent black to create fading trail
    ctx.fillStyle = 'rgba(6, 8, 20, 0.05)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#00ffcc'; // Primary Neon Cyan
    ctx.font = fontSize + 'px Inter';

    for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Randomly reset drops to top
        if (drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// Handle Window Resize
window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    columns = width / fontSize;
    drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
});

/* ==========================================================================
   HUD Telemetry Counter Animation
   ========================================================================== */
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // Animation duration factor

    counters.forEach(counter => {
        const updateCount = () => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const suffix = counter.getAttribute('data-suffix');
            const count = parseFloat(counter.innerText.replace(suffix, ''));
            const inc = target / speed;

            if (count < target) {
                // Formatting based on if it's an integer or decimal
                let newValue = count + inc;
                if (target % 1 !== 0) {
                    newValue = newValue.toFixed(1);
                } else {
                    newValue = Math.ceil(newValue);
                }
                
                counter.innerText = newValue + suffix;
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target + suffix;
            }
        };
        updateCount();
    });
}

// Trigger telemetry when DOM loads
window.addEventListener('DOMContentLoaded', animateCounters);


/* ==========================================================================
   Terminal Log Simulator
   ========================================================================== */
const terminalStream = document.getElementById('terminal-stream');
const bootMessages = [
    "INITIALIZING CORE SYSTEM KERNEL...",
    "ESTABLISHING NEURAL LINK...",
    "NEURAL LINK SUCCESS: LATENCY 0.4ms",
    "BYPASSING SECURITY PROTOCOLS...",
    "ACCESS GRANTED.",
    "LOADING SUB-DERMAL ARMOR MODULES...",
    "QUANTUM PLATING: ONLINE.",
    "ACTIVATING NANITE REGENERATION STREAM...",
    "NANITES DEPLOYED: 4.2 BILLION ACTIVE UNITS.",
    "SYNCING BIOMETRIC SENSORS...",
    "OCULAR OVERLAYS: 100% CALIBRATED.",
    "AWAITING COMMAND INPUT_"
];

let messageIndex = 0;

function generateTimestamp() {
    const now = new Date();
    return `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}]`;
}

function appendLog() {
    if (messageIndex < bootMessages.length) {
        const line = document.createElement('div');
        line.className = 'log-line';
        
        // Add cyberpink styling for successful states
        let messageText = bootMessages[messageIndex];
        if (messageText.includes("SUCCESS") || messageText.includes("GRANTED") || messageText.includes("ONLINE")) {
            messageText = `<span style="color: var(--secondary-neon);">${messageText}</span>`;
        }

        line.innerHTML = `<span class="timestamp">${generateTimestamp()}</span> ${messageText}`;
        terminalStream.appendChild(line);
        
        // Auto-scroll to bottom
        terminalStream.scrollTop = terminalStream.scrollHeight;
        
        messageIndex++;
        
        // Randomize typing speed between 300ms and 1.2s
        const nextDelay = Math.random() * 900 + 300;
        setTimeout(appendLog, nextDelay);
    } else {
        // Continuous ping after boot sequence completes
        setInterval(() => {
            const pingLine = document.createElement('div');
            pingLine.className = 'log-line';
            pingLine.innerHTML = `<span class="timestamp">${generateTimestamp()}</span> SYS_PING // NETWORK STABLE`;
            terminalStream.appendChild(pingLine);
            terminalStream.scrollTop = terminalStream.scrollHeight;
        }, 4000);
    }
}

// Start terminal simulation 1 second after load
setTimeout(appendLog, 1000);

/* ==========================================================================
   Button Interaction Effects
   ========================================================================== */
function triggerAction(actionText) {
    const line = document.createElement('div');
    line.className = 'log-line';
    line.innerHTML = `<span class="timestamp">${generateTimestamp()}</span> <span style="color: #fff;">USER_OVERRIDE:</span> ${actionText}`;
    terminalStream.appendChild(line);
    terminalStream.scrollTop = terminalStream.scrollHeight;
}