
// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightbox.classList.add("active");
  });
});

function closeGallery() {
  lightbox.classList.remove("active");
  lightboxImage.src = "";
}

document.getElementById("closeLightbox").addEventListener("click", closeGallery);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeGallery();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeGallery();
});

// Booking form
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

// شماره واتساپ مجموعه را اینجا وارد کن.
// مثال: 989121234567
const WHATSAPP_NUMBER = "989XXXXXXXXX";

const bookingDate = document.getElementById("bookingDate");
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  if (!/^98\d{10}$/.test(WHATSAPP_NUMBER)) {
    formMessage.textContent =
      "ابتدا شماره واتساپ مجموعه را در فایل script.js تنظیم کنید.";
    return;
  }

  const data = new FormData(bookingForm);

  const message = [
    "سلام، درخواست رزرو خدمات دارم.",
    "",
    "نام: " + data.get("name"),
    "شماره تماس: " + data.get("phone"),
    "مدل خودرو: " + data.get("car"),
    "نوع خدمات: " + data.get("service"),
    "تاریخ پیشنهادی: " + data.get("date"),
    "توضیحات: " + (data.get("description") || "ندارد")
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  formMessage.textContent =
    "درخواست آماده ارسال در واتساپ است. ارسال نهایی را در واتساپ تأیید کنید.";
});
