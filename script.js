const searchInput = document.getElementById("searchInput");
const searchBox = document.querySelector(".search-box");
const clearBtn = document.getElementById("searchClear");
const cards = document.querySelectorAll(".product-card");
const noResult = document.getElementById("noResult");
const radios = document.querySelectorAll(".filter-radio");

function runSearch() {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.classList.toggle("search-hidden", !text.includes(query));
  });

  searchBox.classList.toggle("has-text", searchInput.value.length > 0);

  // បង្ហាញសារ ប្រសិនបើគ្មាន card ណាមួយអាចមើលឃើញ (គិតទាំង Filter ផង)
  const anyVisible = [...cards].some((card) => card.offsetParent !== null);
  noResult.classList.toggle("show", !anyVisible);
}

searchInput.addEventListener("input", runSearch);
radios.forEach((r) => r.addEventListener("change", runSearch));

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  runSearch();
  searchInput.focus();
});

// ចុច "/" ដើម្បី focus, ចុច Esc ដើម្បីលុប
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
  if (e.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    runSearch();
    searchInput.blur();
  }
});
  // hamburger menu
      const menuToggle = document.querySelector(".menu-toggle");
      const navBar = document.getElementById("nav-bar");

      function setMenu(open) {
        navBar.classList.toggle("open", open);
        menuToggle.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", open);
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      }

      menuToggle.addEventListener("click", () =>
        setMenu(!navBar.classList.contains("open")),
      );
      // close after choosing a link
      navBar.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => setMenu(false)),
      );
      // close on Escape, outside click, or when the screen gets wide
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".header")) setMenu(false);
      });
      window.addEventListener("resize", () => {
        if (window.innerWidth > 768) setMenu(false);
      });