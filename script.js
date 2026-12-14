/* =====================================================
   LETSPREP
   JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener(
        "click",
        function () {

            navMenu.classList.toggle("show");


            const icon =
                menuToggle.querySelector("i");


            if (
                navMenu.classList.contains("show")
            ) {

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
    );

}


/* =====================================================
   CLOSE MOBILE MENU AFTER NAVIGATION
===================================================== */

document
    .querySelectorAll(".nav-link")
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (navMenu) {

                    navMenu.classList.remove(
                        "show"
                    );

                }


                if (menuToggle) {

                    const icon =
                        menuToggle.querySelector("i");


                    icon.classList.remove(
                        "fa-xmark"
                    );


                    icon.classList.add(
                        "fa-bars"
                    );

                }

            }
        );

    });



/* =====================================================
   LOGIN MODAL
===================================================== */

const loginModal =
    document.getElementById("loginModal");


/* OPEN LOGIN */

function openLogin() {

    if (!loginModal) {
        return;
    }


    loginModal.classList.add("show");


    document.body.style.overflow =
        "hidden";

}


/* CLOSE LOGIN */

function closeLogin() {

    if (!loginModal) {
        return;
    }


    loginModal.classList.remove("show");


    document.body.style.overflow =
        "auto";

}


/* =====================================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
===================================================== */

if (loginModal) {

    loginModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === loginModal
            ) {

                closeLogin();

            }

        }
    );

}


/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeLogin();

        }

    }
);



/* =====================================================
   PASSWORD VISIBILITY
===================================================== */

function togglePassword() {


    const password =
        document.getElementById("password");


    const eyeIcon =
        document.getElementById("eyeIcon");


    if (!password || !eyeIcon) {
        return;
    }


    if (
        password.type === "password"
    ) {


        password.type = "text";


        eyeIcon.classList.remove(
            "fa-eye"
        );


        eyeIcon.classList.add(
            "fa-eye-slash"
        );


    } else {


        password.type = "password";


        eyeIcon.classList.remove(
            "fa-eye-slash"
        );


        eyeIcon.classList.add(
            "fa-eye"
        );

    }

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


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("password")
                    .value
                    .trim();



            /* EMPTY CHECK */

            if (
                email === "" ||
                password === ""
            ) {

                alert(
                    "Please enter your email and password."
                );

                return;

            }



            /* PASSWORD LENGTH */

            if (
                password.length < 6
            ) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;

            }



            /*
                FRONTEND DEMO LOGIN

                Later this can be connected to:

                Firebase Authentication
                Node.js + Express
                PHP + MySQL
                Supabase
                MongoDB
            */


            alert(
                "Login successful! Welcome to LetsPrep."
            );


            closeLogin();


            loginForm.reset();

        }
    );

}



/* =====================================================
   NAVBAR SHADOW
===================================================== */

window.addEventListener(
    "scroll",
    function () {


        const navbar =
            document.querySelector(".navbar");


        if (!navbar) {
            return;
        }


        if (
            window.scrollY > 20
        ) {


            navbar.style.boxShadow =
                "0 8px 25px rgba(60, 55, 80, 0.06)";


        } else {


            navbar.style.boxShadow =
                "none";

        }

    }
);



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".category-card, " +
        ".company-card, " +
        ".stat-card, " +
        ".roadmap-step"
    );


if (
    "IntersectionObserver"
    in window
) {


    const observer =
        new IntersectionObserver(
            function (entries) {


                entries.forEach(
                    function (entry) {


                        if (
                            entry.isIntersecting
                        ) {


                            entry.target.style.opacity =
                                "1";


                            entry.target.style.transform =
                                "translateY(0)";


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );


            },
            {
                threshold: 0.12
            }
        );



    revealElements.forEach(
        function (element) {


            element.style.opacity =
                "0";


            element.style.transform =
                "translateY(20px)";


            element.style.transition =
                "opacity 0.6s ease, " +
                "transform 0.6s ease";


            observer.observe(
                element
            );

        }
    );

}



/* =====================================================
   COMPANY CARD NAVIGATION
===================================================== */

document
    .querySelectorAll(".company-card")
    .forEach(function (card) {


        card.addEventListener(
            "click",
            function () {


                /*
                    Company cards now take
                    the user to the main
                    Company Resources page.

                    Later you can change this
                    to company-specific pages.
                */


                window.location.href =
                    "companies.html";

            }
        );

    });