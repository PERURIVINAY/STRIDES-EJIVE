document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("posterLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxStage = document.getElementById("lightboxStage");
  const zoomToggleBtn = document.getElementById("zoomToggleBtn");
  const closeBtn = document.getElementById("closeLightbox");

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxTitle.textContent = title || "Poster Preview";
    lightboxStage.classList.remove("is-zoomed");
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxStage.classList.remove("is-zoomed");
  }

  function toggleZoom() {
    lightboxStage.classList.toggle("is-zoomed");
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-src]");
    if (trigger) {
      openLightbox(
        trigger.getAttribute("data-lightbox-src"),
        trigger.getAttribute("data-lightbox-title")
      );
    }
  });

  if (zoomToggleBtn) zoomToggleBtn.addEventListener("click", toggleZoom);
  if (lightboxStage) {
    lightboxStage.addEventListener("click", (e) => {
      if (e.target === lightboxImg) {
        toggleZoom();
      } else if (e.target === lightboxStage) {
        closeLightbox();
      }
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
});