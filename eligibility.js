/* =====================================================
   LETSPREP ELIGIBILITY JAVASCRIPT
   ORIGINAL ELIGIBILITY LOGIC + NAVBAR FUNCTIONALITY
===================================================== */


/* =====================================================
   ORIGINAL COMPANY DATA
===================================================== */

const companies = [
    {
        name: "TCS Ninja / Wipro",
        tier: "Mass Recruiter",
        reqTenth: 60,
        reqTwelfth: 60,
        reqDegree: 60,
        maxBacklogs: 1
    },

    {
        name: "Accenture / Cognizant",
        tier: "Mid-Tier IT",
        reqTenth: 65,
        reqTwelfth: 65,
        reqDegree: 65,
        maxBacklogs: 0
    },

    {
        name: "TCS Digital / Infosys Spec.",
        tier: "Premium Service",
        reqTenth: 70,
        reqTwelfth: 70,
        reqDegree: 70,
        maxBacklogs: 0
    },

    {
        name: "Amazon / Microsoft / Google",
        tier: "Product Based",
        reqTenth: 75,
        reqTwelfth: 75,
        reqDegree: 75,
        maxBacklogs: 0
    }
];


/* =====================================================
   ORIGINAL GENERATE MATCHES FUNCTION
===================================================== */

function generateMatches() {

    const tenth = parseFloat(
        document.getElementById('tenthMarks').value
    );

    const twelfth = parseFloat(
        document.getElementById('twelfthMarks').value
    );

    const degree = parseFloat(
        document.getElementById('degreeMarks').value
    );

    const backlogs = parseInt(
        document.getElementById('activeBacklogs').value,
        10
    );


    if (
        isNaN(tenth) ||
        isNaN(twelfth) ||
        isNaN(degree) ||
        isNaN(backlogs)
    ) {

        alert(
            'Please enter valid numeric values in all fields to generate matches.'
        );

        return;
    }


    const grid = document.getElementById('companyGrid');

    grid.innerHTML = '';


    companies.forEach(company => {

        const isEligible = (

            tenth >= company.reqTenth &&

            twelfth >= company.reqTwelfth &&

            degree >= company.reqDegree &&

            backlogs <= company.maxBacklogs

        );


        const statusClass = isEligible
            ? 'status-eligible'
            : 'status-ineligible';


        const statusText = isEligible
            ? '✓ Eligible to Apply'
            : '✕ Not Eligible';


        const cardHTML = `

            <div class="company-card">

                <span class="company-tier">
                    ${company.tier}
                </span>


                <h4 class="company-name">
                    ${company.name}
                </h4>


                <ul class="criteria-reqs">

                    <li>
                        <span>10th & 12th Req:</span>

                        <strong>
                            ${company.reqTenth}%+
                        </strong>
                    </li>


                    <li>
                        <span>Degree Req:</span>

                        <strong>
                            ${company.reqDegree}%+
                        </strong>
                    </li>


                    <li>
                        <span>Max Backlogs:</span>

                        <strong>
                            ${company.maxBacklogs}
                        </strong>
                    </li>

                </ul>


                <div class="status-badge ${statusClass}">

                    ${statusText}

                </div>

            </div>

        `;


        grid.innerHTML += cardHTML;

    });


    document.getElementById(
        'resultsSection'
    ).style.display = 'block';


    document.getElementById(
        'resultsSection'
    ).scrollIntoView({

        behavior: 'smooth',

        block: 'start'

    });

}


/* =====================================================
   LETSPREP MOBILE NAVBAR
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


function closeMobileMenu() {

    if (!navMenu || !menuToggle) {
        return;
    }


    navMenu.classList.remove("open");


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    const icon =
        menuToggle.querySelector("i");


    if (icon) {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

}


function toggleMobileMenu() {

    if (!navMenu || !menuToggle) {
        return;
    }


    navMenu.classList.toggle("open");


    const isOpen =
        navMenu.classList.contains("open");


    menuToggle.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
    );


    const icon =
        menuToggle.querySelector("i");


    if (icon) {

        if (isOpen) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    }

}


if (menuToggle && navMenu) {


    menuToggle.addEventListener(
        "click",
        function(event) {

            event.stopPropagation();

            toggleMobileMenu();

        }
    );


    const navLinks =
        navMenu.querySelectorAll(".nav-link");


    navLinks.forEach(function(link) {

        link.addEventListener(
            "click",
            function() {

                closeMobileMenu();

            }
        );

    });

}


/* =====================================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        if (!navMenu || !menuToggle) {
            return;
        }


        if (

            navMenu.classList.contains("open") &&

            !navMenu.contains(event.target) &&

            !menuToggle.contains(event.target)

        ) {

            closeMobileMenu();

        }

    }
);


/* =====================================================
   CLOSE MOBILE MENU ON RESIZE
===================================================== */

window.addEventListener(
    "resize",
    function() {

        if (window.innerWidth > 950) {

            closeMobileMenu();

        }

    }
);


/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    }
);