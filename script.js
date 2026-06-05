// ****  QUIZ DATA  (Array of Objects)  ****
const quiz = [
    {
        question: "What is the capital of Nigeria?",
        options: ["Lagos", "Abuja", "Kano", "Ibadan"],
        answer: "Abuja"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "What is the largest mammal?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        answer: "Blue Whale"
    },
    {
        question: "What is 5 + 3?",
        options: ["7", "8", "9", "10"],
        answer: "8"
    },
    {
        question: "Which language is used for web design?",
        options: ["HTML", "Python", "Java", "C++"],
        answer: "HTML"
    }
];

// ****  VARIABLES  ****
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

// ****  DOM ELEMENTS  ****
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

// ****  LOOP FUNCTION TO LOAD OPTIONS  ****
function loadQuestion() {
    selectedAnswer = null;
    feedbackEl.textContent = "";
    const currentQ = quiz[currentIndex];
    questionEl.textContent = currentQ.question;
    optionsEl.innerHTML = "";
    currentQ.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.classList.add("option");
        btn.addEventListener("click", () => {  selectedAnswer = option;
                // Remove selected class from all buttons
                document.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
                // Add selected class to the selected button
                btn.classList.add("selected");
         });

        optionsEl.appendChild(btn);
    });
}

// ****  CHECK ANSWER FUNCTION  ****
function checkAnswer() {
    const currentQ = quiz[currentIndex];
    if (selectedAnswer === null) {
        feedbackEl.textContent = "Please select an answer!";
        return;
    }
    if (selectedAnswer === currentQ.answer) {
        score++;
        feedbackEl.textContent = "Correct!";
    } else {
        feedbackEl.textContent = `Wrong! The correct answer is ${currentQ.answer}.`;
    }
    scoreEl.textContent = "Score: " + score;
    
}

// ****  NEXT QUESTION FUNCTION  ****
function nextQuestion() {
    if (selectedAnswer === null) {
        feedbackEl.textContent = "Please select an answer before proceeding!";
        return;
    }
    checkAnswer();

    setTimeout(() => {
        currentIndex++;
        if (currentIndex < quiz.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 800);
}

// ****  SHOW RESULT FUNCTION  ****
function showResult() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    finalScore.textContent = `Your final score is ${score} out of ${quiz.length}.`;
}

// **** RESTART QUIZ FUNCTION  ****
function restartQuiz() {
    currentIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    quizBox.classList.remove("hide");
    resultBox.classList.add("hide");

    scoreEl.textContent = "Score: 0";
    feedbackEl.textContent = "";

    loadQuestion();
}
// ****  EVENT LISTENER  ****
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);
// ****  START QUIZ  ****
loadQuestion();