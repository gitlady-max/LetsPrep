/* =========================================================
   LETSPREP
   COMPANY RESOURCES JAVASCRIPT
   ========================================================= */


/* =========================================================
   QUESTION BANKS
   ========================================================= */


/* -----------------------------
   HR / BEHAVIORAL
   ----------------------------- */

const HR_BANK = [

    "Tell me about yourself.",

    "What are your greatest strengths and weaknesses?",

    "Describe a time you faced a conflict in a team and how you resolved it.",

    "Tell me about a project you are most proud of and why.",

    "Describe a situation where you failed and what you learned from it.",

    "How do you handle criticism of your work?",

    "Tell me about a time you had to learn a new skill quickly.",

    "Describe a time you disagreed with a decision but still had to follow it.",

    "How do you prioritize tasks when you have multiple deadlines?",

    "Tell me about a time you took initiative without being asked.",

    "Describe a situation where you had to convince someone to see things your way.",

    "What motivates you to do your best work?",

    "Tell me about a mistake you made on a project and how you handled it.",

    "How do you stay updated with new technologies?",

    "Where do you see yourself in the next three to five years?"

];


/* -----------------------------
   CORE CS
   ----------------------------- */

const CS_BANK = [

    "Explain the four pillars of Object-Oriented Programming with examples.",

    "What is the difference between an abstract class and an interface?",

    "Explain the difference between compile-time and run-time polymorphism.",

    "What is the difference between a process and a thread?",

    "Explain deadlock and the four conditions required for it to occur.",

    "What is the difference between multitasking, multiprogramming and multithreading?",

    "Explain the difference between stack memory and heap memory.",

    "What is virtual memory and why is it used?",

    "Explain the difference between TCP and UDP.",

    "What happens when you type a URL into a browser and press Enter?",

    "What is the difference between an array and a linked list?",

    "Explain shallow copy and deep copy.",

    "What is garbage collection?",

    "Explain synchronous and asynchronous programming.",

    "What is the difference between a compiler and an interpreter?"

];


/* -----------------------------
   DBMS
   ----------------------------- */

const DBMS_BANK = [

    "What is normalization? Explain 1NF, 2NF and 3NF.",

    "Explain the ACID properties of a database transaction.",

    "What is the difference between a primary key and a foreign key?",

    "What is a JOIN? Explain INNER JOIN and LEFT JOIN.",

    "What is indexing and how does it improve query performance?",

    "Explain SQL and NoSQL databases.",

    "What is a database deadlock and how can it be avoided?",

    "Explain DELETE, TRUNCATE and DROP.",

    "What is a stored procedure?",

    "Explain clustered and non-clustered indexes.",

    "What is denormalization?",

    "Write a query to find the second-highest salary.",

    "What is transaction isolation?",

    "Explain UNION and UNION ALL.",

    "What is a SQL view?"

];


/* -----------------------------
   APTITUDE
   ----------------------------- */

const APTITUDE_BANK = [

    "A can complete a work in 10 days and B in 15 days. In how many days can they finish it together?",

    "A train 150m long travels at 60 km/hr. How long will it take to cross a 250m platform?",

    "The ratio of ages of A and B is 3:5 and their sum is 48. Find their ages.",

    "A shopkeeper marks an item 40% above cost price and gives a 10% discount. Find the profit percentage.",

    "Find the next number: 2, 6, 12, 20, 30, ?",

    "Five friends sit in a row. Determine their seating arrangement using the given clues.",

    "If CAT is represented as DBU, how will DOG be represented?",

    "Two trains start 300 km apart and move towards each other. Find their meeting point.",

    "A sum doubles itself in 8 years at simple interest. Find the rate of interest.",

    "Solve the given family relationship problem.",

    "Find the missing number in a number series.",

    "A boat travels downstream and upstream at given speeds. Find its speed in still water.",

    "If today is Wednesday, what day will it be after 75 days?",

    "A man points to a photograph and explains a family relationship. Determine the relationship.",

    "Solve a percentage and profit-loss problem."

];


/* -----------------------------
   SYSTEM DESIGN
   ----------------------------- */

