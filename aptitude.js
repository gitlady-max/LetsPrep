/* =====================================================
   LETSPREP APTITUDE PREP
===================================================== */


/* =====================================================
   QUESTION BANK
===================================================== */

const aptitudeQuestions = [

    /* =========================
       QUANTITATIVE
    ========================= */

    {
        id: 1,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "easy",
        question: "A number is increased by 20% and then decreased by 20%. What is the overall percentage change?",
        options: [
            "4% increase",
            "4% decrease",
            "No change",
            "2% decrease"
        ],
        answer: 1,
        explanation: "Take 100. After 20% increase = 120. After 20% decrease = 96. Therefore, the overall decrease is 4%."
    },

    {
        id: 2,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "easy",
        question: "If 5 pens cost ₹100, what is the cost of 8 pens?",
        options: [
            "₹120",
            "₹140",
            "₹160",
            "₹180"
        ],
        answer: 2,
        explanation: "One pen costs ₹20. Therefore, 8 pens cost 8 × 20 = ₹160."
    },

    {
        id: 3,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "medium",
        question: "A train travels 360 km in 5 hours. What is its average speed?",
        options: [
            "60 km/h",
            "72 km/h",
            "75 km/h",
            "80 km/h"
        ],
        answer: 1,
        explanation: "Speed = Distance / Time = 360 / 5 = 72 km/h."
    },

    {
        id: 4,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "medium",
        question: "The average of 5 numbers is 24. If one number is removed, the average becomes 20. What is the removed number?",
        options: [
            "30",
            "35",
            "40",
            "45"
        ],
        answer: 2,
        explanation: "Total of 5 numbers = 5 × 24 = 120. Total of remaining 4 = 4 × 20 = 80. Removed number = 40."
    },

    {
        id: 5,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "hard",
        question: "A sum of money becomes ₹1,331 in 3 years at 10% compound interest annually. What was the principal?",
        options: [
            "₹900",
            "₹1,000",
            "₹1,100",
            "₹1,200"
        ],
        answer: 1,
        explanation: "Amount = P(1.1)^3. Therefore 1331 = P × 1.331, giving P = ₹1000."
    },

    {
        id: 6,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "easy",
        question: "What is 25% of 240?",
        options: [
            "40",
            "50",
            "60",
            "80"
        ],
        answer: 2,
        explanation: "25% = 1/4. Therefore 240 ÷ 4 = 60."
    },

    {
        id: 7,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "medium",
        question: "A man can complete a work in 12 days. What fraction of the work does he complete in one day?",
        options: [
            "1/6",
            "1/10",
            "1/12",
            "1/24"
        ],
        answer: 2,
        explanation: "If the complete work takes 12 days, one day's work is 1/12."
    },

    {
        id: 8,
        topic: "quantitative",
        topicName: "Quantitative",
        difficulty: "hard",
        question: "Two numbers are in the ratio 3:5 and their sum is 64. What is the larger number?",
        options: [
            "24",
            "32",
            "40",
            "48"
        ],
        answer: 2,
        explanation: "Total ratio = 8. One part = 64/8 = 8. Larger number = 5 × 8 = 40."
    },


    /* =========================
       LOGICAL REASONING
    ========================= */

    {
        id: 9,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "easy",
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: [
            "24",
            "30",
            "32",
            "36"
        ],
        answer: 2,
        explanation: "Each number is multiplied by 2. Therefore, 16 × 2 = 32."
    },

    {
        id: 10,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "medium",
        question: "If CAT is coded as DBU, how is DOG coded?",
        options: [
            "EPH",
            "EOG",
            "DPH",
            "FPI"
        ],
        answer: 0,
        explanation: "Each letter is shifted one position forward: D→E, O→P, G→H."
    },

    {
        id: 11,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "medium",
        question: "Find the odd one out.",
        options: [
            "Apple",
            "Mango",
            "Potato",
            "Banana"
        ],
        answer: 2,
        explanation: "Apple, mango and banana are fruits. Potato is a vegetable."
    },

    {
        id: 12,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "hard",
        question: "A is taller than B. B is taller than C. D is taller than A. Who is the tallest?",
        options: [
            "A",
            "B",
            "C",
            "D"
        ],
        answer: 3,
        explanation: "D > A > B > C, so D is the tallest."
    },

    {
        id: 13,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "easy",
        question: "Find the next letter: A, C, E, G, ?",
        options: [
            "H",
            "I",
            "J",
            "K"
        ],
        answer: 1,
        explanation: "Letters are skipping one letter each time: A, C, E, G, I."
    },

    {
        id: 14,
        topic: "logical",
        topicName: "Logical Reasoning",
        difficulty: "hard",
        question: "If all roses are flowers and some flowers fade quickly, which statement is definitely true?",
        options: [
            "All roses fade quickly",
            "Some roses fade quickly",
            "All roses are flowers",
            "No roses fade quickly"
        ],
        answer: 2,
        explanation: "The only definite statement from the information is that all roses are flowers."
    },


    /* =========================
       VERBAL
    ========================= */

    {
        id: 15,
        topic: "verbal",
        topicName: "Verbal Ability",
        difficulty: "easy",
        question: "Choose the synonym of 'Rapid'.",
        options: [
            "Slow",
            "Fast",
            "Weak",
            "Late"
        ],
        answer: 1,
        explanation: "Rapid means fast or very quick."
    },

    {
        id: 16,
        topic: "verbal",
        topicName: "Verbal Ability",
        difficulty: "medium",
        question: "Choose the antonym of 'Ancient'.",
        options: [
            "Old",
            "Historic",
            "Modern",
            "Traditional"
        ],
        answer: 2,
        explanation: "Modern is the opposite of ancient."
    },

    {
        id: 17,
        topic: "verbal",
        topicName: "Verbal Ability",
        difficulty: "easy",
        question: "Choose the grammatically correct sentence.",
        options: [
            "She don't like coffee.",
            "She doesn't likes coffee.",
            "She doesn't like coffee.",
            "She not like coffee."
        ],
        answer: 2,
        explanation: "With 'doesn't', the main verb remains in its base form: like."
    },

    {
        id: 18,
        topic: "verbal",
        topicName: "Verbal Ability",
        difficulty: "hard",
        question: "Choose the correctly spelled word.",
        options: [
            "Accomodation",
            "Accommodation",
            "Acommodation",
            "Accommadation"
        ],
        answer: 1,
        explanation: "The correct spelling is Accommodation."
    },


    /* =========================
       DATA INTERPRETATION
    ========================= */

    {
        id: 19,
        topic: "data",
        topicName: "Data Interpretation",
        difficulty: "easy",
        question: "A company sold 200 units in January and 300 units in February. What was the percentage increase?",
        options: [
            "25%",
            "40%",
            "50%",
            "60%"
        ],
        answer: 2,
        explanation: "Increase = 100. Percentage increase = 100/200 × 100 = 50%."
    },

    {
        id: 20,
        topic: "data",
        topicName: "Data Interpretation",
        difficulty: "medium",
        question: "A student's marks in three subjects are 70, 80 and 90. What is the average?",
        options: [
            "75",
            "80",
            "85",
            "90"
        ],
        answer: 1,
        explanation: "Average = (70 + 80 + 90) / 3 = 80."
    },

    {
        id: 21,
        topic: "data",
        topicName: "Data Interpretation",
        difficulty: "hard",
        question: "A product's price increases from ₹800 to ₹1,000. What is the percentage increase?",
        options: [
            "20%",
            "25%",
            "30%",
            "35%"
        ],
        answer: 1,
        explanation: "Increase = ₹200. Percentage = 200/800 × 100 = 25%."
    },


    /* =========================
       PROBABILITY
    ========================= */

    {
        id: 22,
        topic: "probability",
        topicName: "Probability",
        difficulty: "easy",
        question: "What is the probability of getting a head when a fair coin is tossed?",
        options: [
            "0",
            "1/4",
            "1/2",
            "1"
        ],
        answer: 2,
        explanation: "A fair coin has two equally likely outcomes. Probability of head = 1/2."
    },

    {
        id: 23,
        topic: "probability",
        topicName: "Probability",
        difficulty: "medium",
        question: "What is the probability of rolling a 6 on a fair six-sided die?",
        options: [
            "1/2",
            "1/3",
            "1/6",
            "1/12"
        ],
        answer: 2,
        explanation: "There is one favorable outcome out of six possible outcomes, so probability = 1/6."
    },

    {
        id: 24,
        topic: "probability",
        topicName: "Probability",
        difficulty: "hard",
        question: "A bag contains 3 red balls and 2 blue balls. What is the probability of drawing a red ball?",
        options: [
            "2/5",
            "3/5",
            "1/2",
            "3/4"
        ],
        answer: 1,
        explanation: "Total balls = 5. Red balls = 3. Probability = 3/5."
    }

];


