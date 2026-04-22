// DOM elements
const video = document.getElementById('video');
const overlay = document.getElementById('overlay');
const emotionValue = document.getElementById('emotionValue');
const confidence = document.getElementById('confidence');
const statusMessage = document.getElementById('statusMessage');
const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const resetButton = document.getElementById('resetButton');
const progressCount = document.getElementById('progressCount');
const winMessage = document.getElementById('winMessage');
const emotionsGrid = document.getElementById('emotionsGrid');
const timerText = document.getElementById('timerText');
const winTimeDisplay = document.getElementById('winTimeDisplay');
const winBestTime = document.getElementById('winBestTime');
const tryAgainButton = document.getElementById('tryAgainButton');

// State
let stream = null;
let detectionInterval = null;
let modelsLoaded = false;

// Game state
const allEmotions = ['happy', 'sad', 'angry', 'disgusted', 'surprised', 'neutral'];
let detectedEmotions = new Set();
let gameWon = false;

// Timer state
let timerInterval = null;
let startTime = null;
let elapsedTime = 0;
let bestTime = localStorage.getItem('bestTime') ? parseInt(localStorage.getItem('bestTime')) : null;

// Model loading path (using CDN)
const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model';

// Initialize and load models
async function loadModels() {
    try {
        statusMessage.textContent = 'Loading AI models...';
        statusMessage.className = 'status-message loading';

        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);

        modelsLoaded = true;
        statusMessage.textContent = 'Models loaded! Click "Start Game" to begin';
        statusMessage.className = 'status-message success';
        startButton.disabled = false;
    } catch (error) {
        console.error('Error loading models:', error);
        statusMessage.textContent = 'Error loading models. Please refresh the page.';
        statusMessage.className = 'status-message error';
    }
}

// Start webcam
async function startWebcam() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        });

        video.srcObject = stream;

        // Wait for video to be ready
        return new Promise((resolve) => {
            video.onloadedmetadata = () => {
                // Set canvas size to match video
                overlay.width = video.videoWidth;
                overlay.height = video.videoHeight;
                resolve();
            };
        });
    } catch (error) {
        console.error('Error accessing webcam:', error);
        statusMessage.textContent = 'Error accessing webcam. Please grant camera permission.';
        statusMessage.className = 'status-message error';
        throw error;
    }
}

// Stop webcam
function stopWebcam() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    video.srcObject = null;
}

