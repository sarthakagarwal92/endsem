// Get the Theme Button

const themeBtn = document.getElementById("themeBtn");


// Create Different Color Themes

const themes = [

    // Theme 1: Navy Blue + Teal

    {
        name: "Navy Blue",
        primary: "#0f172a",
        secondary: "#1e3a5f",
        accent: "#2dd4bf"
    },


    // Theme 2: Purple + Pink

    {
        name: "Purple",
        primary: "#2e1065",
        secondary: "#6b21a8",
        accent: "#f0abfc"
    },


    // Theme 3: Black + Gold

    {
        name: "Black Gold",
        primary: "#18181b",
        secondary: "#3f3f46",
        accent: "#facc15"
    },


    // Theme 4: Green + Mint

    {
        name: "Green",
        primary: "#064e3b",
        secondary: "#047857",
        accent: "#6ee7b7"
    },


    // Theme 5: Blue + Orange

    {
        name: "Blue Orange",
        primary: "#172554",
        secondary: "#1d4ed8",
        accent: "#fb923c"
    }

];


// Starting Theme

let currentTheme = 0;


// Change Theme on Button Click

themeBtn.addEventListener("click", function () {

    // Move to the Next Theme

    currentTheme++;


    // Start Again After Last Theme

    if (currentTheme >= themes.length) {
        currentTheme = 0;
    }


    // Get Current Theme

    let theme = themes[currentTheme];


    // Change CSS Variables

    document.documentElement.style.setProperty(
        "--primary",
        theme.primary
    );

    document.documentElement.style.setProperty(
        "--secondary",
        theme.secondary
    );

    document.documentElement.style.setProperty(
        "--accent",
        theme.accent
    );


    // Change Button Text

    themeBtn.textContent = theme.name + " Theme";

});