const SYSTEM_DESIGN_BANK = [

    "How would you design a URL-shortening service like Bitly?",

    "How would you design a rate limiter for an API?",

    "How would you design autocomplete for a search engine?",

    "How would you design a notification system supporting push, SMS and email?",

    "How would you design a parking lot system using OOP?",

    "How would you design a social-media news feed?",

    "How would you design a distributed cache?",

    "How would you design a file storage and sharing service?",

    "How would you design an online ride-booking system?",

    "How would you scale a database beyond a single server?",

    "How would you design a chat application for millions of users?",

    "How would you estimate servers required for a given traffic volume?",

    "How would you design a system to prevent duplicate payments?",

    "How would you design an e-commerce recommendation system?",

    "How would you design a reliable job-scheduling system?"

];


/* =========================================================
   COMPANY-SPECIFIC QUESTIONS
   ========================================================= */

const COMPANY_QUESTIONS = {

    google: [
        "Why do you want to work at Google?",
        "Which Google product do you use most and why?"
    ],

    microsoft: [
        "Why do you want to join Microsoft?",
        "Which Microsoft product or technology interests you?"
    ],

    amazon: [
        "Why Amazon?",
        "Tell me about a time you demonstrated ownership."
    ],

    adobe: [
        "Why Adobe?",
        "Which Adobe product do you admire and why?"
    ],

    oracle: [
        "Why Oracle?",
        "What interests you about enterprise database technology?"
    ],

    salesforce: [
        "Why Salesforce?",
        "What do you know about CRM platforms?"
    ],

    tcs: [
        "Why do you want to join TCS?",
        "How would you handle working with a client?"
    ],

    infosys: [
        "Why Infosys?",
        "Explain a technical concept to a non-technical person."
    ],

    wipro: [
        "Why Wipro?",
        "Tell me about a time you adapted to a new technology."
    ],

    accenture: [
        "Why Accenture?",
        "How would you manage a difficult client or stakeholder?"
    ],

    cognizant: [
        "Why Cognizant?",
        "Tell me about working with a distributed team."
    ],

    capgemini: [
        "Why Capgemini?",
        "How do you balance quality and deadlines?"
    ]

};


/* =========================================================
   CODING BANK
   ========================================================= */

