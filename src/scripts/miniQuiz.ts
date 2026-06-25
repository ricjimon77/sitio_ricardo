document.querySelectorAll<HTMLElement>("[data-mini-quiz]").forEach((root) => {
  const steps = [...root.querySelectorAll<HTMLElement>("[data-quiz-step]")];
  const result = root.querySelector<HTMLElement>("[data-quiz-result]");
  const progress = root.querySelector<HTMLElement>("[data-quiz-progress]");
  let currentStep = 0;

  const showStep = (nextStep: number) => {
    steps.forEach((step, index) => {
      step.hidden = index !== nextStep;
    });

    if (progress) {
      progress.style.width = `${((nextStep + 1) / steps.length) * 100}%`;
    }
  };

  root.querySelectorAll<HTMLButtonElement>("[data-quiz-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      currentStep += 1;

      if (currentStep >= steps.length) {
        steps.forEach((step) => {
          step.hidden = true;
        });
        if (progress) progress.style.width = "100%";
        if (result) result.hidden = false;
        return;
      }

      showStep(currentStep);
    });
  });
});
