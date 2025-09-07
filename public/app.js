document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const keywordInput = document.getElementById("keyword");
  const resultSection = document.getElementById("result");
  const refEl = document.getElementById("ref");
  const textEl = document.getElementById("text");
  const sourceLink = document.getElementById("sourceLink");
  const randomBtn = document.getElementById("randomBtn");
  const searchBtn = document.getElementById("searchBtn");

  async function fetchVerse(query) {
    resultSection.classList.remove("hidden");
    resultSection.classList.add("show");
    refEl.textContent = "Loading…";
    textEl.textContent = "";
    sourceLink.href = "#";
    searchBtn.disabled = true;

    try {
      const res = await fetch(`/api/verse?q=${encodeURIComponent(query)}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        refEl.textContent = "No results";
        textEl.textContent = data.error || res.statusText;
        return;
      }

      refEl.textContent = data.reference || "Unknown reference";
      textEl.textContent = data.text || "No verse text found.";
      sourceLink.href = data.url || "#";
    } catch (err) {
      console.error("Fetch failed:", err);
      refEl.textContent = "Error";
      textEl.textContent = "Could not fetch verse.";
    } finally {
      searchBtn.disabled = false;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const keyword = keywordInput.value.trim();
    if (keyword) {
      fetchVerse(keyword);
    }
  });

  randomBtn.addEventListener("click", () => {
    keywordInput.value = ""; // clear input
    fetchVerse("__random__");
  });
});