const CODING_BANK = [

    {
        q: "Two Sum — find two numbers that add up to a target.",
        tags: ["Arrays", "Hashing"],
        diff: "Easy"
    },

    {
        q: "Reverse a singly linked list.",
        tags: ["Linked List"],
        diff: "Easy"
    },

    {
        q: "Detect a cycle in a linked list.",
        tags: ["Linked List"],
        diff: "Medium"
    },

    {
        q: "Merge two sorted linked lists.",
        tags: ["Linked List"],
        diff: "Easy"
    },

    {
        q: "Find the middle node of a linked list.",
        tags: ["Linked List"],
        diff: "Easy"
    },

    {
        q: "Check whether brackets are balanced.",
        tags: ["Stack"],
        diff: "Easy"
    },

    {
        q: "Implement a queue using two stacks.",
        tags: ["Stack", "Queue"],
        diff: "Medium"
    },

    {
        q: "Design a stack that supports minimum in O(1).",
        tags: ["Stack", "Design"],
        diff: "Medium"
    },

    {
        q: "Find the next greater element for every array element.",
        tags: ["Stack"],
        diff: "Medium"
    },

    {
        q: "Find the longest substring without repeating characters.",
        tags: ["Strings", "Sliding Window"],
        diff: "Medium"
    },

    {
        q: "Check whether two strings are anagrams.",
        tags: ["Strings"],
        diff: "Easy"
    },

    {
        q: "Find the longest palindromic substring.",
        tags: ["Strings"],
        diff: "Medium"
    },

    {
        q: "Group strings into anagram groups.",
        tags: ["Strings", "Hashing"],
        diff: "Medium"
    },

    {
        q: "Implement atoi — convert a string to an integer.",
        tags: ["Strings"],
        diff: "Medium"
    },

    {
        q: "Merge overlapping intervals.",
        tags: ["Arrays", "Sorting"],
        diff: "Medium"
    },

    {
        q: "Find the duplicate number in an array.",
        tags: ["Arrays"],
        diff: "Medium"
    },

    {
        q: "Find maximum subarray sum using Kadane's algorithm.",
        tags: ["Arrays", "DP"],
        diff: "Easy"
    },

    {
        q: "Find the missing number from 1 to N.",
        tags: ["Arrays"],
        diff: "Easy"
    },

    {
        q: "Rotate an array to the right by K positions.",
        tags: ["Arrays"],
        diff: "Easy"
    },

    {
        q: "Find product of array except self.",
        tags: ["Arrays"],
        diff: "Medium"
    },

    {
        q: "Implement binary search.",
        tags: ["Searching"],
        diff: "Easy"
    },

    {
        q: "Search in a rotated sorted array.",
        tags: ["Searching"],
        diff: "Medium"
    },

    {
        q: "Find the Kth largest element.",
        tags: ["Heap"],
        diff: "Medium"
    },

    {
        q: "Merge K sorted linked lists.",
        tags: ["Heap", "Linked List"],
        diff: "Hard"
    },

    {
        q: "Find the top K frequent elements.",
        tags: ["Heap", "Hashing"],
        diff: "Medium"
    },

    {
        q: "Print level-order traversal of a binary tree.",
        tags: ["Trees", "BFS"],
        diff: "Easy"
    },

    {
        q: "Find the lowest common ancestor in a binary tree.",
        tags: ["Trees"],
        diff: "Medium"
    },

    {
        q: "Validate whether a binary tree is a BST.",
        tags: ["Trees"],
        diff: "Medium"
    },

    {
        q: "Find the diameter of a binary tree.",
        tags: ["Trees"],
        diff: "Easy"
    },

    {
        q: "Serialize and deserialize a binary tree.",
        tags: ["Trees"],
        diff: "Hard"
    },

    {
        q: "Number of Islands.",
        tags: ["Graph", "BFS", "DFS"],
        diff: "Medium"
    },

    {
        q: "Detect a cycle in a directed graph.",
        tags: ["Graph"],
        diff: "Medium"
    },

    {
        q: "Course Schedule using topological sorting.",
        tags: ["Graph", "Topological Sort"],
        diff: "Medium"
    },

    {
        q: "Word Ladder shortest transformation sequence.",
        tags: ["Graph", "BFS"],
        diff: "Hard"
    },

    {
        q: "Clone an undirected graph.",
        tags: ["Graph"],
        diff: "Medium"
    },

    {
        q: "Climbing Stairs.",
        tags: ["DP"],
        diff: "Easy"
    },

    {
        q: "Find the Longest Common Subsequence.",
        tags: ["DP", "Strings"],
        diff: "Medium"
    },

    {
        q: "Solve the 0/1 Knapsack problem.",
        tags: ["DP"],
        diff: "Medium"
    },

    {
        q: "Coin Change — minimum number of coins.",
        tags: ["DP"],
        diff: "Medium"
    },

    {
        q: "Design and implement an LRU Cache.",
        tags: ["Design", "Hashing"],
        diff: "Hard"
    }

];


/* =========================================================
   COMPANY DATA
   ========================================================= */

const companyMeta = [

    {
        id: "tcs",
        name: "TCS",
        type: "service",
        color: "var(--mint)"
    },

    {
        id: "infosys",
        name: "Infosys",
        type: "service",
        color: "var(--lavender)"
    },

    {
        id: "wipro",
        name: "Wipro",
        type: "service",
        color: "var(--peach)"
    },

    {
        id: "accenture",
        name: "Accenture",
        type: "service",
        color: "var(--yellow)"
    },

    {
        id: "cognizant",
        name: "Cognizant",
        type: "service",
        color: "var(--blue)"
    },

    {
        id: "capgemini",
        name: "Capgemini",
        type: "service",
        color: "var(--pink)"
    },

    {
        id: "amazon",
        name: "Amazon",
        type: "product",
        color: "var(--yellow)"
    },

    {
        id: "microsoft",
        name: "Microsoft",
        type: "product",
        color: "var(--blue)"
    },

    {
        id: "google",
        name: "Google",
        type: "product",
        color: "var(--pink)"
    },

    {
        id: "adobe",
        name: "Adobe",
        type: "product",
        color: "var(--peach)"
    },

    {
        id: "oracle",
        name: "Oracle",
        type: "product",
        color: "var(--lavender)"
    },

    {
        id: "salesforce",
        name: "Salesforce",
        type: "product",
        color: "var(--mint)"
    }

];


/* =========================================================
   HELPERS
   ========================================================= */

function rotateBank(bank, offset, count) {

    const result = [];

    for (let i = 0; i < count; i++) {

        result.push(
            bank[(offset + i) % bank.length]
        );

    }

    return result;
}


