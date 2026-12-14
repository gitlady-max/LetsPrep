/* =========================================================
   LETSPREP - DSA PAGE JAVASCRIPT
========================================================= */


/* =========================================================
   COMPANY DATA
========================================================= */

const companies = [
    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "Cognizant",
    "Capgemini",
    "Amazon",
    "Microsoft",
    "Google",
    "Adobe",
    "Oracle",
    "Salesforce"
];


/* =========================================================
   QUESTION BANK
   20 QUESTIONS PER COMPANY
========================================================= */

const questionTemplates = [

    {
        topic: "Arrays",
        level: "Easy",
        question: "Find the largest element in an array.",
        time: "15 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Traverse the array while maintaining the maximum element found so far."
    },

    {
        topic: "Arrays",
        level: "Easy",
        question: "Find the second largest element in an array.",
        time: "15 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Maintain the largest and second-largest values during one traversal."
    },

    {
        topic: "Arrays",
        level: "Easy",
        question: "Remove duplicate elements from a sorted array.",
        time: "20 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Use the two-pointer technique to overwrite duplicate values."
    },

    {
        topic: "Strings",
        level: "Easy",
        question: "Check whether a given string is a palindrome.",
        time: "15 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Compare characters from both ends while moving toward the center."
    },

    {
        topic: "Strings",
        level: "Easy",
        question: "Count the frequency of each character in a string.",
        time: "15 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(k)",
        description:
            "Use a hash map or frequency array to store character counts."
    },

    {
        topic: "Searching",
        level: "Easy",
        question: "Implement binary search on a sorted array.",
        time: "15 mins",
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        description:
            "Repeatedly divide the search range into two halves."
    },

    {
        topic: "Sorting",
        level: "Easy",
        question: "Implement bubble sort.",
        time: "20 mins",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        description:
            "Repeatedly compare adjacent elements and swap them when required."
    },

    {
        topic: "Linked List",
        level: "Easy",
        question: "Reverse a singly linked list.",
        time: "20 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Use three pointers: previous, current and next."
    },

    {
        topic: "Stack",
        level: "Easy",
        question: "Implement a stack using an array.",
        time: "15 mins",
        timeComplexity: "O(1)",
        spaceComplexity: "O(n)",
        description:
            "Maintain a top pointer and implement push, pop and peek operations."
    },

    {
        topic: "Queue",
        level: "Easy",
        question: "Implement a queue using an array.",
        time: "20 mins",
        timeComplexity: "O(1)",
        spaceComplexity: "O(n)",
        description:
            "Maintain front and rear indexes for insertion and deletion."
    },


    {
        topic: "Arrays",
        level: "Medium",
        question: "Find the maximum subarray sum.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Apply Kadane's algorithm by maintaining the best ending-at-current-index sum."
    },

    {
        topic: "Arrays",
        level: "Medium",
        question: "Find the pair of elements whose sum equals a target.",
        time: "20 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        description:
            "Store previously seen elements in a hash set or hash map."
    },

    {
        topic: "Strings",
        level: "Medium",
        question: "Find the longest substring without repeating characters.",
        time: "30 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(k)",
        description:
            "Use a sliding window with a hash map or set."
    },

    {
        topic: "Linked List",
        level: "Medium",
        question: "Detect a cycle in a linked list.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Use Floyd's slow and fast pointer technique."
    },

    {
        topic: "Trees",
        level: "Medium",
        question: "Perform level order traversal of a binary tree.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        description:
            "Use a queue to process nodes level by level."
    },

    {
        topic: "Sorting",
        level: "Medium",
        question: "Sort an array containing only 0s, 1s and 2s.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        description:
            "Use the Dutch National Flag algorithm with three pointers."
    },

    {
        topic: "Stack",
        level: "Medium",
        question: "Find the next greater element for every array element.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        description:
            "Use a monotonic stack while traversing the array."
    },

    {
        topic: "Recursion",
        level: "Medium",
        question: "Generate all subsets of a given array.",
        time: "30 mins",
        timeComplexity: "O(2ⁿ)",
        spaceComplexity: "O(n)",
        description:
            "At every element, choose either to include it or exclude it."
    },

    {
        topic: "Graphs",
        level: "Medium",
        question: "Perform Breadth First Search on a graph.",
        time: "25 mins",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        description:
            "Use a queue and a visited array to explore vertices level by level."
    },

    {
        topic: "Dynamic Programming",
        level: "Medium",
        question: "Solve the climbing stairs problem using dynamic programming.",
        time: "25 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        description:
            "Define the number of ways to reach each step using the previous two states."
    },


    {
        topic: "Trees",
        level: "Hard",
        question: "Find the lowest common ancestor of two nodes in a binary tree.",
        time: "35 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(h)",
        description:
            "Recursively search both subtrees and determine where their paths intersect."
    },

    {
        topic: "Graphs",
        level: "Hard",
        question: "Find the shortest path between vertices using Dijkstra's algorithm.",
        time: "40 mins",
        timeComplexity: "O((V+E)logV)",
        spaceComplexity: "O(V)",
        description:
            "Use a priority queue and repeatedly process the vertex with minimum distance."
    },

    {
        topic: "Dynamic Programming",
        level: "Hard",
        question: "Solve the 0/1 Knapsack problem.",
        time: "40 mins",
        timeComplexity: "O(nW)",
        spaceComplexity: "O(nW)",
        description:
            "For every item decide whether including it produces a better result."
    },

    {
        topic: "Dynamic Programming",
        level: "Hard",
        question: "Find the longest common subsequence of two strings.",
        time: "40 mins",
        timeComplexity: "O(nm)",
        spaceComplexity: "O(nm)",
        description:
            "Build a DP table representing the best subsequence for every prefix pair."
    },

    {
        topic: "Graphs",
        level: "Hard",
        question: "Detect a cycle in a directed graph.",
        time: "35 mins",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        description:
            "Use DFS with a recursion stack or apply Kahn's topological sorting approach."
    },

    {
        topic: "Trees",
        level: "Hard",
        question: "Serialize and deserialize a binary tree.",
        time: "45 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        description:
            "Represent the tree using preorder traversal and null markers."
    },

    {
        topic: "Arrays",
        level: "Hard",
        question: "Find the median of two sorted arrays.",
        time: "45 mins",
        timeComplexity: "O(log(min(n,m)))",
        spaceComplexity: "O(1)",
        description:
            "Use binary search to find a valid partition between the two arrays."
    },

    {
        topic: "Strings",
        level: "Hard",
        question: "Find the minimum window substring containing all characters of another string.",
        time: "45 mins",
        timeComplexity: "O(n)",
        spaceComplexity: "O(k)",
        description:
            "Use a sliding window and frequency map to maintain the required characters."
    },

    {
        topic: "Dynamic Programming",
        level: "Hard",
        question: "Find the length of the longest increasing subsequence.",
        time: "40 mins",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        description:
            "Maintain the smallest possible tail value for increasing subsequences."
    },

    {
        topic: "Graphs",
        level: "Hard",
        question: "Find a minimum spanning tree using Kruskal's algorithm.",
        time: "40 mins",
        timeComplexity: "O(E log E)",
        spaceComplexity: "O(V)",
        description:
            "Sort edges by weight and use Disjoint Set Union to avoid cycles."
    }

];


