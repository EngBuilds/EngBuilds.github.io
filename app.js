(function () {
  "use strict";

  const buttons = document.querySelectorAll(".lens-btn");
  const items = document.querySelectorAll("[data-tags]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      items.forEach((el) => {
        const tags = (el.dataset.tags || "").split(/\s+/);
        if (filter === "all" || tags.includes(filter)) {
          el.classList.remove("is-dimmed");
        } else {
          el.classList.add("is-dimmed");
        }
      });
    });
  });
})();
