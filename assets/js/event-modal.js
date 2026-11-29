document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("eventModal");
  const modalBody = document.getElementById("eventModalBody");
  const closeBtn = document.getElementById("closeEventModal");

  function openEventModal(eventId) {
    const ev = EJIVE_DATA.subEvents.find((item) => item.id === eventId);
    if (!ev) return;

    modalBody.innerHTML = `
      <div class="modal-header">
        <span class="badge badge--cyan">${ev.category}</span>
        <h3>${ev.title}</h3>
        <p class="modal-description">${ev.description}</p>

        <div class="modal-logistics">
          <div class="modal-logistics__pill"><strong>WHEN:</strong> 📅 ${ev.when}</div>
          <div class="modal-logistics__pill"><strong>WHERE:</strong> 📍 ${ev.where}</div>
        </div>
      </div>

      <div
        class="poster-frame poster-frame--16-9"
        data-lightbox-src="${ev.poster}"
        data-lightbox-title="${ev.title} — Official Event Poster"
      >
        <img src="${ev.poster}" alt="${ev.title} Event Poster" />
        <div class="poster-frame__overlay">
          <span class="poster-frame__hint">🔍 Fullscreen Poster &amp; QR</span>
        </div>
      </div>

      <div class="modal-section">
        <h4>GUIDELINES</h4>
        <ol class="modal-list">
          ${ev.guidelines.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </div>

      <div class="modal-section">
        <h4>OUTCOME OF THE EVENT</h4>
        <ol class="modal-list">
          ${ev.outcomes.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </div>

      <div class="modal-section">
        <h4>EVENT CO-ORDINATORS</h4>
        <div class="modal-coord-grid">
          <div class="modal-coord-box">
            <strong style="color: var(--gold); display:block; margin-bottom:0.5rem;">Faculty Co-ordinators</strong>
            ${ev.facultyCoordinators
              .map(
                (fac) => `
                <div class="modal-coord-entry">
                  <div class="modal-coord-name">${fac.name}</div>
                  <div class="modal-coord-role">${fac.designation}</div>
                </div>
              `
              )
              .join("")}
          </div>
          <div class="modal-coord-box">
            <strong style="color: var(--cyan); display:block; margin-bottom:0.5rem;">Student Co-ordinators</strong>
            ${ev.studentCoordinators
              .map(
                (st) => `
                <div class="modal-coord-entry">
                  <div class="modal-coord-name">${st.name}</div>
                  <a href="tel:+91${st.phone}">${st.phone}</a>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="modal-footer-actions">
        <a
          href="${ev.registerUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary"
        >
          Register Now ↗
        </a>
        <a
          href="${ev.whatsappUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--wa-solid"
        >
          Join WhatsApp Group
        </a>
        <button
          type="button"
          class="btn btn--glass"
          data-lightbox-src="${ev.poster}"
          data-lightbox-title="${ev.title} — Full Poster & QR"
        >
          🔍 Zoom Poster &amp; QR
        </button>
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeEventModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-event]");
    if (trigger) {
      openEventModal(trigger.getAttribute("data-open-event"));
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeEventModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeEventModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeEventModal();
    }
  });
});