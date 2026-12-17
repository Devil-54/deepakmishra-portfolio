// ================= SMOOTH SCROLL =================

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});



// ================= ACTIVE NAV LINK =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 120;
const sectionHeight = section.clientHeight;

if(window.scrollY >= sectionTop &&
window.scrollY < sectionTop + sectionHeight){

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){

link.classList.add("active");

}

});

});



// ================= NAVBAR SHADOW =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){

navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";

}
else{

navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";

}

});



// ================= DARK MODE =================

const darkToggle = document.getElementById("darkToggle");

window.addEventListener("load", () => {

const savedMode = localStorage.getItem("mode");

if(savedMode === "dark"){

document.body.classList.add("dark");
darkToggle.innerHTML = "☀️";

}

});


if(darkToggle){

darkToggle.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

darkToggle.innerHTML = "☀️";
localStorage.setItem("mode","dark");

}
else{

darkToggle.innerHTML = "🌙";
localStorage.setItem("mode","light");

}

});

}



// ================= SCROLL REVEAL ANIMATION =================

const sr = ScrollReveal({
distance: "60px",
duration: 1500,
delay: 200,
reset: false
});

// About Section
sr.reveal(".about-img", { origin: "left" });
sr.reveal(".about-text", { origin: "right" });

// Skills Section
sr.reveal(".skill-category", { origin: "bottom", interval:200 });

// Projects
sr.reveal(".project-card", { origin: "bottom", interval:200 });

// Education Timeline
sr.reveal(".timeline-item", { origin: "left", interval:200 });

// Contact
sr.reveal(".contact-form", { origin: "left" });
sr.reveal(".contact-info", { origin: "right" });