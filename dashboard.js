/* =====================================================
   LETSPREP DASHBOARD JAVASCRIPT
===================================================== */


/* =====================================================
   DATE
===================================================== */

function showCurrentDate() {

    const dateElement = document.getElementById("currentDate");

    if (!dateElement) return;

    const today = new Date();

    const options = {
        day: "numeric",
        month: "short",
        year: "numeric"
    };

    dateElement.textContent = today.toLocaleDateString(
        "en-IN",
        options
    );
}

showCurrentDate();


/* =====================================================
   LOCAL STORAGE HELPER
===================================================== */

function getNumber(key) {

    const value = localStorage.getItem(key);
    const number = parseInt(value, 10);

    return Number.isFinite(number) && number >= 0
        ? number
        : 0;
}


/* =====================================================
   UPDATE DASHBOARD
===================================================== */

function updateDashboard() {

    /*
       Aptitude:
       Number of aptitude questions solved.

       DSA:
       Number of DSA problems completed.

       Streak:
       Current practice streak.
    */

    const aptitudeSolved = getNumber("aptitudeSolved");
    const dsaSolved = getNumber("dsaSolved");
    const streak = getNumber("letsPrepStreak");


    /* =================================================
       STAT CARDS
    ================================================= */

    const questionsElement =
        document.getElementById("questionsSolved");

    if (questionsElement) {
        questionsElement.textContent = aptitudeSolved;
    }


    const dsaElement =
        document.getElementById("dsaSolved");

    if (dsaElement) {
        dsaElement.textContent = dsaSolved;
    }


    const streakElement =
        document.getElementById("streak");

    if (streakElement) {
        streakElement.textContent = streak;
    }


    /* =================================================
       APTITUDE PROGRESS
    ================================================= */

    /*
       First milestone = 100 questions.
       Maximum progress = 100%.
    */

    const aptitudePercent =
        Math.min(
            Math.round((aptitudeSolved / 100) * 100),
            100
        );


    const aptitudeProgress =
        document.getElementById("aptitudeProgress");

    const aptitudePercentElement =
        document.getElementById("aptitudePercent");


    if (aptitudeProgress) {

        aptitudeProgress.style.width =
            aptitudePercent + "%";
    }


    if (aptitudePercentElement) {

        aptitudePercentElement.textContent =
            aptitudePercent + "%";
    }


    /* Aptitude completed text */

    const aptitudeCard =
        document.querySelector(
            ".aptitude-progress"
        );

    if (aptitudeCard) {

        const parent =
            aptitudeCard.closest(".progress-card");

        if (parent) {

            const completedText =
                parent.querySelector(
                    ".progress-bottom span"
                );

            if (completedText) {

                completedText.textContent =
                    aptitudeSolved + " completed";
            }
        }
    }


    /* =================================================
       DSA PROGRESS
    ================================================= */

    /*
       First milestone = 100 DSA problems.
       Maximum progress = 100%.
    */

    const dsaPercent =
        Math.min(
            Math.round((dsaSolved / 100) * 100),
            100
        );


    const dsaProgress =
        document.getElementById("dsaProgress");

    const dsaPercentElement =
        document.getElementById("dsaPercent");


    if (dsaProgress) {

        dsaProgress.style.width =
            dsaPercent + "%";
    }


    if (dsaPercentElement) {

        dsaPercentElement.textContent =
            dsaPercent + "%";
    }


    /* DSA completed text */

    const dsaCard =
        document.querySelector(".dsa-progress");

    if (dsaCard) {

        const parent =
            dsaCard.closest(".progress-card");

        if (parent) {

            const completedText =
                parent.querySelector(
                    ".progress-bottom span"
                );

            if (completedText) {

                completedText.textContent =
                    dsaSolved + " completed";
            }
        }
    }

}


/* =====================================================
   RUN DASHBOARD
===================================================== */

updateDashboard();


/* =====================================================
   LOGIN MODAL
===================================================== */

function openLogin() {

    const modal =
        document.getElementById("loginModal");

    if (!modal) return;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";


    /* Focus email field */

    const emailInput =
        document.getElementById("loginEmail");

    if (emailInput) {

        setTimeout(function () {

            emailInput.focus();

        }, 100);
    }
}


function closeLogin() {

    const modal =
        document.getElementById("loginModal");

    if (!modal) return;

    modal.classList.remove("show");

    document.body.style.overflow = "";
}


