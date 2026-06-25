document.querySelectorAll<HTMLElement>("[data-concern-cards]").forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-concern-tab]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-concern-panel]")];

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item, itemIndex) => {
        item.setAttribute("aria-selected", String(itemIndex === index));
      });
      panels.forEach((panel, panelIndex) => {
        panel.hidden = panelIndex !== index;
      });
    });
  });
});
