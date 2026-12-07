// 1. Select Theme Button

let themeBtn = document.querySelector("#themeBtn");


// 2. Available Themes

let themes = [
    "orange-theme",
    "blue-theme",
    "purple-theme",
    "green-theme",
    "pink-theme"
];


// 3. Theme Names

let themeNames = [
    "Orange Theme",
    "Blue Theme",
    "Purple Theme",
    "Green Theme",
    "Pink Theme"
];


// 4. Starting Theme

let currentTheme = 0;


// 5. Apply Initial Theme

document.body.classList.add(themes[currentTheme]);


// 6. Change Theme Button

themeBtn.addEventListener("click", function() {

    // Remove Current Theme

    document.body.classList.remove(themes[currentTheme]);


    // Move to Next Theme

    currentTheme++;


    // Reset After Last Theme

    if (currentTheme >= themes.length) {

        currentTheme = 0;

    }


    // Apply New Theme

    document.body.classList.add(themes[currentTheme]);


    // Update Button Text

    themeBtn.textContent = themeNames[currentTheme];

});


// 7. Navbar Active Link

let navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// 8. Smooth Scroll for Home Button

let homeBtn = document.querySelector("#homeBtn");

homeBtn.addEventListener("click", function(event) {

    event.preventDefault();

    document.querySelector("#home").scrollIntoView({

        behavior: "smooth"

    });

});


// 9. Smooth Scroll for Explore Button

let exploreBtn = document.querySelector(".btn");

exploreBtn.addEventListener("click", function(event) {

    event.preventDefault();

    document.querySelector("#projects").scrollIntoView({

        behavior: "smooth"

    });

});