function toItems(list) {

    return list.map(question => {

        return {
            q: question
        };

    });
}


/* =========================================================
   BUILD INTERVIEW QUESTIONS
   20 PER COMPANY
   ========================================================= */

function buildInterview(company, index) {

    const companySpecific =
        COMPANY_QUESTIONS[company.id] || [];


    const hr = rotateBank(
        HR_BANK,
        index % HR_BANK.length,
        3
    );


    const cs = rotateBank(
        CS_BANK,
        (index * 3) % CS_BANK.length,
        5
    );


    const dbms = rotateBank(
        DBMS_BANK,
        (index * 2) % DBMS_BANK.length,
        5
    );


    const fourthBank =
        company.type === "product"
            ? SYSTEM_DESIGN_BANK
            : APTITUDE_BANK;


    const fourth = rotateBank(
        fourthBank,
        (index * 3) % fourthBank.length,
        5
    );


    return [

        {
            domain: "HR & Behavioral",
            items: toItems([
                ...hr,
                ...companySpecific
            ])
        },

        {
            domain: "Core CS Fundamentals",
            items: toItems(cs)
        },

        {
            domain: "DBMS & SQL",
            items: toItems(dbms)
        },

        {
            domain:
                company.type === "product"
                    ? "System Design & Problem Solving"
                    : "Aptitude & Logical Reasoning",

            items: toItems(fourth)
        }

    ];

}


/* =========================================================
   CREATE COMPANIES
   ========================================================= */

const companies = companyMeta.map(
    (company, index) => {

        return {

            ...company,

            interview:
                buildInterview(company, index),

            coding:
                rotateBank(
                    CODING_BANK,
                    (index * 7) % CODING_BANK.length,
                    20
                )

        };

    }
);


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const companyNav =
    document.getElementById("companyNav");

const content =
    document.getElementById("content");

const searchInput =
    document.getElementById("searchInput");

const companyTypeToggle =
    document.getElementById("companyTypeToggle");

const qTypeToggle =
    document.getElementById("qTypeToggle");


/* =========================================================
   RENDER COMPANY NAVIGATION
   ========================================================= */

function renderCompanyNavigation() {

    if (!companyNav) return;


    const productCompanies =
        companies.filter(
            company => company.type === "product"
        );


    const serviceCompanies =
        companies.filter(
            company => company.type === "service"
        );


    let html = "";


    html += `
        <p class="nav-group-label">
            Product-based
        </p>
    `;


    productCompanies.forEach(company => {

        html += `

            <a
                href="#${company.id}"
                class="company-link"
                data-nav="${company.id}"
                data-type="${company.type}">

                <span
                    class="dot"
                    style="background:${company.color}">
                </span>

                ${company.name}

            </a>

        `;

    });


    html += `
        <p class="nav-group-label">
            Service-based
        </p>
    `;


    serviceCompanies.forEach(company => {

        html += `

            <a
                href="#${company.id}"
                class="company-link"
                data-nav="${company.id}"
                data-type="${company.type}">

                <span
                    class="dot"
                    style="background:${company.color}">
                </span>

                ${company.name}

            </a>

        `;

    });


    companyNav.innerHTML = html;

}


/* =========================================================
   INTERVIEW PANEL
   ========================================================= */

function renderInterviewPanel(company) {

    let html = `

        <div
            class="panel"
            data-panel="interview">

            <p class="panel-title">
                Interview Questions
            </p>

    `;


    company.interview.forEach(block => {

        html += `

            <div class="domain-block">

                <p class="panel-subhead">
                    ${block.domain}
                </p>

                <ul class="q-list">

        `;


        block.items.forEach(item => {

            html += `

                <li
                    class="q-item"
                    data-searchtext="${item.q.toLowerCase()}">

                    <p class="q-text">
                        ${item.q}
                    </p>

                </li>

            `;

        });


        html += `

                </ul>

            </div>

        `;

    });


    html += `
        </div>
    `;


    return html;

}


/* =========================================================
   CODING PANEL
   ========================================================= */

