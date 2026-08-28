/* =========================================================
   DROPHERZ V1
   Interactions & Animation
========================================================= */


/* NAVBAR */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open");

});


/* CLOSE MOBILE MENU AFTER CLICK */

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("open");
        document.body.classList.remove("menu-open");

    });

});


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* CUSTOM CURSOR */

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

let mouseX = 0;
let mouseY = 0;

let followerX = 0;
let followerY = 0;

window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

});


function animateCursor() {

    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;

    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;

    requestAnimationFrame(animateCursor);

}

animateCursor();


/* CURSOR INTERACTIONS */

const interactiveElements = document.querySelectorAll(
    "a, button, .service-item, .project-image, .price-card"
);

interactiveElements.forEach(element => {

    element.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-active");
    });

    element.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-active");
    });

});





/* SMOOTH ANCHOR SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* PROCESS ACTIVE STATE */

const processSteps = document.querySelectorAll(".process-step");

const processObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                processSteps.forEach(step => {
                    step.classList.remove("active");
                });

                entry.target.classList.add("active");

            }

        });

    },
    {
        threshold: 0.65
    }
);


processSteps.forEach(step => {

    processObserver.observe(step);

});


/* REDUCED MOTION */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (reducedMotion.matches) {

    document.documentElement.style.scrollBehavior = "auto";

}

/* =========================================================
   DROPHERZ SERVICE INTERACTION
   DESKTOP = HOVER
   MOBILE = CLICK
========================================================= */

const serviceItems = document.querySelectorAll(".service-item");
const serviceVisual = document.querySelector(".service-visual-circle");


const serviceTemplates = {

    social: `
        <div class="social-big-title">
            <span>SOCIAL</span>
            <span>MEDIA.</span>
        </div>

        <div class="social-center-line"></div>

        <div class="social-center-label">
            PLAN&nbsp;&nbsp; CREATE&nbsp;&nbsp; PUBLISH&nbsp;&nbsp; ENGAGE
        </div>
    `,


    content: `
        <div class="social-big-title">
            <span>CONTENT</span>
            <span>THAT MOVES.</span>
        </div>

        <div class="social-center-line"></div>

        <div class="social-center-label">
            IDEATE&nbsp;&nbsp; CREATE&nbsp;&nbsp; EDIT&nbsp;&nbsp; PUBLISH
        </div>
    `,


    web: `
        <div class="social-big-title">
            <span>WEB</span>
            <span>THAT WORKS.</span>
        </div>

        <div class="social-center-line"></div>

        <div class="social-center-label">
            DESIGN&nbsp;&nbsp; BUILD&nbsp;&nbsp; OPTIMIZE&nbsp;&nbsp; CONVERT
        </div>
    `,


    ads: `
        <div class="social-big-title">
            <span>PAID</span>
            <span>TO GROW.</span>
        </div>

        <div class="social-center-line"></div>

        <div class="social-center-label">
            TARGET&nbsp;&nbsp; TEST&nbsp;&nbsp; SCALE&nbsp;&nbsp; OPTIMIZE
        </div>
    `,


    growth: `
        <div class="social-big-title">
            <span>GROWTH</span>
            <span>BY DESIGN.</span>
        </div>

        <div class="social-center-line"></div>

        <div class="social-center-label">
            ANALYZE&nbsp;&nbsp; STRATEGIZE&nbsp;&nbsp; IMPROVE&nbsp;&nbsp; GROW
        </div>
    `

};


function activateService(item) {

    if (!item) return;

    const service = item.dataset.service;

    if (!service) return;


    /* Make selected service active */

    serviceItems.forEach(other => {

        other.classList.toggle(
            "active",
            other === item
        );

    });


    /* Change left visual */

    if (
        serviceVisual &&
        serviceTemplates[service]
    ) {

        serviceVisual.innerHTML =
            serviceTemplates[service];

    }

}


/* DESKTOP HOVER */

serviceItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        activateService(item);

    });


    /* MOBILE + DESKTOP CLICK */

    item.addEventListener("click", () => {

        activateService(item);

    });

});


