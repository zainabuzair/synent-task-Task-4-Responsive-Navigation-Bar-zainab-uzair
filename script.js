document.addEventListener("DOMContentLoaded", () => {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link, .btn-primary");

  if (!hamburgerBtn || !navMenu) return;

  // Toggle mobile menu open/closed
  const toggleMenu = (forceState) => {
    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : !navMenu.classList.contains("active");

    navMenu.classList.toggle("active", isOpen);
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  };

  // Click hamburger button
  hamburgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // Close mobile menu and update active state when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.classList.contains("nav-link")) {
        document
          .querySelectorAll(".nav-link")
          .forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      }
      toggleMenu(false);
    });
  });

  // Close menu when clicking outside the navbar
  document.addEventListener("click", (event) => {
    const clickedInsideNav =
      navMenu.contains(event.target) || hamburgerBtn.contains(event.target);

    if (!clickedInsideNav && navMenu.classList.contains("active")) {
      toggleMenu(false);
    }
  });

  // Close menu on Escape key press for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
      toggleMenu(false);
      hamburgerBtn.focus();
    }
  });

  // Reset mobile menu state if window is resized above mobile breakpoint
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navMenu.classList.contains("active")) {
      toggleMenu(false);
    }
  });
});