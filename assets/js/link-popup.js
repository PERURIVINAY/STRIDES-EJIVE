document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("linkPopup");
  const titleEl = document.getElementById("linkPopupTitle");
  const descEl = document.getElementById("linkPopupDesc");
  const urlEl = document.getElementById("linkPopupUrl");
  const goBtn = document.getElementById("linkPopupGo");
  const copyBtn = document.getElementById("linkPopupCopy");
  const closeBtn = document.getElementById("closeLinkPopup");

  if (!popup || !goBtn) return;

  function closeLinkPopup() {
    popup.classList.remove("is-open");
    popup.setAttribute("aria-hidden", "true");
  }

  if (copyBtn && urlEl) {
    copyBtn.addEventListener("click", async () => {
      const text = urlEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "✅ Copied!";
      } catch {
        copyBtn.textContent = "📋 Copy Ready";
      }
    });
  }

  goBtn.addEventListener("click", () => {
    setTimeout(closeLinkPopup, 150);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLinkPopup);
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closeLinkPopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("is-open")) {
      closeLinkPopup();
    }
  });
});