/* INITIAL SERVICE */

const initialService =
    document.querySelector(
        '.service-item[data-service="social"]'
    );


if (initialService) {

    activateService(initialService);

}


/* =========================================================
   END SERVICE INTERACTION
========================================================= */

/* =========================================================
   PROJECT 02 — THEMED BIRTHDAYS SLIDER
========================================================= */

(() => {

    const themedProjects =
        document.querySelectorAll('.themed-case-study');


    themedProjects.forEach(project => {

        const images =
            project.querySelectorAll('.themed-image');

        const dots =
            project.querySelectorAll('.themed-dot');

        const prev =
            project.querySelector('.themed-prev');

        const next =
            project.querySelector('.themed-next');

        const counter =
            project.querySelector('.themed-slide-count');


        let currentSlide = 0;



        /* ================================================
           SHOW SLIDE
        ================================================= */

        function showSlide(index) {

            if (!images.length) return;


            /* LOOP */

            if (index < 0) {

                index = images.length - 1;

            }


            if (index >= images.length) {

                index = 0;

            }


            currentSlide = index;



            /* IMAGES */

            images.forEach((image, i) => {

                image.classList.toggle(
                    'active',
                    i === currentSlide
                );

            });



            /* DOTS */

            dots.forEach((dot, i) => {

                dot.classList.toggle(
                    'active',
                    i === currentSlide
                );

            });



            /* COUNTER */

            if (counter) {

                counter.textContent =
                    `${String(currentSlide + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;

            }

        }



        /* ================================================
           NEXT
        ================================================= */

        if (next) {

            next.addEventListener('click', () => {

                showSlide(currentSlide + 1);

            });

        }



        /* ================================================
           PREVIOUS
        ================================================= */

        if (prev) {

            prev.addEventListener('click', () => {

                showSlide(currentSlide - 1);

            });

        }



        /* ================================================
           DOTS
        ================================================= */

        dots.forEach((dot, index) => {

            dot.addEventListener('click', () => {

                showSlide(index);

            });

        });



        /* ================================================
           INITIAL STATE
        ================================================= */

        showSlide(0);

    });

})();


/* =====================================================
   WHAT'S NEXT? — INTERACTIVE CONTACT
===================================================== */

const makeItHappen = document.getElementById("makeItHappen");

const nextStart = document.getElementById("nextStart");
const nextStepOne = document.getElementById("nextStepOne");
const nextStepTwo = document.getElementById("nextStepTwo");
const nextFinal = document.getElementById("nextFinal");

const nextStepOneButtons =
    nextStepOne.querySelectorAll("button");

const nextStepTwoButtons =
    nextStepTwo.querySelectorAll("button");

let selectedChoice = "";
let selectedGoal = "";


/* =====================================================
   START
===================================================== */

makeItHappen.addEventListener("click", () => {

    /* Hide ONLY the start button */
    nextStart.style.display = "none";

    /* Show Step 01 */
    nextStepOne.style.display = "block";

    requestAnimationFrame(() => {
        nextStepOne.classList.add("visible");
    });

});


/* =====================================================
   STEP 01
===================================================== */

nextStepOneButtons.forEach((button) => {

    button.addEventListener("click", () => {

        selectedChoice = button.dataset.choice;

        /* Remove Step 01 */
        nextStepOne.classList.remove("visible");

        setTimeout(() => {

            nextStepOne.style.display = "none";

            /* Show Step 02 */
            nextStepTwo.style.display = "block";

            requestAnimationFrame(() => {
                nextStepTwo.classList.add("visible");
            });

        }, 350);

    });

});


/* =====================================================
   STEP 02
===================================================== */

nextStepTwoButtons.forEach((button) => {

    button.addEventListener("click", () => {

        selectedGoal = button.dataset.goal;

        /* Remove Step 02 */
        nextStepTwo.classList.remove("visible");

        setTimeout(() => {

            nextStepTwo.style.display = "none";

            /* Show FINAL */
            nextFinal.style.display = "block";

            requestAnimationFrame(() => {
                nextFinal.classList.add("visible");
            });

        }, 350);

    });

});