function renderCodingPanel(company) {

    let html = `

        <div
            class="panel"
            data-panel="coding">

            <p class="panel-title">
                Coding Questions
            </p>

            <ul class="q-list">

    `;


    company.coding.forEach(item => {

        html += `

            <li
                class="q-item"
                data-searchtext="${(
                    item.q +
                    " " +
                    item.tags.join(" ")
                ).toLowerCase()}">

                <div>

                    <p class="q-text">
                        ${item.q}
                    </p>

                    <div class="q-tags">

                        <span
                            class="tag tag-difficulty">

                            ${item.diff}

                        </span>

                        ${item.tags.map(tag => `

                            <span
                                class="tag">

                                ${tag}

                            </span>

                        `).join("")}

                    </div>

                </div>

            </li>

        `;

    });


    html += `

            </ul>

        </div>

    `;


    return html;

}


/* =========================================================
   RENDER CONTENT
   ========================================================= */

function renderContent() {

    if (!content) return;


    content.innerHTML =
        companies.map(company => {

            const interviewCount =
                company.interview.reduce(
                    (total, block) =>
                        total + block.items.length,
                    0
                );


            const typeLabel =
                company.type === "product"
                    ? "Product-based"
                    : "Service-based";


            return `

                <section
                    class="company-section"
                    id="${company.id}"
                    data-company="${company.id}"
                    data-ctype="${company.type}">

                    <div class="company-header">

                        <h2>
                            ${company.name}
                        </h2>

                        <span class="type-badge">
                            ${typeLabel}
                        </span>

                        <span class="company-count">
                            ${interviewCount}
                            interview
                            ·
                            ${company.coding.length}
                            coding
                        </span>

                    </div>


                    <div class="panels">

                        ${renderInterviewPanel(company)}

                        ${renderCodingPanel(company)}

                    </div>

                </section>

            `;

        }).join("");

}


/* =========================================================
   FILTER STATE
   ========================================================= */

let currentCompanyType = "all";

let currentQuestionType = "all";


/* =========================================================
   COMPANY TYPE FILTER
   ========================================================= */

if (companyTypeToggle) {

    companyTypeToggle
        .querySelectorAll(".type-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    companyTypeToggle
                        .querySelectorAll(".type-btn")
                        .forEach(btn => {

                            btn.classList.remove(
                                "is-active"
                            );

                        });


                    button.classList.add(
                        "is-active"
                    );


                    currentCompanyType =
                        button.dataset.ctype;


                    applyFilters();

                }
            );

        });

}


/* =========================================================
   QUESTION TYPE FILTER
   ========================================================= */

if (qTypeToggle) {

    qTypeToggle
        .querySelectorAll(".type-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    qTypeToggle
                        .querySelectorAll(".type-btn")
                        .forEach(btn => {

                            btn.classList.remove(
                                "is-active"
                            );

                        });


                    button.classList.add(
                        "is-active"
                    );


                    currentQuestionType =
                        button.dataset.type;


                    applyFilters();

                }
            );

        });

}


/* =========================================================
   SEARCH
   ========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        applyFilters
    );

}


/* =========================================================
   APPLY FILTERS
   ========================================================= */

function applyFilters() {

    const query =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    const sections =
        document.querySelectorAll(
            ".company-section"
        );


    sections.forEach(section => {

        const companyMatches =
            currentCompanyType === "all" ||
            section.dataset.ctype ===
                currentCompanyType;


        if (!companyMatches) {

            section.style.display =
                "none";

            return;

        }


        let visibleQuestions = 0;


        const panels =
            section.querySelectorAll(
                ".panel"
            );


        panels.forEach(panel => {

            const panelType =
                panel.dataset.panel;


            const panelAllowed =
                currentQuestionType === "all" ||
                currentQuestionType ===
                    panelType;


            let visibleInPanel = 0;


            const questions =
                panel.querySelectorAll(
                    ".q-item"
                );


            questions.forEach(question => {

                const searchText =
                    question.dataset.searchtext ||
                    "";


                const matchesSearch =
                    !query ||
                    searchText.includes(query);


                const shouldShow =
                    panelAllowed &&
                    matchesSearch;


                question.classList.toggle(
                    "is-hidden",
                    !shouldShow
                );


                if (shouldShow) {
                    visibleInPanel++;
                }

            });


            panel.querySelectorAll(
                ".domain-block"
            ).forEach(block => {

                const blockHasVisible =
                    block.querySelector(
                        ".q-item:not(.is-hidden)"
                    );


                block.style.display =
                    panelAllowed &&
                    blockHasVisible
                        ? ""
                        : "none";

            });


            panel.style.display =
                panelAllowed &&
                visibleInPanel > 0
                    ? ""
                    : "none";


            visibleQuestions +=
                visibleInPanel;

        });


        section.style.display =
            visibleQuestions > 0
                ? ""
                : "none";

    });

}


