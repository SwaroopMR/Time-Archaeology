// State variables
let elapsedSeconds = 0;
const maxSeconds = 300; // 5 minutes
let timerInterval = null;
let speedMultiplier = 1;
let isPaused = false;
let isRewinding = false;

// DOM Elements
const bodyEl = document.body;
const logbookEl = document.getElementById('logbook');
const artifactImgEl = document.getElementById('artifact-image');
const statusDotEl = document.getElementById('status-dot');
const statusTextEl = document.getElementById('aging-status-text');

// Buttons
const btnInspect = document.getElementById('btn-inspect');
const btnTranslate = document.getElementById('btn-translate');
const btnSync = document.getElementById('btn-sync');
const btnRestore = document.getElementById('btn-restore');

// Modal Elements
const modalContainer = document.getElementById('modal-container');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalCloseBtn = document.getElementById('modal-close-btn');

// Debug Panel Elements
const controlPanel = document.getElementById('control-panel');
const panelToggleBtn = document.getElementById('panel-toggle-btn');
const timeSlider = document.getElementById('time-slider');
const timeDisplay = document.getElementById('time-display');
const playPauseBtn = document.getElementById('panel-play-pause');
const speed1xBtn = document.getElementById('panel-speed-1x');
const speed10xBtn = document.getElementById('panel-speed-10x');
const panelResetBtn = document.getElementById('panel-reset');
const milestoneBtns = document.querySelectorAll('.milestone-btn');

// Modal Content for Pristine and Aged States
const modalData = {
    inspect: {
        pristine: {
            title: "Relic Inspection Report",
            text: "The brass shell is incredibly smooth, exhibiting zero signs of corrosion. The internal glass remains crystal clear, and the stardust particles swirl in an elegant, rhythmic spiral that defies local gravity."
        },
        aged: {
            title: "DANGER: Temporal Erosion",
            text: "CRITICAL: The outer casing has oxidized rapidly, forming deep, dark fractures. The internal stardust is losing its glow, settling into a stagnant gray powder. The temporal field surrounding the relic is highly unstable!"
        }
    },
    translate: {
        pristine: {
            title: "Translation Output",
            text: "Deciphered inscription reads: 'Time, the devourer of all things, then and now. Who touches the sand, touches eternity.' The inscription is crisp and cleanly engraved."
        },
        aged: {
            title: "WARNING: Inscription Mutating",
            text: "ERROR: The runes are spreading across the frame. The translation has decayed into an ancient, unintelligible dial: '...aeterna... vorax... fugit...'. The language is rewriting itself in real time!"
        }
    },
    sync: {
        pristine: {
            title: "Chronometer Synced",
            text: "Local atomic clocks successfully calibrated with the relic's core resonance. Variance: 0.000ms. The timelines are fully synchronized."
        },
        aged: {
            title: "CRITICAL: Sync Failed",
            text: "ALERT: Chronometer synchronization lost. The variance has grown exponentially beyond measurable bounds. Local time is slipping backward into the deep past!"
        }
    }
};

// Initialize the App
function init() {
    startTimer();
    setupEventListeners();
}

// Main Time Loop
function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    const intervalMs = 100; // Update 10 times a second for smooth transitions
    timerInterval = setInterval(() => {
        if (!isPaused && !isRewinding) {
            elapsedSeconds += (intervalMs / 1000) * speedMultiplier;
            if (elapsedSeconds >= maxSeconds) {
                elapsedSeconds = maxSeconds;
                pauseTime();
            }
            updateUI();
        }
    }, intervalMs);
}

// Pause/Play Functionality
function pauseTime() {
    isPaused = true;
    playPauseBtn.textContent = "Resume";
    playPauseBtn.classList.add('active');
}

function resumeTime() {
    isPaused = false;
    playPauseBtn.textContent = "Pause";
    playPauseBtn.classList.remove('active');
}