/* =========================================================
   GENERATE COMPANY-WISE QUESTIONS
========================================================= */

let questions = [];

let questionId = 1;

companies.forEach(company => {

    /*
       Select 20 questions from the bank.

       The offset makes different companies receive
       different combinations of topics and levels.
    */

    const offset = companies.indexOf(company) % questionTemplates.length;

    for (let i = 0; i < 20; i++) {

        const template =
            questionTemplates[
                (offset + i) % questionTemplates.length
            ];

        questions.push({

            id: questionId++,

            company: company,

            topic: template.topic,

            level: template.level,

            question: template.question,

            time: template.time,

            timeComplexity: template.timeComplexity,

            spaceComplexity: template.spaceComplexity,

            description: template.description

        });

    }

});


/* =========================================================
   STATE
========================================================= */

let selectedCompany = "All";

let selectedQuestion = null;

let solvedQuestions =
    JSON.parse(
        localStorage.getItem("letsPrepSolvedDSA")
    ) || [];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const questionsContainer =
    document.getElementById("questionsContainer");

const questionCount =
    document.getElementById("questionCount");

const searchInput =
    document.getElementById("searchInput");

const topicFilter =
    document.getElementById("topicFilter");

const levelFilter =
    document.getElementById("levelFilter");

const resetFilters =
    document.getElementById("resetFilters");

const noResults =
    document.getElementById("noResults");

const solvedCount =
    document.getElementById("solvedCount");

const progressFill =
    document.getElementById("progressFill");

