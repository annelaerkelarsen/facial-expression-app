# Facial Expression Detection Game

An interactive game that challenges you to express all 6 emotions for the AI to detect. Built for workshop demonstrations using real-time facial expression detection directly in the browser.

## Features

- **Interactive game**: Try to express all 6 emotions for the AI to detect
- **Timer challenge**: Race against the clock to detect all emotions as fast as possible
- **Best time tracking**: Your fastest time is saved locally for bragging rights
- **Real-time emotion detection**: happy, sad, angry, disgusted, surprised, neutral
- **Visual progress tracking**: See which emotions you've successfully expressed
- **Win celebration**: Animated victory screen with your time and best time
- **Quick retry**: "Try Again" button instantly starts a new round
- **Privacy-friendly**: All processing happens locally in the browser
- **No installation required**: Just open and run
- **Perfect for workshops**: Engaging demonstration of AI capabilities with competitive element

## Quick Start

1. Open `index.html` in a modern browser (Chrome, Edge, or Firefox recommended)
2. Wait for the AI models to load (status will show "Models loaded!")
3. Click "Start Game"
4. Allow camera access when prompted
5. Try to make all 6 emotions be detected by the AI
6. Watch your progress as emotions are checked off
7. Celebrate when you detect all emotions!

## How to Play

### Starting the Game
- Click "Start Game"
- Grant camera permissions if prompted
- The webcam feed will appear and emotion detection begins

### Playing
- The timer starts automatically when you begin the game
- Make different facial expressions to trigger each of the 6 emotions
- When the AI detects an emotion with sufficient confidence, it gets checked off
- Watch the progress counter (e.g., "3/6") to track how many emotions you've found
- Watch the timer (⏱️) to see how long you've been playing
- The current detected emotion appears in large, color-coded text
- Each successfully detected emotion lights up in the game board

### Winning
- Detect all 6 emotions to win the game
- The timer stops and shows your final time
- A celebration screen appears with your time
- If you beat your previous best time, you'll see "🏆 New best time!"
- Click "Try Again" to instantly start a new round and try to beat your time
- Challenge friends to see who can detect all emotions the fastest!

### Controls
- **Start Game**: Begin emotion detection
- **Stop Game**: Pause the game (your progress is saved)
- **Reset Game**: Clear all progress and start over

## Detected Emotions

The app can detect these six emotions:
- **Happy**: Smiling, positive expressions
- **Sad**: Frowning, downcast expressions
- **Angry**: Tense, aggressive expressions
- **Disgusted**: Expressions of distaste or revulsion
- **Surprised**: Wide eyes, open mouth
- **Neutral**: Calm, relaxed face

## Tips for Success

**For best results:**
- Use good lighting (face the light source)
- Stay centered in the webcam frame
- Make clear, exaggerated expressions
- Hold expressions briefly to ensure detection
- Works best with one person in frame at a time

**Emotion tips:**
- **Happy**: Big smile, show teeth
- **Sad**: Frown, look downcast
- **Angry**: Furrow brow, tense jaw
- **Disgusted**: Wrinkled nose, curled lip
- **Surprised**: Wide eyes, open mouth, raised eyebrows
- **Neutral**: Relaxed face, no strong expression

**Workshop tips:**
- This makes a great icebreaker or energizer activity
- Participants often find disgusted the most challenging
- Creates natural laughter and engagement
- The timer adds a competitive element - participants love comparing times
- Can run mini-tournaments to see who's the fastest
- Best times are saved in browser storage (per device)
- Demonstrates AI capabilities in an accessible, fun way

## Browser Requirements

- Modern browser with WebRTC support:
  - Chrome 53+
  - Edge 79+
  - Firefox 47+
  - Safari 11+
- Webcam access required
- Desktop/laptop recommended (mobile not optimized)

## Technical Details

### Technology Stack
- **face-api.js**: TensorFlow.js-based face detection and expression recognition
- **Vanilla JavaScript**: No frameworks or build tools
- **CDN delivery**: Models loaded from jsdelivr (no local files needed)

### Models Used
- TinyFaceDetector: Fast face detection
- FaceExpressionNet: Expression recognition (6 emotions enabled)

### Privacy
- All processing happens in the browser (no data sent to servers)
- No images or video are stored or transmitted
- Camera access stops when you click "Stop Detection"

## Troubleshooting

**"Error loading models"**
- Check your internet connection (models load from CDN on first visit)
- Refresh the page

**"Error accessing webcam"**
- Grant camera permissions in your browser
- Check that no other app is using your webcam
- Try a different browser

**"No face detected"**
- Ensure your face is visible and well-lit
- Move closer to the camera
- Face the camera directly

**Low confidence / uncertain**
- Make clearer, more pronounced expressions
- Improve lighting conditions
- Hold expressions longer (don't switch too quickly)

## Workshop Context

This game was built for AI Sparks sessions and workshops at Laerdal Medical to demonstrate:
- Real-time AI capabilities in the browser
- Privacy-friendly local processing
- Practical applications of computer vision
- Accessible AI technology (no coding required)
- Interactive learning through gamification
- The tangible impact of AI in everyday applications

**Use cases:**
- Icebreaker activity at the start of AI workshops
- Live demonstration of computer vision
- Engagement tool during presentations
- Discussion starter about AI ethics and bias in emotion recognition

## File Structure

```
facial-expression-app/
├── index.html      # Main application page
├── app.js          # Detection logic and webcam handling
├── styles.css      # UI styling
└── README.md       # This file
```

## License

Built for internal use at Laerdal Medical AS.
