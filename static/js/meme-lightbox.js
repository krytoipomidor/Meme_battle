(() => {
  const lightbox = document.getElementById("meme-lightbox");
  if (!lightbox) return;

  const image = document.getElementById("meme-lightbox-image");
  const caption = document.getElementById("meme-lightbox-caption");
  const closeButton = document.getElementById("meme-lightbox-close");

  function openLightbox(button) {
    image.src = button.dataset.fullImage;
    image.alt = button.dataset.memeCaption || "Повний перегляд мему";
    caption.textContent = button.dataset.memeCaption || "";
    lightbox.hidden = false;
    document.body.classList.add("meme-lightbox-open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("meme-lightbox-open");
    image.removeAttribute("src");
  }

  document.querySelectorAll("[data-meme-lightbox]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();