const progressPercentage =
    document.getElementById("progressPercentage");


/* =========================================================
   RENDER QUESTIONS
========================================================= */

function renderQuestions() {

    const searchTerm =
        searchInput.value
            .trim()
            .toLowerCase();

    const topic =
        topicFilter.value;

    const level =
        levelFilter.value;


    const filteredQuestions =
        questions.filter(item => {

            const companyMatch =
                selectedCompany === "All" ||
                item.company === selectedCompany;

            const topicMatch =
                topic === "All" ||
                item.topic === topic;

            const levelMatch =
                level === "All" ||
                item.level === level;

            const searchMatch =
                item.question
                    .toLowerCase()
                    .includes(searchTerm) ||

                item.topic
                    .toLowerCase()
                    .includes(searchTerm) ||

                item.company
                    .toLowerCase()
                    .includes(searchTerm);

            return (
                companyMatch &&
                topicMatch &&
                levelMatch &&
                searchMatch
            );

        });


    questionCount.textContent =
        filteredQuestions.length;


    if (filteredQuestions.length === 0) {

        questionsContainer.innerHTML = "";

        noResults.classList.remove("hidden");

        return;

    }


    noResults.classList.add("hidden");


    questionsContainer.innerHTML =
        filteredQuestions
            .map(createQuestionCard)
            .join("");

}


/* =========================================================
   QUESTION CARD
========================================================= */

function createQuestionCard(item) {

    const isSolved =
        solvedQuestions.includes(item.id);


    return `

        <article class="question-card
            ${isSolved ? "solved" : ""}">

            <div class="question-top">

                <span class="company-name">

                    <i class="fa-solid fa-building"></i>

                    ${item.company}

                </span>

                <span class="level ${item.level.toLowerCase()}">

                    ${item.level}

                </span>

            </div>


            <h3>
                ${item.question}
            </h3>


            <div class="question-meta">

                <span class="topic-tag">
                    ${item.topic}
                </span>

                <span class="question-id">
                    #${String(item.id).padStart(3, "0")}
                </span>

            </div>


            <button
                class="practice-btn"
                onclick="openPracticeModal(${item.id})">

                ${
                    isSolved
                    ? '<i class="fa-solid fa-check"></i> Solved'
                    : '<i class="fa-solid fa-play"></i> Practice'
                }

            </button>

        </article>

    `;

}


/* =========================================================
   COMPANY FILTER
========================================================= */

document
    .querySelectorAll(".company-tab")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".company-tab")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            selectedCompany =
                button.dataset.company;

            renderQuestions();

        });

    });


/* =========================================================
   SEARCH + FILTER EVENTS
========================================================= */

searchInput.addEventListener(
    "input",
    renderQuestions
);

topicFilter.addEventListener(
    "change",
    renderQuestions
);

levelFilter.addEventListener(
    "change",
    renderQuestions
);


/* =========================================================
   RESET
========================================================= */

function resetAllFilters() {

    selectedCompany = "All";

    searchInput.value = "";

    topicFilter.value = "All";

    levelFilter.value = "All";


    document
        .querySelectorAll(".company-tab")
        .forEach(btn =>
            btn.classList.remove("active")
        );


    document
        .querySelector(
            '.company-tab[data-company="All"]'
        )
        .classList.add("active");


    renderQuestions();

}


resetFilters.addEventListener(
    "click",
    resetAllFilters
);


/* =========================================================
   PRACTICE MODAL
========================================================= */

function openPracticeModal(id) {

    const question =
        questions.find(item =>
            item.id === id
        );

    if (!question) return;

    selectedQuestion = question;


    document.getElementById(
        "modalNumber"
    ).textContent =
        `Question ${String(question.id).padStart(2, "0")}`;


    document.getElementById(
        "modalLevel"
    ).textContent =
        question.level;


    document.getElementById(
        "modalCompany"
    ).textContent =
        question.company;


    document.getElementById(
        "modalQuestion"
    ).textContent =
        question.question;


    document.getElementById(
        "modalTopic"
    ).textContent =
        question.topic;


    document.getElementById(
        "modalTime"
    ).textContent =
        question.time;


    document.getElementById(
        "modalDescription"
    ).textContent =
        question.description;


    document.getElementById(
        "modalTimeComplexity"
    ).textContent =
        question.timeComplexity;


    document.getElementById(
        "modalSpaceComplexity"
    ).textContent =
        question.spaceComplexity;


    updateSolveButton();


    document
        .getElementById("practiceModal")
        .classList.add("show");


    document.body.style.overflow =
        "hidden";

}


