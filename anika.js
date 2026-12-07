// Get Theme Button

const themeBtn = document.getElementById("themeBtn");


// Create Different Color Themes

const themes = [

    // Theme 1: Purple + Pink

    {
        name: "Purple",
        primary: "#2e1a47",
        secondary: "#753b91",
        accent: "#f4a7ff",
        background: "#f8f4ff"
    },


    // Theme 2: Navy Blue + Teal

    {
        name: "Navy Blue",
        primary: "#0f172a",
        secondary: "#1e3a5f",
        accent: "#2dd4bf",
        background: "#e0f2fe"
    },


    // Theme 3: Black + Gold

    {
        name: "Black Gold",
        primary: "#18181b",
        secondary: "#854d0e",
        accent: "#facc15",
        background: "#fefce8"
    },


    // Theme 4: Green + Mint

    {
        name: "Green",
        primary: "#064e3b",
        secondary: "#047857",
        accent: "#6ee7b7",
        background: "#ecfdf5"
    },


    // Theme 5: Blue + Orange

    {
        name: "Blue Orange",
        primary: "#172554",
        secondary: "#1d4ed8",
        accent: "#fb923c",
        background: "#eff6ff"
    }

];


// Starting Theme

let currentTheme = 0;


// Change Theme on Button Click

themeBtn.addEventListener("click", function () {

    // Move to Next Theme

    currentTheme++;


    // Restart After Last Theme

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

    document.documentElement.style.setProperty(
        "--background",
        theme.background
    );


    // Update Button Text

    themeBtn.textContent = theme.name + " Theme";

});