/* =====================================================
   STATE
===================================================== */

let selectedTopic = "all";
let selectedDifficulty = "all";

let filteredQuestions = [...aptitudeQuestions];

let currentIndex = 0;
let score = 0;

let answered = false;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const questionTopic = document.getElementById("questionTopic");
const questionNumber = document.getElementById("questionNumber");

const difficultyBadge = document.getElementById("difficultyBadge");

const currentProgress = document.getElementById("currentProgress");
const totalProgress = document.getElementById("totalProgress");

const nextBtn = document.getElementById("nextBtn");

const answerMessage = document.getElementById("answerMessage");

const scoreDisplay = document.getElementById("scoreDisplay");

const solvedCount = document.getElementById("solvedCount");
const heroSolved = document.getElementById("heroSolved");

const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const totalQuestionsHero =
    document.getElementById("totalQuestionsHero");


/* =====================================================
   LOCAL STORAGE
===================================================== */

function getSolvedCount() {

    return Number(
        localStorage.getItem("aptitudeSolved") || 0
    );

}


function updateStoredSolvedCount() {

    const current = getSolvedCount();

    const updated = current + 1;

    localStorage.setItem(
        "aptitudeSolved",
        updated
    );

    updateProgress();

}


function updateProgress() {

    const solved = getSolvedCount();

    solvedCount.textContent = solved;
    heroSolved.textContent = solved;

    const percentage = Math.min(
        100,
        Math.round(
            (solved / aptitudeQuestions.length) * 100
        )
    );

    progressPercent.textContent =
        percentage + "%";

    progressFill.style.width =
        percentage + "%";

}