function closePracticeModal() {

    document
        .getElementById("practiceModal")
        .classList.remove("show");

    document.body.style.overflow =
        "";

}


/* =========================================================
   MARK AS SOLVED
========================================================= */

document
    .getElementById("modalSolveBtn")
    .addEventListener("click", () => {

        if (!selectedQuestion) return;


        const id =
            selectedQuestion.id;


        if (solvedQuestions.includes(id)) {

            solvedQuestions =
                solvedQuestions.filter(
                    item => item !== id
                );

        } else {

            solvedQuestions.push(id);

        }


        localStorage.setItem(
            "letsPrepSolvedDSA",
            JSON.stringify(solvedQuestions)
        );


        updateProgress();

        updateSolveButton();

        renderQuestions();

    });


function updateSolveButton() {

    const button =
        document.getElementById(
            "modalSolveBtn"
        );


    if (!selectedQuestion) return;


    const solved =
        solvedQuestions.includes(
            selectedQuestion.id
        );


    if (solved) {

        button.innerHTML =
            '<i class="fa-solid fa-rotate-left"></i> Mark as Unsolved';

        button.classList.add(
            "completed"
        );

    } else {

        button.innerHTML =
            '<i class="fa-solid fa-check"></i> Mark as Solved';

        button.classList.remove(
            "completed"
        );

    }

}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    solvedCount.textContent =
        solvedQuestions.length;


    const percentage =
        Math.min(
            100,
            Math.round(
                (
                    solvedQuestions.length /
                    questions.length
                ) * 100
            )
        );


    progressFill.style.width =
        `${percentage}%`;


    progressPercentage.textContent =
        `${percentage}%`;

}


updateProgress();


/* =========================================================
   GRID / LIST VIEW
========================================================= */

document
    .getElementById("gridView")
    .addEventListener("click", () => {

        questionsContainer
            .classList.remove("list-mode");

        document
            .getElementById("gridView")
            .classList.add("active");

        document
            .getElementById("listView")
            .classList.remove("active");

    });


document
    .getElementById("listView")
    .addEventListener("click", () => {

        questionsContainer
            .classList.add("list-mode");

        document
            .getElementById("listView")
            .classList.add("active");

        document
            .getElementById("gridView")
            .classList.remove("active");

    });


/* =========================================================
   LOGIN MODAL
========================================================= */

function openLogin() {

    document
        .getElementById("loginModal")
        .classList.add("show");

    document.body.style.overflow =
        "hidden";

}


function closeLogin() {

    document
        .getElementById("loginModal")
        .classList.remove("show");

    document.body.style.overflow =
        "";

}


/* =========================================================
   PASSWORD VISIBILITY
========================================================= */

const togglePassword =
    document.getElementById(
        "togglePassword"
    );


if (togglePassword) {

    togglePassword.addEventListener(
        "click",
        () => {

            const password =
                document.getElementById(
                    "loginPassword"
                );

            const icon =
                togglePassword.querySelector(
                    "i"
                );


            if (
                password.type ===
                "password"
            ) {

                password.type =
                    "text";

                icon.className =
                    "fa-solid fa-eye-slash";

            } else {

                password.type =
                    "password";

                icon.className =
                    "fa-solid fa-eye";

            }

        }
    );

}


/* =========================================================
   LOGIN FORM
========================================================= */

document
    .getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const email =
            document.getElementById(
                "loginEmail"
            ).value.trim();


        const password =
            document.getElementById(
                "loginPassword"
            ).value.trim();


        const message =
            document.getElementById(
                "loginMessage"
            );


        if (!email || !password) {

            message.textContent =
                "Please enter email and password.";

            message.style.color =
                "#c46b6b";

            return;

        }


        message.textContent =
            "Login successful! This is a frontend demo.";

        message.style.color =
            "#62a984";


        setTimeout(() => {

            closeLogin();

        }, 1200);

    });


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );

const navMenu =
    document.getElementById(
        "navMenu"
    );


if (menuToggle) {

    menuToggle.addEventListener(
        "click",
        () => {

            navMenu.classList.toggle(
                "active"
            );

        }
    );

}


/* =========================================================
   CLOSE MODALS WITH ESC
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closePracticeModal();

            closeLogin();

        }

    }
);


/* =========================================================
   INITIAL RENDER
========================================================= */

renderQuestions();