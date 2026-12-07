// 1. Navbar Active Link

let navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// 2. Welcome Text Animation

let welcomeText = document.querySelector(".small-heading");

let text = "HELLO, WELCOME TO MY WEBSITE";

let index = 0;

welcomeText.textContent = "";

function typeText() {

    if (index < text.length) {

        welcomeText.textContent += text.charAt(index);

        index++;

        setTimeout(typeText, 60);

    }

}

typeText();


// 3. Discover More Button

let discoverButton = document.querySelector(".button");

discoverButton.addEventListener("click", function(event) {

    event.preventDefault();

    let aboutSection = document.querySelector("#about");

    aboutSection.scrollIntoView({
        behavior: "smooth"
    });

});


// 4. Skills Hover Animation

let skills = document.querySelectorAll(".skill-item");

skills.forEach(function(skill) {

    skill.addEventListener("mouseenter", function() {

        skill.style.transform = "translateX(10px)";

    });

    skill.addEventListener("mouseleave", function() {

        skill.style.transform = "translateX(0)";

    });

});


// 5. Projects Hover Animation

let projects = document.querySelectorAll(".project-card");

projects.forEach(function(project) {

    project.addEventListener("mouseenter", function() {

        project.style.transform = "translateY(-10px)";

    });

    project.addEventListener("mouseleave", function() {

        project.style.transform = "translateY(0)";

    });

});


// 6. Footer Year Update

let footerText = document.querySelector("footer p");

let currentYear = new Date().getFullYear();

footerText.textContent =
    "© " + currentYear + " Aditi Vats | All Rights Reserved";


// 7. Change Theme Button

let themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function() {

    // Dark Theme ko ON/OFF karna

    document.body.classList.toggle("dark-theme");


    // Button ka text change karna

    if (document.body.classList.contains("dark-theme")) {

        themeBtn.textContent = "Light Theme";

    } else {

        themeBtn.textContent = "Change Theme";

    }

});