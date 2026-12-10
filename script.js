// ==============================
// 1. MOBILE NAVIGATION
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

        });

    });

}


// ==============================
// 2. ACTIVE NAVBAR LINK
// ==============================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// ==============================
// 3. BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==============================
// 4. ENROLLMENT & CHOOSE PLAN
// ==============================

const popup = document.getElementById("popup");
const closePopup = document.querySelector(".close");
const enrollForm = document.getElementById("enrollForm");

const enrollButtons = document.querySelectorAll(".enroll-btn");
const selectedPlan = document.getElementById("selectedPlan");


// Open popup and select plan

function openEnrollmentPopup(planName) {

    if (!popup) return;

    if (selectedPlan) {
        selectedPlan.value = planName || "Course Enrollment";
    }

    popup.classList.add("show");

    popup.setAttribute("aria-hidden", "false");

}


// All Enroll and Choose Plan buttons

enrollButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const planName = this.getAttribute("data-plan");

        openEnrollmentPopup(planName);

    });

});


// Close popup button

if (closePopup && popup) {

    closePopup.addEventListener("click", function () {

        popup.classList.remove("show");

        popup.setAttribute("aria-hidden", "true");

    });

}


// Close popup outside click

if (popup) {

    popup.addEventListener("click", function (event) {

        if (event.target === popup) {

            popup.classList.remove("show");

            popup.setAttribute("aria-hidden", "true");

        }

    });

}


// Close popup with Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && popup) {

        popup.classList.remove("show");

        popup.setAttribute("aria-hidden", "true");

    }

});


// Enrollment form submit

if (enrollForm) {

    enrollForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("enrollName").value.trim();

        const email = document.getElementById("enrollEmail").value.trim();

        const phone = document.getElementById("studentPhone").value.trim();

        const plan = selectedPlan ? selectedPlan.value : "Course Enrollment";

        if (!name || !email || !phone) {

            alert("Please fill all fields.");

            return;

        }

        alert(
            "Thank you " + name +
            "! Your " + plan +
            " enrollment request has been received."
        );

        enrollForm.reset();

        popup.classList.remove("show");

        popup.setAttribute("aria-hidden", "true");

    });

}


// ==============================
// 5. CONTACT US FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const subject = document.getElementById("contactSubject").value.trim();

        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {

            alert("Please fill all fields.");

            return;

        }

        alert(
            "Thank you " + name +
            "! Your message has been submitted successfully."
        );

        contactForm.reset();

    });

}


// ==============================
// 6. SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(
    ".section-heading, .card, .feature, .price-card, .review, .contact-wrap"
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


// ==============================
// 7. NAVBAR SHADOW ON SCROLL
// ==============================

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.10)";

        } else {

            header.style.boxShadow = "0 3px 20px rgba(0,0,0,0.05)";

        }

    });

}


// ==============================
// 8. CONSOLE MESSAGE
// ==============================

console.log("LearnHub Website JavaScript Loaded Successfully!");