// Update the entire interface based on elapsed seconds
function updateUI() {
    const progress = elapsedSeconds / maxSeconds;
    
    // Set CSS Custom Property for transition formulas
    document.documentElement.style.setProperty('--age-progress', progress);
    
    // Update Debug Panel Slider and Clock
    timeSlider.value = Math.floor(elapsedSeconds);
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = Math.floor(elapsedSeconds % 60);
    timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Buttons Cracking effect activation
    const buttons = document.querySelectorAll('.interaction-controls .btn');
    if (progress >= 0.3) {
        buttons.forEach(btn => btn.classList.add('cracked'));
    } else {
        buttons.forEach(btn => btn.classList.remove('cracked'));
    }
    
    // Font Swap Activation
    if (progress >= 0.5) {
        bodyEl.classList.add('aged-fonts');
    } else {
        bodyEl.classList.remove('aged-fonts');
    }
    
    // Status Indicator Dot and Text updates
    if (progress < 0.3) {
        statusDotEl.className = 'indicator-dot';
        statusTextEl.textContent = "Chronology Status: STABLE";
    } else if (progress < 0.7) {
        statusDotEl.className = 'indicator-dot warning';
        statusTextEl.textContent = "Chronology Status: TEMPORAL FLOODING";
    } else {
        statusDotEl.className = 'indicator-dot danger';
        statusTextEl.textContent = "Chronology Status: TIMELINE CORRUPTED";
    }
}

// Rewind Animation (User option 3: visual rewind effect)
function triggerRewind() {
    if (isRewinding) return;
    isRewinding = true;
    isPaused = false;
    if (timerInterval) clearInterval(timerInterval);
    
    statusDotEl.className = 'indicator-dot warning';
    statusTextEl.textContent = "Chronology Status: REWINDING...";
    
    const durationMs = 1200; // Total rewind animation time
    const steps = 30;
    const intervalTime = durationMs / steps;
    const stepValue = elapsedSeconds / steps;
    
    let currentStep = 0;
    
    const rewindTimer = setInterval(() => {
        elapsedSeconds -= stepValue;
        currentStep++;
        
        if (elapsedSeconds <= 0 || currentStep >= steps) {
            elapsedSeconds = 0;
            clearInterval(rewindTimer);
            isRewinding = false;
            
            // Re-init standard operation
            updateUI();
            startTimer();
            resumeTime();
        } else {
            updateUI();
        }
    }, intervalTime);
}

// Setup Event Listeners
function setupEventListeners() {
    // Relic interactive buttons
    btnInspect.addEventListener('click', () => {
        const state = (elapsedSeconds / maxSeconds) >= 0.5 ? 'aged' : 'pristine';
        showModal(modalData.inspect[state].title, modalData.inspect[state].text);
    });

    btnTranslate.addEventListener('click', () => {
        const state = (elapsedSeconds / maxSeconds) >= 0.5 ? 'aged' : 'pristine';
        showModal(modalData.translate[state].title, modalData.translate[state].text);
    });

    btnSync.addEventListener('click', () => {
        const state = (elapsedSeconds / maxSeconds) >= 0.5 ? 'aged' : 'pristine';
        showModal(modalData.sync[state].title, modalData.sync[state].text);
    });

    btnRestore.addEventListener('click', () => {
        triggerRewind();
    });

    // Modal close
    modalCloseBtn.addEventListener('click', closeModal);
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) closeModal();
    });

    // Debug Panel Toggle
    panelToggleBtn.addEventListener('click', () => {
        controlPanel.classList.toggle('collapsed');
    });

    // Slider inputs
    timeSlider.addEventListener('input', (e) => {
        elapsedSeconds = parseFloat(e.target.value);
        updateUI();
    });

    // Play/Pause Debug
    playPauseBtn.addEventListener('click', () => {
        if (isPaused) {
            resumeTime();
        } else {
            pauseTime();
        }
    });

    // Speed Controls
    speed1xBtn.addEventListener('click', () => {
        speedMultiplier = 1;
        speed1xBtn.classList.add('active');
        speed10xBtn.classList.remove('active');
    });

    speed10xBtn.addEventListener('click', () => {
        speedMultiplier = 10;
        speed10xBtn.classList.add('active');
        speed1xBtn.classList.remove('active');
    });

    // Reset Debug
    panelResetBtn.addEventListener('click', () => {
        elapsedSeconds = 0;
        updateUI();
        resumeTime();
    });

    // Milestones shortcuts
    milestoneBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            elapsedSeconds = parseFloat(e.target.dataset.time);
            updateUI();
        });
    });
}

// Modal helper controls
function showModal(title, text) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    
    // Age the modal background itself depending on time progress
    const progress = elapsedSeconds / maxSeconds;
    if (progress >= 0.5) {
        modalContainer.classList.add('aged-fonts');
    } else {
        modalContainer.classList.remove('aged-fonts');
    }
    
    modalContainer.classList.add('active');
}

function closeModal() {
    modalContainer.classList.remove('active');
}

// Run initializer on load
window.addEventListener('DOMContentLoaded', init);