/* =====================================================
   FILTER QUESTIONS
===================================================== */

function filterQuestions() {

    filteredQuestions =
        aptitudeQuestions.filter(question => {

            const topicMatch =
                selectedTopic === "all" ||
                question.topic === selectedTopic;

            const difficultyMatch =
                selectedDifficulty === "all" ||
                question.difficulty === selectedDifficulty;

            return topicMatch && difficultyMatch;

        });


    currentIndex = 0;
    score = 0;

    updateScore();

    renderQuestion();

}


/* =====================================================
   RENDER QUESTION
===================================================== */

function renderQuestion() {

    answered = false;

    answerMessage.className =
        "answer-message";

    answerMessage.innerHTML = "";

    nextBtn.disabled = true;

    if (filteredQuestions.length === 0) {

        questionText.textContent =
            "No questions found for this combination.";

        optionsContainer.innerHTML = "";

        return;

    }


    const question =
        filteredQuestions[currentIndex];


    questionTopic.textContent =
        question.topicName;

    questionNumber.textContent =
        `Question ${currentIndex + 1}`;

    currentProgress.textContent =
        currentIndex + 1;

    totalProgress.textContent =
        filteredQuestions.length;


    totalQuestionsHero.textContent =
        aptitudeQuestions.length;


    difficultyBadge.textContent =
        capitalize(question.difficulty);

    difficultyBadge.className =
        "difficulty-badge " +
        question.difficulty;


    questionText.textContent =
        question.question;


    optionsContainer.innerHTML = "";


    const letters = ["A", "B", "C", "D"];


    question.options.forEach((option, index) => {

        const button =
            document.createElement("button");

        button.className = "option";

        button.dataset.index = index;


        button.innerHTML = `
            <span class="option-letter">
                ${letters[index]}
            </span>

            <span class="option-text">
                ${option}
            </span>
        `;


        button.addEventListener(
            "click",
            () => selectAnswer(index)
        );


        optionsContainer.appendChild(button);

    });

}


/* =====================================================
   SELECT ANSWER
===================================================== */

function selectAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;


    const question =
        filteredQuestions[currentIndex];


    const optionButtons =
        document.querySelectorAll(".option");


    optionButtons.forEach(button => {

        button.classList.add("disabled");

    });


    optionButtons[
        question.answer
    ].classList.add("correct");


    if (selectedIndex === question.answer) {

        score++;

        answerMessage.className =
            "answer-message success";

        answerMessage.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <strong> Correct!</strong>
            ${question.explanation}
        `;

    } else {

        optionButtons[
            selectedIndex
        ].classList.add("wrong");

        answerMessage.className =
            "answer-message error";

        answerMessage.innerHTML = `
            <i class="fa-solid fa-circle-xmark"></i>
            <strong> Not quite.</strong>
            ${question.explanation}
        `;

    }


    updateStoredSolvedCount();

    updateScore();

    nextBtn.disabled = false;

}


/* =====================================================
   NEXT QUESTION
===================================================== */

nextBtn.addEventListener(
    "click",
    nextQuestion
);


function nextQuestion() {

    if (!answered) {
        return;
    }


    currentIndex++;


    if (
        currentIndex >=
        filteredQuestions.length
    ) {

        showCompletion();

        return;

    }


    renderQuestion();

}


/* =====================================================
   COMPLETION
===================================================== */

function showCompletion() {

    const total =
        filteredQuestions.length;


    const percentage =
        Math.round((score / total) * 100);


    questionTopic.textContent =
        "Practice Complete";

    questionNumber.textContent =
        "Well done!";


    difficultyBadge.textContent =
        percentage >= 70
            ? "Great Score"
            : "Keep Practicing";


    difficultyBadge.className =
        percentage >= 70
            ? "difficulty-badge easy"
            : "difficulty-badge medium";


    questionText.textContent =
        `You scored ${score} out of ${total}.`;


    optionsContainer.innerHTML = `
        <div class="completion-box">

            <div class="completion-icon">
                <i class="fa-solid fa-trophy"></i>
            </div>

            <h3>
                ${getCompletionMessage(percentage)}
            </h3>

            <p>
                You answered ${score} correctly
                out of ${total} questions.
            </p>

            <div class="completion-score">
                ${percentage}%
            </div>

            <button
                class="restart-btn"
                id="restartBtn">
                <i class="fa-solid fa-rotate-right"></i>
                Practice Again
            </button>

        </div>
    `;


    answerMessage.className =
        "answer-message";

    answerMessage.innerHTML = "";

    nextBtn.disabled = true;


    document
        .getElementById("restartBtn")
        .addEventListener(
            "click",
            () => {

                currentIndex = 0;
                score = 0;

                updateScore();

                renderQuestion();

            }
        );

}


function getCompletionMessage(percentage) {

    if (percentage >= 90) {
        return "Excellent! You're placement ready.";
    }

    if (percentage >= 70) {
        return "Great work! Keep practicing.";
    }

    if (percentage >= 50) {
        return "Good attempt! Improve your weak areas.";
    }

    return "Keep practicing. You will improve!";
}


/* =====================================================
   SCORE
===================================================== */

function updateScore() {

    scoreDisplay.textContent =
        `${score} / ${filteredQuestions.length}`;

}


/* =====================================================
   TOPIC BUTTONS
===================================================== */

const topicButtons =
    document.querySelectorAll(".topic-card");


topicButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            topicButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            selectedTopic =
                button.dataset.topic;


            filterQuestions();

        }
    );

});


/* =====================================================
   DIFFICULTY BUTTONS
===================================================== */

const difficultyButtons =
    document.querySelectorAll(".difficulty-btn");


difficultyButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            difficultyButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            selectedDifficulty =
                button.dataset.difficulty;


            filterQuestions();

        }
    );

});


/* =====================================================
   NAVBAR MOBILE MENU
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


menuToggle.addEventListener(
    "click",
    () => {

        navMenu.classList.toggle("show");

        const icon =
            menuToggle.querySelector("i");


        if (navMenu.classList.contains("show")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    }
);


/* Close mobile menu after navigation */

document
    .querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove("show");

                const icon =
                    menuToggle.querySelector("i");

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }
        );

    });


/* =====================================================
   LOGIN MODAL
===================================================== */

const loginModal =
    document.getElementById("loginModal");

const openLogin =
    document.getElementById("openLogin");

const closeLogin =
    document.getElementById("closeLogin");

const loginForm =
    document.getElementById("loginForm");


openLogin.addEventListener(
    "click",
    () => {

        loginModal.classList.add("show");

    }
);


closeLogin.addEventListener(
    "click",
    () => {

        loginModal.classList.remove("show");

    }
);


loginModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            loginModal
        ) {

            loginModal.classList.remove("show");

        }

    }
);


loginForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "studentName"
            ).value.trim();

        const email =
            document.getElementById(
                "studentEmail"
            ).value.trim();


        localStorage.setItem(
            "letsPrepStudentName",
            name
        );

        localStorage.setItem(
            "letsPrepStudentEmail",
            email
        );

        localStorage.setItem(
            "letsPrepLoggedIn",
            "true"
        );


        openLogin.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <span>${name}</span>
        `;


        loginModal.classList.remove("show");


        loginForm.reset();

    }
);


/* =====================================================
   RESTORE LOGIN
===================================================== */

function restoreLogin() {

    const loggedIn =
        localStorage.getItem(
            "letsPrepLoggedIn"
        );

    const name =
        localStorage.getItem(
            "letsPrepStudentName"
        );


    if (
        loggedIn === "true" &&
        name
    ) {

        openLogin.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <span>${name}</span>
        `;

    }

}


/* =====================================================
   HELPER
===================================================== */

function capitalize(text) {

    return text.charAt(0).toUpperCase() +
        text.slice(1);

}


/* =====================================================
   INITIALIZE
===================================================== */

updateProgress();

updateScore();

restoreLogin();

renderQuestion();