/* =====================================================
   PASSWORD VISIBILITY TOGGLE
===================================================== */

const togglePassword =
    document.getElementById("togglePassword");

const passwordInput =
    document.getElementById("loginPassword");


if (togglePassword && passwordInput) {

    togglePassword.addEventListener(
        "click",
        function () {

            const icon =
                this.querySelector("i");


            if (passwordInput.type === "password") {

                passwordInput.type = "text";


                if (icon) {

                    icon.classList.remove(
                        "fa-eye"
                    );

                    icon.classList.add(
                        "fa-eye-slash"
                    );
                }

            } else {

                passwordInput.type = "password";


                if (icon) {

                    icon.classList.remove(
                        "fa-eye-slash"
                    );

                    icon.classList.add(
                        "fa-eye"
                    );
                }
            }

        }
    );
}


/* =====================================================
   LOGIN FORM
===================================================== */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const emailInput =
                document.getElementById(
                    "loginEmail"
                );

            const passwordInputElement =
                document.getElementById(
                    "loginPassword"
                );

            const message =
                document.getElementById(
                    "loginMessage"
                );


            if (
                !emailInput ||
                !passwordInputElement ||
                !message
            ) {
                return;
            }


            const email =
                emailInput.value.trim();

            const password =
                passwordInputElement.value.trim();


            /* =================================================
               VALIDATION
            ================================================= */

            if (!email || !password) {

                message.textContent =
                    "Please enter email and password.";

                message.style.color =
                    "#c87878";

                return;
            }


            /* Basic email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                message.textContent =
                    "Please enter a valid email address.";

                message.style.color =
                    "#c87878";

                return;
            }


            /* =================================================
               FRONTEND DEMO LOGIN
            ================================================= */

            message.textContent =
                "Login successful! Welcome to LetsPrep.";

            message.style.color =
                "#65a587";


            localStorage.setItem(
                "letsPrepUser",
                email
            );


            /* Close after successful login */

            setTimeout(
                function () {

                    closeLogin();

                    loginForm.reset();

                    message.textContent = "";

                },
                1200
            );

        }
    );
}


/* =====================================================
   CLOSE LOGIN WHEN CLICKING OUTSIDE
===================================================== */

const loginModal =
    document.getElementById("loginModal");


if (loginModal) {

    loginModal.addEventListener(
        "click",
        function (event) {

            if (event.target === loginModal) {

                closeLogin();

            }

        }
    );
}


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            /* Close login modal */

            closeLogin();


            /* Close mobile navigation */

            closeMobileMenu();

        }

    }
);


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


/* =====================================================
   OPEN / CLOSE MOBILE MENU
===================================================== */

function closeMobileMenu() {

    if (!navMenu || !menuToggle) return;


    navMenu.classList.remove("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    const icon =
        menuToggle.querySelector("i");


    if (icon) {

        icon.classList.remove(
            "fa-xmark"
        );

        icon.classList.add(
            "fa-bars"
        );
    }
}


function toggleMobileMenu() {

    if (!navMenu || !menuToggle) return;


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

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        } else {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );
        }
    }

}


/* =====================================================
   MENU TOGGLE EVENT
===================================================== */

if (menuToggle && navMenu) {

    menuToggle.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            toggleMobileMenu();

        }
    );


    /* =================================================
       CLOSE AFTER CLICKING NAV LINK
    ================================================= */

    const navLinks =
        navMenu.querySelectorAll(
            ".nav-link"
        );


    navLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    closeMobileMenu();

                }
            );

        }
    );


    /* =================================================
       CLOSE AFTER CLICKING MOBILE LOGIN
    ================================================= */

    const mobileLogin =
        navMenu.querySelector(
            ".mobile-login"
        );


    if (mobileLogin) {

        mobileLogin.addEventListener(
            "click",
            function () {

                closeMobileMenu();

            }
        );
    }

}


/* =====================================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    function (event) {

        if (!navMenu || !menuToggle) return;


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
    function () {

        /*
           If the screen becomes desktop-sized,
           remove the mobile menu state.
        */

        if (window.innerWidth > 950) {

            closeMobileMenu();

        }

    }
);


/* =====================================================
   PREVENT BODY SCROLL ISSUES
===================================================== */

window.addEventListener(
    "pageshow",
    function () {

        document.body.style.overflow = "";

    }
);