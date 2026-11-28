const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
  menuButton.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    if (menuButton) menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

const revealItems = document.querySelectorAll(
  ".hero-copy, .hero-visual, .intro-image, .intro-text, .section-heading, .service-card, .gallery-item, .review-card, .review-cta, .statement-inner, .appointment-copy, .booking-form",
);
revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${(index % 3) * 100}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.showModal();
  });
});
document
  .querySelector(".lightbox-close")
  ?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const galleryCards = document.querySelectorAll(".gallery-item");
document.querySelectorAll(".gallery-filter").forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedFilter = filterButton.dataset.filter;
    document.querySelectorAll(".gallery-filter").forEach((button) => {
      const isActive = button === filterButton;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    galleryCards.forEach((card) => {
      const shouldShow =
        selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !shouldShow;
      if (shouldShow) card.classList.add("is-visible");
    });
  });
});

document.querySelectorAll(".review-details").forEach((details) => {
  const label = details.querySelector("summary b");
  details.addEventListener("toggle", () => {
    if (!label) return;
    label.firstChild.textContent = details.open
      ? "Show less "
      : "Read full review ";
    label.querySelector("i").className = details.open
      ? "fa-solid fa-minus"
      : "fa-solid fa-plus";
  });
});

const heroFilm = document.querySelector("#hero-film-video");
if (heroFilm && "IntersectionObserver" in window) {
  const heroFilmObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        heroFilm.play().catch(() => {
          heroFilm.controls = true;
        });
      } else {
        heroFilm.pause();
      }
    },
    { threshold: 0.35 },
  );
  heroFilmObserver.observe(heroFilm);
} else if (heroFilm) {
  heroFilm.play().catch(() => {
    heroFilm.controls = true;
  });
}

const bookingForm = document.querySelector("#booking-form");
const dateField = bookingForm?.elements.date;
if (dateField) {
  const today = new Date();
  const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  dateField.min = localDate;
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const details = new FormData(bookingForm);
  const preferredDate = new Date(
    `${details.get("date")}T00:00:00`,
  ).toLocaleDateString("en-LK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const preferredTime = new Date(
    `1970-01-01T${details.get("time")}`,
  ).toLocaleTimeString("en-LK", {
    hour: "numeric",
    minute: "2-digit",
  });
  const message = [
    "Hello Salon A9, I would like to make an appointment enquiry.",
    "",
    `Name: ${details.get("name")}`,
    `Phone: ${details.get("phone")}`,
    `Interested in: ${details.get("service")}`,
    `Preferred date: ${preferredDate}`,
    `Preferred time: ${preferredTime}`,
    details.get("message")
      ? `Additional details: ${details.get("message")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/94703559999?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  const status = document.querySelector("#form-status");
  if (status)
    status.textContent =
      "Your enquiry is ready in WhatsApp. Send the message there to reach Salon A9.";
});

const backToTop = document.querySelector(".back-to-top");
const updateBackToTop = () =>
  backToTop?.classList.toggle("visible", window.scrollY > 420);
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
