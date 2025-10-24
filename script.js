const quizData = [
    {
        question: "Which country recently hosted the G20 Summit 2023?",
        options: ["India", "Japan", "USA", "Brazil"],
        correct: "India"
    },
    {
        question: "The United Nations was founded in which year?",
        options: ["1919", "1945", "1950", "1965"],
        correct: "1945"
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Canberra", "Melbourne", "Perth"],
        correct: "Canberra"
    },
    {
        question: "Which planet is known as the 'Red Planet'?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: "Mars"
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "B. R. Ambedkar"],
        correct: "Mahatma Gandhi"
    }
];

const welcomeScreen = document.querySelector('.welcome-screen');
const quizScreen = document.querySelector('.quiz-screen');
const finalScoreScreen = document.querySelector('.final-score-screen');

const startQuizBtn = document.getElementById('start-quiz-btn');
const restartQuizBtn = document.getElementById('restart-quiz-btn');

const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('high-score');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const correctAnswerEl = document.getElementById('correct-answer');

const finalScoreEl = document.getElementById('final-score');
const achievementEl = document.getElementById('achievement');
const prizeEl = document.getElementById('prize');

let currentQuestionIndex = 0;
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;

highScoreEl.textContent = highScore;

const correctSound = new Audio('assets/correct.mp3');
const wrongSound = new Audio('assets/wrong.mp3');
const winSound = new Audio('assets/win.mp3');

startQuizBtn.addEventListener('click', startQuiz);
restartQuizBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    welcomeScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach(option => {
        const button = document.createElement('div');
        button.textContent = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectAnswer(option, button));
        optionsEl.appendChild(button);
    });
}

function selectAnswer(selectedOption, button) {
    const correctAnsw = quizData[currentQuestionIndex].correct;
    if (selectedOption === correctAnsw) {
        score++;
        scoreEl.textContent = score;
        button.classList.add('correct');
        feedbackEl.textContent = 'Correct!';
        correctSound.play();
    } else {
        button.classList.add('wrong');
        feedbackEl.textContent = 'Wrong!';
        wrongSound.play();
    }

    correctAnswerEl.textContent = `Correct Answer: ${correctAnsw}`;

    document.querySelectorAll('.option').forEach(option => {
        option.style.pointerEvents = 'none';
        if (option.textContent === correctAnsw) {
            option.classList.add('correct');
        }
    });

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            feedbackEl.textContent = '';
            correctAnswerEl.textContent = '';
            showQuestion();
        } else {
            showFinalScore();
        }
    }, 2000);
}

function showFinalScore() {
    quizScreen.style.display = 'none';
    finalScoreScreen.style.display = 'block';
    finalScoreEl.textContent = score;

    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
        highScoreEl.textContent = highScore;
    }

    let achievement = '';
    if (score === 5) {
        achievement = 'Quiz Master';
        winSound.play();
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    } else if (score >= 3) {
        achievement = 'Learner';
    } else {
        achievement = 'Explorer';
    }
    achievementEl.textContent = achievement;

    const prizes = ['🎁 10% Off Coupon', '🎁 Free E-book', '🎁 1 Month Subscription'];
    prizeEl.textContent = prizes[Math.floor(Math.random() * prizes.length)];
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreEl.textContent = 0;
    finalScoreScreen.style.display = 'none';
    welcomeScreen.style.display = 'block';
    feedbackEl.textContent = '';
    correctAnswerEl.textContent = '';
}
