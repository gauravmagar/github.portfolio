// Keep interaction small and readable so the page works without a build step.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Toggle the mobile navigation and keep its accessible state in sync.
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  // Close the menu after a visitor chooses a section.
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    }
  });

  // Escape is a quick way to close the menu with a keyboard.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

// Type a short terminal line unless the visitor prefers less motion.
const typedText = document.querySelector("#typed-text");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const terminalMessage = "learning one thing at a time";

if (typedText && !prefersReducedMotion) {
  typedText.textContent = "";
  let character = 0;
  const typeNextCharacter = () => {
    typedText.textContent += terminalMessage[character];
    character += 1;
    if (character < terminalMessage.length) window.setTimeout(typeNextCharacter, 55);
  };
  window.setTimeout(typeNextCharacter, 350);
}

// Keep the copyright year current without needing to edit the HTML each year.
const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
// Let visitors switch themes and remember their choice on this device.
const themeButton = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.documentElement.dataset.theme = "light";
}

if (themeButton) {
  const updateThemeButton = () => {
    const isLight = document.documentElement.dataset.theme === "light";
    themeButton.textContent = isLight ? "Switch to dark mode" : "Switch to light mode";
    themeButton.setAttribute("aria-pressed", String(isLight));
  };

  updateThemeButton();

  themeButton.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme !== "light";

    if (isLight) {
      document.documentElement.dataset.theme = "light";
      localStorage.setItem("portfolio-theme", "light");
    } else {
      delete document.documentElement.dataset.theme;
      localStorage.setItem("portfolio-theme", "dark");
    }

    updateThemeButton();
  });
}