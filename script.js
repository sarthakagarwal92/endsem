const themeButton = document.getElementById("themeButton");

const themes = [
    "theme-blue",
    "theme-purple",
    "theme-green",
    "theme-orange",
    "theme-pink"
];

let currentTheme = 0;

themeButton.addEventListener("click", function () {
    document.body.classList.remove(...themes);

    currentTheme = (currentTheme + 1) % themes.length;
    document.body.classList.add(themes[currentTheme]);

    const themeName = themes[currentTheme]
        .replace("theme-", "")
        .toUpperCase();

    themeButton.textContent = themeName + " THEME";
});