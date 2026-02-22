
// Slider automático y manual
document.addEventListener("DOMContentLoaded", function() {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;
  let current = 0;
  let interval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    current = index;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((current - 1 + slides.length) % slides.length);
  }

  // Auto slider
  function startSlider() {
    interval = setInterval(nextSlide, 4000);
  }
  function stopSlider() {
    clearInterval(interval);
  }

  // Botones
  const slider = document.querySelector(".slider");
  const btnNext = document.createElement("button");
  btnNext.className = "slider-btn next";
  btnNext.innerHTML = "&#10095;";
  btnNext.onclick = () => { stopSlider(); nextSlide(); startSlider(); };

  const btnPrev = document.createElement("button");
  btnPrev.className = "slider-btn prev";
  btnPrev.innerHTML = "&#10094;";
  btnPrev.onclick = () => { stopSlider(); prevSlide(); startSlider(); };

  slider.appendChild(btnPrev);
  slider.appendChild(btnNext);

  showSlide(0);
  startSlider();
});

// Contact form
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("¡Gracias! Tu mensaje ha sido enviado.");
  });
}