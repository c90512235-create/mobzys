/* ==========================================
   MOBZYS CONTENT ENGINE
   Movie and TV discovery + news placeholders
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadMovieDiscoveries();
  prepareNewsSections();
});

// Safely convert HTML summaries into plain text.
function cleanText(html) {
  const parser = new DOMParser();
  const documentContent = parser.parseFromString(
    html || "",
    "text/html"
  );

  return documentContent.body.textContent.trim();
}

// Create an element safely.
function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text) element.textContent = text;

  return element;
}

// MOVIE AND TV DISCOVERY
async function loadMovieDiscoveries() {
  const grid = document.querySelector(".movie-grid");

  if (!grid) return;

  grid.replaceChildren(
    createElement("p", "loading-message", "Loading movie and TV discoveries...")
  );

  try {
    const response = await fetch(
      "https://api.tvmaze.com/shows?page=1"
    );

    if (!response.ok) {
      throw new Error("Could not load TV discoveries.");
    }

    const shows = await response.json();

    grid.replaceChildren();

    shows.slice(0, 12).forEach(show => {
      const card = createElement("article", "movie-card");

      if (show.image && show.image.medium) {
        const image = createElement("img");
        image.src = show.image.medium;
        image.alt = show.name || "TV show";
        image.loading = "lazy";
        image.onerror = () => image.remove();
        card.appendChild(image);
      }

      const content = createElement(
        "div",
        "movie-card-content"
      );

      content.appendChild(
        createElement(
          "span",
          "card-meta",
          show.type || "TV discovery"
        )
      );

      content.appendChild(
        createElement("h3", "", show.name || "Untitled show")
      );

      const summary = cleanText(show.summary);

      content.appendChild(
        createElement(
          "p",
          "",
          summary
            ? summary.slice(0, 150) + (summary.length > 150 ? "..." : "")
            : "Explore this title on TVmaze."
        )
      );

      if (show.url) {
        const link = createElement(
          "a",
          "primary-button",
          "View details"
        );

        link.href = show.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.marginTop = "14px";

        content.appendChild(link);
      }

      card.appendChild(content);
      grid.appendChild(card);
    });

  } catch (error) {
    console.error("Mobzys movie discovery:", error);

    grid.replaceChildren(
      createElement(
        "p",
        "loading-message",
        "Movie discoveries are temporarily unavailable. Please try again later."
      )
    );
  }
}

// NEWS SECTIONS
// We will connect verified news sources in a later step.
// Do not publish invented headlines as real news.

function prepareNewsSections() {
  const newsSections = [
    "#news .article-grid",
    "#finance .article-grid",
    "#technology .article-grid",
    "#uganda .article-grid"
  ];

  newsSections.forEach(selector => {
    const grid = document.querySelector(selector);

    if (!grid || grid.children.length > 0) return;

    grid.appendChild(
      createElement(
        "p",
        "loading-message",
        "News updates will appear here when a verified news source is connected."
      )
    );
  });
}

console.log("MOBZYS content engine initialized.");
