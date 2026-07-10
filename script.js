// ==============================
// Smooth Scroll for Navigation
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ==============================
// Navbar Shadow on Scroll
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";
        header.style.background = "rgba(255,255,255,.95)";

    }else{

        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.8)";

    }

});

// ==============================
// Reveal Animation
// ==============================

const elements = document.querySelectorAll(
".card,.feature,.price-card,.review,.hero-text,.hero-image"
);

const reveal = () => {

    elements.forEach((el) => {

        const top = el.getBoundingClientRect().top;
        const height = window.innerHeight;

        if(top < height - 100){

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

elements.forEach((el)=>{

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = ".8s ease";

});

window.addEventListener("scroll", reveal);

reveal();

// ==============================
// Active Navigation
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active");

        }

    });

});
const popup = document.getElementById("popup");

const enrollBtns = document.querySelectorAll(".enroll-btn");

const closeBtn = document.querySelector(".close");

const joinBtn = document.getElementById("joinBtn");

enrollBtns.forEach(btn=>{

    btn.addEventListener("click",(e)=>{

        e.preventDefault();

        popup.style.display="flex";

    });

});

closeBtn.addEventListener("click",()=>{

    popup.style.display="none";

});

window.addEventListener("click",(e)=>{

    if(e.target==popup){

        popup.style.display="none";

    }

});

joinBtn.addEventListener("click",()=>{

    alert("🎉 Enrollment Successful!");

    popup.style.display="none";

});
// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    if(navMenu.classList.contains("active")){
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }else{
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});

// Link par click hote hi menu close
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});