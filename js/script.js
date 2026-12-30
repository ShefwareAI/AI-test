document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.classList.toggle("open", open);
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => {
      setOpen(!menu.classList.contains("open"));
    });

    // Close the menu when a link is clicked
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Animated counters
  const counters = document.querySelectorAll(".stat-number");
  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  // Testimonial slider
  const slides = document.querySelectorAll(".testimonial");
  const dotsContainer = document.getElementById("slider-dots");
  let current = 0;
  let sliderTimer;

  if (slides.length && dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
      dot.addEventListener("click", () => {
        showSlide(i);
        restartTimer();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll("button");

    const showSlide = (index) => {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    };

    const restartTimer = () => {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(() => showSlide(current + 1), 5000);
    };

    dots[0].classList.add("active");
    restartTimer();
  }

  // Contact form validation
  const form = document.getElementById("contact-form");
  if (form) {
    const status = document.getElementById("form-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setError = (field, message) => {
      const group = field.closest(".form-group");
      const msg = group.querySelector(".error-msg");
      group.classList.toggle("invalid", Boolean(message));
      if (msg) msg.textContent = message || "";
      return !message;
    };

    const validateField = (field) => {
      const value = field.value.trim();
      if (field.required && !value) {
        return setError(field, "This field is required.");
      }
      if (field.type === "email" && value && !emailPattern.test(value)) {
        return setError(field, "Please enter a valid email address.");
      }
      return setError(field, "");
    };

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-group").classList.contains("invalid")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.className = "form-status";

      const fields = form.querySelectorAll("input[required], textarea[required]");
      let valid = true;
      fields.forEach((field) => {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        status.textContent = "Please fix the highlighted fields.";
        status.classList.add("error");
        return;
      }

      // No backend yet: show a confirmation only.
      // Connect a form service (e.g. Formspree, Netlify Forms) by setting form.action here.
      status.textContent = "Thank you! We will get back to you within one working day.";
      status.classList.add("success");
      form.reset();
    });
  }
});
