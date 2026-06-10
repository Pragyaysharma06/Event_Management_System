const backToTop =
document.getElementById("backToTop");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 300){

        backToTop.style.display = "block";

    }
    else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", ()=>{

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});
const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});
const navItems =
document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", ()=>{

        navLinks.classList.remove("active");

    });

});
const reveals =
document.querySelectorAll(".reveal");

window.addEventListener("scroll", ()=>{

    reveals.forEach(section => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        section.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            section.classList.add("active");

        }

    });

});
const sections = document.querySelectorAll("section");
const navLinkItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinkItems.forEach(link => {

        link.classList.remove("active-link");

        if(link.getAttribute("href") === `#${current}`){

            link.classList.add("active-link");

        }

    });

});
const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank You! 🎉\n\nYour consultation request has been submitted successfully.\nWe will contact you soon.");

    contactForm.reset();

});