/* =========================================================
   ACTIVE COMPANY NAV
   ========================================================= */

function setupCompanyObserver() {

    const sections =
        Array.from(
            document.querySelectorAll(
                ".company-section"
            )
        );


    const links =
        Array.from(
            document.querySelectorAll(
                ".company-link"
            )
        );


    if (
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const id =
                        entry.target.id;


                    links.forEach(link => {

                        link.classList.toggle(
                            "is-current",
                            link.dataset.nav === id
                        );

                    });

                });

            },
            {
                rootMargin:
                    "-20% 0px -65% 0px"
            }
        );


    sections.forEach(section => {

        observer.observe(section);

    });

}


/* =========================================================
   SMOOTH COMPANY NAVIGATION
   ========================================================= */

function setupCompanyLinks() {

    document
        .querySelectorAll(".company-link")
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const id =
                        link.getAttribute("href");


                    if (
                        id &&
                        id.startsWith("#")
                    ) {

                        const target =
                            document.querySelector(id);


                        if (target) {

                            event.preventDefault();


                            target.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                            });


                            document
                                .querySelectorAll(
                                    ".company-link"
                                )
                                .forEach(item => {

                                    item.classList.remove(
                                        "is-current"
                                    );

                                });


                            link.classList.add(
                                "is-current"
                            );

                        }

                    }

                }
            );

        });

}


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );

const mainNav =
    document.getElementById(
        "mainNav"
    );


if (menuToggle && mainNav) {

    menuToggle.addEventListener(
        "click",
        () => {

            mainNav.classList.toggle(
                "show"
            );


            const icon =
                menuToggle.querySelector(
                    "i"
                );


            if (
                mainNav.classList.contains(
                    "show"
                )
            ) {

                icon.className =
                    "fa-solid fa-xmark";

            } else {

                icon.className =
                    "fa-solid fa-bars";

            }

        }
    );


    mainNav
        .querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    mainNav.classList.remove(
                        "show"
                    );


                    const icon =
                        menuToggle.querySelector(
                            "i"
                        );


                    icon.className =
                        "fa-solid fa-bars";

                }
            );

        });

}


/* =========================================================
   LOGIN MODAL
   ========================================================= */

const loginModal =
    document.getElementById(
        "loginModal"
    );

const openLogin =
    document.getElementById(
        "openLogin"
    );

const closeLogin =
    document.getElementById(
        "closeLogin"
    );

const loginForm =
    document.getElementById(
        "loginForm"
    );


function showLoginModal() {

    if (!loginModal) return;


    loginModal.classList.add(
        "show"
    );


    loginModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";

}


function hideLoginModal() {

    if (!loginModal) return;


    loginModal.classList.remove(
        "show"
    );


    loginModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";

}


if (openLogin) {

    openLogin.addEventListener(
        "click",
        showLoginModal
    );

}


if (closeLogin) {

    closeLogin.addEventListener(
        "click",
        hideLoginModal
    );

}


if (loginModal) {

    loginModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                loginModal
            ) {

                hideLoginModal();

            }

        }
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            hideLoginModal();

        }

    }
);


/* =========================================================
   LOGIN FORM
   ========================================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document
                    .getElementById(
                        "studentName"
                    )
                    .value
                    .trim();


            const email =
                document
                    .getElementById(
                        "studentEmail"
                    )
                    .value
                    .trim();


            if (!name || !email) {
                return;
            }


            const student = {

                name: name,

                email: email,

                loggedIn: true

            };


            localStorage.setItem(
                "letsPrepUser",
                JSON.stringify(student)
            );


            hideLoginModal();


            alert(
                `Welcome to LetsPrep, ${name}!`
            );

        }
    );

}


/* =========================================================
   INITIALIZE
   ========================================================= */

function initializeCompanyPage() {

    renderCompanyNavigation();

    renderContent();

    setupCompanyObserver();

    setupCompanyLinks();

    applyFilters();

}


/* =========================================================
   START
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeCompanyPage
);