(() => {
  const tutorial = document.getElementById("arena-tutorial");
  if (!tutorial) return;

  const openButtons = Array.from(document.querySelectorAll("#tutorial-open, #tutorial-inline-open"));
  const closeButton = document.getElementById("tutorial-close");
  const prevButton = document.getElementById("tutorial-prev");
  const nextButton = document.getElementById("tutorial-next");
  const steps = Array.from(tutorial.querySelectorAll(".tutorial-step"));
  const progress = Array.from(tutorial.querySelectorAll("#tutorial-progress span"));
  let currentStep = 0;

  function showStep(index) {
    currentStep = Math.max(0, Math.min(steps.length - 1, index));
    steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex === currentStep));
    progress.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === currentStep));
    prevButton.disabled = currentStep === 0;
    nextButton.textContent = currentStep === steps.length - 1 ? "Готово ✓" : "Далі →";
  }

  function openTutorial() {
    showStep(0);
    tutorial.hidden = false;
    document.body.classList.add("tutorial-open");
    closeButton.focus();
  }

  function closeTutorial() {
    tutorial.hidden = true;
    document.body.classList.remove("tutorial-open");
    openButtons[0]?.focus();
  }

  openButtons.forEach((button) => button.addEventListener("click", openTutorial));
  closeButton?.addEventListener("click", closeTutorial);
  prevButton?.addEventListener("click", () => showStep(currentStep - 1));
  nextButton?.addEventListener("click", () => {
    if (currentStep === steps.length - 1) closeTutorial();
    else showStep(currentStep + 1);
  });
  tutorial.addEventListener("click", (event) => {
    if (event.target === tutorial) closeTutorial();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !tutorial.hidden) closeTutorial();
  });
})();
