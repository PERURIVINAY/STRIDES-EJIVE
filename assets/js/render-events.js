document.addEventListener("DOMContentLoaded", () => {
  const eventsGrid = document.getElementById("eventsGrid");
  if (!eventsGrid || typeof EJIVE_DATA === "undefined") return;

  eventsGrid.innerHTML = EJIVE_DATA.subEvents
    .map(
      (ev) => `
      <article class="event-card glass-panel">
        <div
          class="poster-frame poster-frame--16-9"
          data-lightbox-src="${ev.poster}"
          data-lightbox-title="${ev.title} — ${ev.category}"
        >
          <img src="${ev.poster}" alt="${ev.title} Poster" loading="lazy" />
          <div class="poster-frame__overlay">
            <span class="poster-frame__hint">🔍 Zoom Poster &amp; QR</span>
          </div>
        </div>

        <div class="event-card__body">
          <span class="event-card__category">${ev.category}</span>
          <h3 class="event-card__title">${ev.title}</h3>
          <p class="event-card__tagline">${ev.cardSummary}</p>

          <div class="event-card__meta">
            <div class="event-card__meta-row">
              <span class="event-card__meta-label">WHEN</span>
              <span>📅 ${ev.when}</span>
            </div>
            <div class="event-card__meta-row">
              <span class="event-card__meta-label">WHERE</span>
              <span>📍 ${ev.where}</span>
            </div>
          </div>

          <div class="event-card__actions">
            <button type="button" class="btn btn--sharp-details" data-open-event="${ev.id}">
              Details
            </button>
            <a
              href="${ev.whatsappUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--sharp-wa"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
});