// Assessment questions data
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correct: 2
    },
    {
        question: "What is JavaScript primarily used for?",
        options: [
            "Styling web pages",
            "Database management",
            "Adding interactivity to web pages",
            "Server configuration"
        ],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "<!-- -->",
            "/* */",
            "#"
        ],
        correct: 0
    },
    {
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Programming Interface",
            "Application Process Integration",
            "Automated Programming Interface"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let userName = "";

function startAssessment() {
    const nameInput = document.getElementById('userName');
    if (!nameInput.value.trim()) {
        alert('Please enter your name to start the assessment.');
        return;
    }
    
    userName = nameInput.value.trim();
    document.getElementById('userInfo').style.display = 'none';
    document.getElementById('assessment').style.display = 'block';
    
    showQuestion();
    updateProgress();
}

function showQuestion() {
    const questionContainer = document.getElementById('questionContainer');
    const question = questions[currentQuestion];
    
    questionContainer.innerHTML = `
        <div class="question">${currentQuestion + 1}. ${question.question}</div>
        <div class="options">
            ${question.options.map((option, index) => `
                <div class="option ${userAnswers[currentQuestion] === index ? 'selected' : ''}" 
                     onclick="selectOption(${index})">
                    ${String.fromCharCode(65 + index)}. ${option}
                </div>
            `).join('')}
        </div>
    `;
    
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestion] = optionIndex;
    showQuestion();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
        updateProgress();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
        updateProgress();
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
}

function submitAssessment() {
    let score = 0;
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    const percentage = (score / questions.length) * 100;
    
    document.getElementById('assessment').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    
    const scoreDisplay = document.getElementById('scoreDisplay');
    const feedback = document.getElementById('feedback');
    
    scoreDisplay.textContent = `${score}/${questions.length} (${percentage.toFixed(1)}%)`;
    
    let feedbackMessage = `Great job, ${userName}! `;
    if (percentage >= 80) {
        feedbackMessage += "Excellent! You have a strong understanding of web development fundamentals.";
    } else if (percentage >= 60) {
        feedbackMessage += "Good work! You have a solid foundation, but there's room for improvement.";
    } else {
        feedbackMessage += "Keep learning! Review the basics and try again.";
    }
    
    feedback.textContent = feedbackMessage;
}

function restartAssessment() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    document.getElementById('results').style.display = 'none';
    document.getElementById('userInfo').style.display = 'block';
    document.getElementById('userName').value = '';
}