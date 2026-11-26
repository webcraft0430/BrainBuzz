// Quiz Questions
const questions = [
    {
        question: "1. What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "3. Which language makes a website interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },
    {
        question: "4. Which HTML tag is used to create a link?",
        answers: [
            "<img>",
            "<a>",
            "<p>",
            "<h1>"
        ],
        correct: 1
    },
    {
        question: "5. Which symbol is used for comments in JavaScript?",
        answers: [
            "<!-- -->",
            "##",
            "//",
            "**"
        ],
        correct: 2
    }
];

// Variables
let currentQuestion = 0;
let score = 0;

// HTML Elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");
const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const result = document.getElementById("result");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");

// Display Question
function showQuestion() {

    let q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    const options = answerButtons.querySelectorAll(".answer-option");

    options.forEach((option, index) => {
        option.querySelector("input").checked = false;
        option.querySelector("span").textContent = q.answers[index];
    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz ✓"
        : "Next Question →";
}

// Check Answer and Move Next
nextButton.addEventListener("click", function () {

    const selectedAnswer =
        document.querySelector('input[name="answer"]:checked');

    if (!selectedAnswer) {
        alert("Please select an answer first!");
        return;
    }

    if (Number(selectedAnswer.value) ===
        questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }

});

function showResult() {

    questionElement.classList.add("hidden");
    answerButtons.classList.add("hidden");
    nextButton.classList.add("hidden");
    document.querySelector(".quiz-info").classList.add("hidden");
    document.querySelector(".progress-bar").classList.add("hidden");

    result.classList.remove("hidden");

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}! 🎉`;

    scoreElement.textContent = `Score: ${score}`;
}

restartButton.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;

    questionElement.classList.remove("hidden");
    answerButtons.classList.remove("hidden");
    nextButton.classList.remove("hidden");
    document.querySelector(".quiz-info").classList.remove("hidden");
    document.querySelector(".progress-bar").classList.remove("hidden");

    result.classList.add("hidden");

    showQuestion();

});

showQuestion();