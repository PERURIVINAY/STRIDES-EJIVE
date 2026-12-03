document.addEventListener("DOMContentLoaded", () => {
  if (typeof EJIVE_DATA === "undefined") return;

  // 1. Render Only HOD Spotlight after the 3 events
  const hodContainer = document.getElementById("hodSpotlight");
  if (hodContainer && EJIVE_DATA.hod) {
    const { hod } = EJIVE_DATA;
    hodContainer.innerHTML = `
      <div class="hod-card glass-panel">
        <div class="hod-card__avatar">
          <img
            src="${hod.photo}"
            alt="${hod.name}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
          />
          <div class="hod-card__fallback">${hod.initials}</div>
        </div>
        <div>
          <span class="hod-card__badge">HEAD OF THE DEPARTMENT</span>
          <h3 class="hod-card__name">${hod.name}</h3>
          <p class="hod-card__designation">${hod.designation}</p>
          <p class="hod-card__dept">${hod.department}</p>
        </div>
      </div>
    `;
  }

  // 2. Render Faculty (with larger circular photo) & Student Coordinators stacked one after another
  const allCoordsContainer = document.getElementById("allCoordinatorsGrid");
  if (allCoordsContainer && Array.isArray(EJIVE_DATA.centralCoordinators)) {
    allCoordsContainer.innerHTML = EJIVE_DATA.centralCoordinators
      .map(
        (group) => `
        <div class="contact-card glass-panel">
          <span class="contact-card__role">${group.role}</span>
          ${group.members
            .map(
              (person) => `
              <div class="contact-person ${person.photo ? "contact-person--with-avatar" : ""}">
                ${
                  person.photo
                    ? `
                  <div class="coord-faculty-avatar">
                    <img
                      src="${person.photo}"
                      alt="${person.name}"
                      onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
                    />
                    <div class="coord-faculty-avatar__fallback">${person.initials || "FC"}</div>
                  </div>
                `
                    : ""
                }
                <div class="contact-person__info">
                  <div class="contact-person__name">${person.name}</div>
                  <div class="contact-person__sub">${person.detail}</div>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `
      )
      .join("");
  }

  // Mobile Navbar Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("is-open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("is-open"));
    });
  }
});