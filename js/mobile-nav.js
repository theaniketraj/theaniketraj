document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".main-nav .nav-links");
  const body = document.body;

  // Create overlay for mobile menu
  const overlay = document.createElement("div");
  overlay.className = "nav-overlay";
  body.appendChild(overlay);

  function toggleMobileNav() {
    const isActive = navLinks.classList.contains("active");
    
    if (!isActive) {
      // Open menu
      navLinks.classList.add("active");
      overlay.classList.add("active");
      navToggle.setAttribute("aria-expanded", "true");
      body.style.overflow = "hidden";
    } else {
      // Close menu
      navLinks.classList.remove("active");
      overlay.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
      body.style.overflow = "";
    }
  }

  if (navToggle && navLinks) {
    // Toggle button click
    navToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleMobileNav();
    });

    // Overlay click closes menu
    overlay.addEventListener("click", function () {
      if (navLinks.classList.contains("active")) {
        toggleMobileNav();
      }
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("active")) {
          toggleMobileNav();
        }
      });
    });

    // Close on escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("active")) {
        toggleMobileNav();
      }
    });
  }
});
