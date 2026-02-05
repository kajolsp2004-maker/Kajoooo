// Quiz Questions - Customize these with your own questions!
const quizQuestions = [
    {
        question: "What is my favourite color?",
        options: ["Pink", "White", "Red", "Blue"],
        correctAnswers: [0, 1] // Pink or White (either is correct)
    },
    {
        question: "How did we meet?",
        options: ["School", "Friends", "Online", "Unexpected"],
        correctAnswers: [2] // Online (index 2)
    },
    {
        question: "What I love to wear?",
        options: ["Comfy", "Traditional", "Trendy", "Ur choice"],
        correctAnswers: [3] // Ur choice (index 3)
    },
    {
        question: "What is my favorite food?",
        options: ["Alfaham mandi", "Alfaham and porotta", "Kunafa", "Porotta and beef"],
        correctAnswers: [0] // Alfaham mandi (index 0)
    },
    {
        question: "When am I the happiest?",
        options: ["My friends", "My family", "With you", "When I am alone"],
        correctAnswers: [2] // With you (index 2)
    }
];

let currentQuestion = 0;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const successScreen = document.getElementById('success-screen');
const finalScreen = document.getElementById('final-screen');
const wrongScreen = document.getElementById('wrong-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const noBtn = document.getElementById('no-btn');

// Initialize
function init() {
    totalQuestionsSpan.textContent = quizQuestions.length;
    setupNoButton();
}

// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    showScreen(quizScreen);
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestion + 1;

    // Update progress bar
    const progressPercent = (currentQuestion / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';

    // Clear and create options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
}

// Select Answer
function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Check if selected answer is one of the correct answers
    const isCorrect = question.correctAnswers.includes(selectedIndex);

    if (isCorrect) {
        buttons[selectedIndex].classList.add('correct');

        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < quizQuestions.length) {
                loadQuestion();
            } else {
                // All questions answered correctly!
                progressBar.style.width = '100%';
                setTimeout(() => showScreen(successScreen), 500);
            }
        }, 1000);
    } else {
        buttons[selectedIndex].classList.add('wrong');
        // Highlight the first correct answer
        buttons[question.correctAnswers[0]].classList.add('correct');

        setTimeout(() => {
            showScreen(wrongScreen);
        }, 1500);
    }
}

// Show Screen Helper
function showScreen(screen) {
    [welcomeScreen, quizScreen, successScreen, finalScreen, wrongScreen].forEach(s => {
        s.classList.remove('active');
    });
    screen.classList.add('active');
}

// Say Yes to being Valentine
function sayYes() {
    showScreen(finalScreen);
    createHeartShower();
}

// Restart Quiz
function restartQuiz() {
    currentQuestion = 0;
    showScreen(welcomeScreen);
}

// No Button runs away!
function setupNoButton() {
    noBtn.addEventListener('mouseover', () => {
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 100 - 50;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });

    noBtn.addEventListener('click', () => {
        noBtn.textContent = "odraa kunneee 😡";
        setTimeout(() => {
            noBtn.textContent = "NO";
        }, 1000);
    });
}

// Create heart shower effect
function createHeartShower() {
    const heartsContainer = document.querySelector('.hearts-shower');
    if (!heartsContainer) return;

    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -50px;
                font-size: ${Math.random() * 20 + 20}px;
                animation: fall ${Math.random() * 3 + 2}s linear forwards;
                pointer-events: none;
                z-index: 1000;
            `;
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
}

// Add falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(110vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(style);

// Initialize on load
init();

// Create falling hearts background like rain
function createFallingHearts() {
    const heartsBackground = document.querySelector('.hearts-background');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];

    function createHeart() {
        const heart = document.createElement('span');
        heart.className = 'falling-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        heart.style.animationDuration = (Math.random() * 5 + 4) + 's';
        heart.style.animationDelay = '0s';
        heartsBackground.appendChild(heart);

        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Create hearts continuously
    setInterval(createHeart, 300);

    // Create initial batch
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 200);
    }
}

// Start falling hearts
createFallingHearts();
