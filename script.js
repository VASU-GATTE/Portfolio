document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile navigation
  function closeMenu() {
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Header scroll effect
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Active navigation link based on visible section
  const sections = document.querySelectorAll("main section[id]");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;

          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${currentId}`
            );
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // Typing effect
  const professionElement = document.getElementById("rotatingProfession");

  const professions = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "Software Engineer"
  ];

  let professionIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeProfession() {
    if (!professionElement) return;

    const currentProfession = professions[professionIndex];

    if (deleting) {
      characterIndex--;
    } else {
      characterIndex++;
    }

    professionElement.textContent = currentProfession.substring(
      0,
      characterIndex
    );

    let delay = deleting ? 45 : 85;

    if (!deleting && characterIndex === currentProfession.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      professionIndex = (professionIndex + 1) % professions.length;
      delay = 350;
    }

    window.setTimeout(typeProfession, delay);
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeProfession();
  }

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll(
    ".skill-card, .focus-card, .project-card, .education-card, .about-content, .contact-form"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));

  // Current year
  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  // Contact form
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );
      const buttonText = submitButton.querySelector("span");

      const originalText = buttonText.textContent;

      formStatus.textContent = "";
      formStatus.className = "form-status";

      if (
        !window.emailjs ||
        typeof window.emailjs.sendForm !== "function"
      ) {
        formStatus.textContent =
          "Contact service is unavailable. Please email me directly.";
        formStatus.classList.add("error");
        return;
      }

      submitButton.disabled = true;
      buttonText.textContent = "Sending...";

      try {
        await window.emailjs.sendForm(
          "service_j3h0qjp",
          "template_59sw7zc",
          contactForm
        );

        formStatus.textContent =
          "Your message was sent successfully. Thank you!";
        formStatus.classList.add("success");

        contactForm.reset();
      } catch (error) {
        console.error("EmailJS error:", error);

        formStatus.textContent =
          "Message could not be sent. Please try again or email me directly.";
        formStatus.classList.add("error");
      } finally {
        submitButton.disabled = false;
        buttonText.textContent = originalText;
      }
    });
  }

  console.log("Portfolio initialized successfully.");
});