// Timer functions
function startTimer() {
    startTime = Date.now();
    elapsedTime = 0;
    timerInterval = setInterval(updateTimer, 100);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimer() {
    if (startTime) {
        elapsedTime = Date.now() - startTime;
        timerText.textContent = formatTime(elapsedTime);
    }
}

function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Update game board UI
function updateGameBoard(emotion) {
    if (!detectedEmotions.has(emotion)) {
        detectedEmotions.add(emotion);

        // Mark emotion as detected in UI
        const emotionItem = document.querySelector(`.emotion-item[data-emotion="${emotion}"]`);
        if (emotionItem) {
            emotionItem.classList.add('detected');
        }

        // Update progress
        progressCount.textContent = `${detectedEmotions.size}/6`;

        // Check for win
        if (detectedEmotions.size === 6 && !gameWon) {
            gameWon = true;
            showWinMessage();
        }
    }
}

// Show win message
function showWinMessage() {
    stopTimer();

    winMessage.classList.add('show');
    statusMessage.textContent = 'Congratulations! You detected all emotions!';
    statusMessage.className = 'status-message success';

    // Display final time
    winTimeDisplay.textContent = formatTime(elapsedTime);

    // Check if it's a new best time
    if (bestTime === null || elapsedTime < bestTime) {
        bestTime = elapsedTime;
        localStorage.setItem('bestTime', bestTime);
        winBestTime.textContent = '🏆 New best time!';
        winBestTime.className = 'win-best-time new-record';
    } else {
        winBestTime.textContent = `Best time: ${formatTime(bestTime)}`;
        winBestTime.className = 'win-best-time';
    }

    // Enable reset button
    resetButton.disabled = false;
}

// Reset game
function resetGame() {
    detectedEmotions.clear();
    gameWon = false;

    // Reset timer
    stopTimer();
    startTime = null;
    elapsedTime = 0;
    timerText.textContent = '0:00';

    // Reset UI
    const emotionItems = document.querySelectorAll('.emotion-item');
    emotionItems.forEach(item => item.classList.remove('detected'));

    progressCount.textContent = '0/6';
    winMessage.classList.remove('show');

    emotionValue.textContent = '-';
    emotionValue.className = 'emotion-value';
    confidence.textContent = '';

    if (detectionInterval) {
        statusMessage.textContent = 'Game reset! Try to detect all emotions again.';
        statusMessage.className = 'status-message success';
        // Restart timer since game is still running
        startTimer();
    } else {
        statusMessage.textContent = 'Game reset. Click "Start Game" to begin.';
        statusMessage.className = 'status-message';
    }
}

// Detect expressions
async function detectExpressions() {
    if (!video.videoWidth || !video.videoHeight) {
        return;
    }

    try {
        // Detect face with expressions
        const detections = await faceapi
            .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

        // Clear canvas
        const ctx = overlay.getContext('2d');
        ctx.clearRect(0, 0, overlay.width, overlay.height);

        if (detections && detections.length > 0) {
            // Use the first (or largest) detected face
            const detection = detections[0];
            const expressions = detection.expressions;

            // Find the dominant emotion
            const sortedExpressions = Object.entries(expressions)
                .sort((a, b) => b[1] - a[1]);

            const [emotion, score] = sortedExpressions[0];
            const confidencePercent = Math.round(score * 100);

            // Update UI only if confidence is above threshold
            if (score > 0.3) {
                emotionValue.textContent = capitalizeFirstLetter(emotion);
                emotionValue.className = `emotion-value ${emotion}`;
                confidence.textContent = `${confidencePercent}% confidence`;

                // Update game state
                if (!gameWon) {
                    updateGameBoard(emotion);
                    const remaining = 6 - detectedEmotions.size;
                    if (remaining > 0) {
                        statusMessage.textContent = `${capitalizeFirstLetter(emotion)} detected! ${remaining} emotion${remaining !== 1 ? 's' : ''} remaining`;
                        statusMessage.className = 'status-message success';
                    }
                } else {
                    statusMessage.textContent = 'Game won! Click "Reset Game" to play again.';
                    statusMessage.className = 'status-message success';
                }
            } else {
                emotionValue.textContent = 'Uncertain';
                emotionValue.className = 'emotion-value uncertain';
                confidence.textContent = '';
                if (!gameWon) {
                    statusMessage.textContent = 'Low confidence - make a clearer expression';
                    statusMessage.className = 'status-message warning';
                }
            }

            // Draw box around face
            drawFaceBox(ctx, detection.detection.box);

        } else {
            emotionValue.textContent = 'No face detected';
            emotionValue.className = 'emotion-value no-face';
            confidence.textContent = '';
            if (!gameWon) {
                statusMessage.textContent = 'No face detected - please face the camera';
                statusMessage.className = 'status-message warning';
            }
        }
    } catch (error) {
        console.error('Detection error:', error);
    }
}

// Draw a box around the detected face
function drawFaceBox(ctx, box) {
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 3;
    ctx.strokeRect(box.x, box.y, box.width, box.height);
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Start detection
async function startDetection() {
    if (!modelsLoaded) {
        statusMessage.textContent = 'Models are still loading. Please wait...';
        return;
    }

    startButton.disabled = true;
    stopButton.disabled = false;
    resetButton.disabled = false;

    try {
        statusMessage.textContent = 'Starting webcam...';
        statusMessage.className = 'status-message loading';

        await startWebcam();

        const remaining = 6 - detectedEmotions.size;
        statusMessage.textContent = `Game started! Detect ${remaining} emotion${remaining !== 1 ? 's' : ''}`;
        statusMessage.className = 'status-message success';

        // Start timer
        startTimer();

        // Run detection every 100ms
        detectionInterval = setInterval(detectExpressions, 100);

    } catch (error) {
        startButton.disabled = false;
        stopButton.disabled = true;
        resetButton.disabled = detectedEmotions.size === 0;
    }
}

// Stop detection
function stopDetection() {
    if (detectionInterval) {
        clearInterval(detectionInterval);
        detectionInterval = null;
    }

    stopTimer();
    stopWebcam();

    emotionValue.textContent = '-';
    emotionValue.className = 'emotion-value';
    confidence.textContent = '';

    if (gameWon) {
        statusMessage.textContent = 'Game won! Click "Reset Game" to play again.';
    } else {
        statusMessage.textContent = `Game paused. ${detectedEmotions.size}/6 emotions detected.`;
    }
    statusMessage.className = 'status-message';

    startButton.disabled = false;
    stopButton.disabled = true;
}

// Try again - close popup and start new game
async function tryAgain() {
    // Close win popup
    winMessage.classList.remove('show');

    // Reset game
    resetGame();

    // Start new game automatically
    await startDetection();
}

// Event listeners
startButton.addEventListener('click', startDetection);
stopButton.addEventListener('click', stopDetection);
resetButton.addEventListener('click', () => {
    resetGame();
    resetButton.disabled = true;
});
tryAgainButton.addEventListener('click', tryAgain);

// Disable start button until models are loaded
startButton.disabled = true;

// Load models on page load
loadModels();
