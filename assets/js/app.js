
/* ========================================
   MOBZYS — WEBSITE FUNCTIONALITY
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
  // MOBILE NAVIGATION
  const menuButton = document.querySelector("#menuButton");
  const navigation = document.querySelector(".navigation");

  if (menuButton && navigation) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close ✕" : "Menu ☰";
    });

    // Close the menu after selecting a link
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "Menu ☰";
      });
    });
  }

  // WEBSITE SEARCH
  const searchInput = document.querySelector(
    ".search-section input"
  );

  const searchableCards = document.querySelectorAll(
    ".article-card, .movie-card, .category-card"
  );

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

      searchableCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        const matches = cardText.includes(searchTerm);

        card.style.display = matches ? "" : "none";
      });
    });
  }

  // AUTOMATIC FOOTER YEAR
  const yearElements = document.querySelectorAll(
    "[data-current-year]"
  );

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // CLOSE MOBILE MENU WHEN ESCAPE IS PRESSED
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation && menuButton) {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu ☰";
    }
  });

  // LOG INITIALIZATION
  console.log("Mobzys website is ready.");
});
