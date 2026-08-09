/* =========================================
   AMRENIX CONSTRUCTION
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       THREE LINE MENU
    =============================== */

    const menuIcon = document.getElementById("menuIcon");
    const sideMenu = document.getElementById("sideMenu");

    function openMenu() {
        if (sideMenu) {
            sideMenu.classList.add("active");
        }
    }

    function closeMenu() {
        if (sideMenu) {
            sideMenu.classList.remove("active");
        }
    }

    // Make functions available to your HTML onclick=""
    window.openMenu = openMenu;
    window.closeMenu = closeMenu;

    if (menuIcon) {
        menuIcon.addEventListener("click", function (event) {
            event.stopPropagation();
            openMenu();
        });
    }


    /* ===============================
       CLOSE MENU WHEN LINK IS CLICKED
    =============================== */

    if (sideMenu) {

        const menuLinks = sideMenu.querySelectorAll("a");

        menuLinks.forEach(function (link) {

            link.addEventListener("click", function () {
                closeMenu();
            });

        });
    }


    /* ===============================
       CLOSE MENU WHEN CLICKING OUTSIDE
    =============================== */

    document.addEventListener("click", function (event) {

        if (!sideMenu || !menuIcon) {
            return;
        }

        if (
            sideMenu.classList.contains("active") &&
            !sideMenu.contains(event.target) &&
            !menuIcon.contains(event.target)
        ) {
            closeMenu();
        }

    });


    /* ===============================
       FAQ
    =============================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const faqItem = question.parentElement;

            if (faqItem) {
                faqItem.classList.toggle("active");
            }

        });

    });


    /* ===============================
       BACK TO TOP
    =============================== */

    const topButton =
        document.getElementById("topButton");

    window.addEventListener("scroll", function () {

        if (!topButton) {
            return;
        }

        if (window.scrollY > 400) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });


    if (topButton) {

        topButton.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ===============================
       PROJECT DETAIL MODAL
       RECENT PROJECTS ONLY
    =============================== */

    const projectModal =
        document.getElementById("projectModal");

    const projectDetails =
        document.querySelectorAll(".project-details");


    /*
       OPEN PROJECT
    */

    window.openProject = function (projectName) {

        if (!projectModal) {
            console.error("Project modal not found.");
            return;
        }

        // Hide every project first
        projectDetails.forEach(function (detail) {

            detail.style.display = "none";
            detail.classList.remove("active");

        });


        // Find the selected project
        const selectedProject =
            document.getElementById(projectName + "Details");


        if (!selectedProject) {

            console.error(
                "Project details not found: " +
                projectName + "Details"
            );

            return;
        }


        // Show selected project
        selectedProject.style.display = "block";
        selectedProject.classList.add("active");


        // Open popup
        projectModal.style.display = "flex";

        projectModal.classList.add("show");
        projectModal.classList.add("active");


        // Prevent background scrolling
        document.body.style.overflow = "hidden";

    };


    /*
       CLOSE PROJECT
    */

    window.closeProject = function () {

        if (!projectModal) {
            return;
        }


        // Hide popup
        projectModal.style.display = "none";

        projectModal.classList.remove("show");
        projectModal.classList.remove("active");


        // Hide all project details
        projectDetails.forEach(function (detail) {

            detail.style.display = "none";
            detail.classList.remove("active");

        });


        // Restore scrolling
        document.body.style.overflow = "";

    };


    /* ===============================
       CLOSE PROJECT WHEN CLICKING
       OUTSIDE THE WHITE BOX
    =============================== */

    if (projectModal) {

        projectModal.addEventListener(
            "click",
            function (event) {

                if (event.target === projectModal) {
                    window.closeProject();
                }

            }
        );

    }


    /* ===============================
       CLOSE PROJECT WITH X BUTTON
    =============================== */

    const projectClose =
        document.querySelector(".project-close");

    if (projectClose) {

        projectClose.addEventListener(
            "click",
            function () {

                window.closeProject();

            }
        );

    }


    /* ===============================
       ESC KEY
    =============================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                // Close side menu
                if (sideMenu) {
                    closeMenu();
                }

                // Close project popup
                if (projectModal) {
                    window.closeProject();
                }

            }

        }
    );


    /* ===============================
       QUOTE FORM
    =============================== */

    const quoteForm =
        document.getElementById("quoteForm");

    const formMessage =
        document.getElementById("formMessage");


    if (quoteForm) {

        quoteForm.addEventListener(
            "submit",
            function () {

                if (formMessage) {

                    formMessage.textContent =
                        "Sending your quote request...";

                }

            }
        );

    }

});