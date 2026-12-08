// filter.js: filter buttons show or hide items with a matching data-group
const filterBar = document.querySelector(".filters");

if (filterBar) {
  const buttons = filterBar.querySelectorAll("button");
  const items = document.querySelectorAll("[data-group]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const wanted = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", b === button));
      items.forEach((item) => {
        item.hidden = !(wanted === "all" || item.dataset.group === wanted);
      });
    });
  });
}
