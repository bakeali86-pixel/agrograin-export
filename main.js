const menuButton = document.querySelector("[data-menu]");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const button = form.querySelector("button[type='submit']");
    const original = button ? button.textContent : "";
    if (button) {
      button.textContent = "Заявка отправлена";
      button.disabled = true;
    }
    form.reset();
    window.setTimeout(() => {
      if (button) {
        button.textContent = original;
        button.disabled = false;
      }
    }, 2400);
  });
});

const searchInput = document.querySelector("[data-search]");
if (searchInput) {
  const items = [...document.querySelectorAll("[data-search-item]")];
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    items.forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(query) ? "" : "none";
    });
  });
}
