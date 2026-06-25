document.querySelectorAll<HTMLElement>("[data-faq]").forEach((root) => {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-faq-button]")];

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling as HTMLElement | null;
      const isOpen = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.hidden = isOpen;
    });
  });
});
