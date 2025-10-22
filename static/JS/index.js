// Index Page JavaScript

// Check if user is already authenticated on page load
document.addEventListener("DOMContentLoaded", function () {
  // Check localStorage for auth token
  const authToken = localStorage.getItem("auth_token");
  if (authToken) {
    // User is authenticated, redirect to dashboard
    window.location.href = "/dashboard";
  }
});

// Navigation functions
function navigateToLogin() {
  window.location.href = "/login";
}

function navigateToRegister() {
  window.location.href = "/registro";
}

// Add smooth scrolling for better user experience
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add animation to feature cards on scroll
function animateOnScroll() {
  const cards = document.querySelectorAll(".feature-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    {
      threshold: 0.1,
    },
  );

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
  });
}

// Initialize animations when DOM is loaded
document.addEventListener("DOMContentLoaded", animateOnScroll);
