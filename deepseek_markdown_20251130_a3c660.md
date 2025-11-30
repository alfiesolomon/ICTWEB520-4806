# Skills Assessment Platform

A responsive web-based assessment platform built with HTML, CSS, and JavaScript.

## Features

- 📝 User registration with name input
- 📊 Multiple-choice questions with progress tracking
- 🎯 Real-time score calculation
- 📱 Responsive design for all devices
- 💾 No backend required (runs entirely in browser)

## How to Use

1. Open `index.html` in a web browser
2. Enter your name and click "Start Assessment"
3. Answer all questions by clicking on options
4. Use "Previous" and "Next" buttons to navigate
5. Click "Submit" to see your results
6. Click "Take Again" to restart the assessment

## Customization

### Adding Questions

Edit the `questions` array in `script.js`:

```javascript
{
    question: "Your question here?",
    options: [
        "Option 1",
        "Option 2", 
        "Option 3",
        "Option 4"
    ],
    correct: 0 // Index of correct option (0-3)
}