const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
  });
}
document.querySelectorAll(".gallery-item img").forEach(image => {
  image.addEventListener("error", () => {
    image.alt = image.alt + " (image could not be loaded; use the image source link below)";
    image.classList.add("image-unavailable");
  });
});

const galleryItems = document.querySelectorAll(".gallery-item");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  galleryItems.forEach(item => revealObserver.observe(item));
} else {
  galleryItems.forEach(item => item.classList.add("visible"));
}
