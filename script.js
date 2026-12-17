
const WHATSAPP_NUMBER = "2349015104319";


const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});


const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));


document.querySelectorAll(".btn-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.getAttribute("data-item");
    document.getElementById("custService").value = item;
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  });
});


document.getElementById("whatsappForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const service = document.getElementById("custService").value;
  const details = document.getElementById("custDetails").value.trim();

  const message =
    `Hello Dhammy's Hub! I would like to book/order:\n\n` +
    `*Name:* ${name}\n` +
    `*Service/Product:* ${service}\n` +
    `*Details:* ${details || "Please share availability and price."}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});