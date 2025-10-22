// Dashboard Page JavaScript

// Sample data for social media platforms
const socialPlatforms = [
  {
    id: "youtube",
    name: "YouTube",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
      <polygon points="9.75,15.02 15.5,11.75 9.75,8.48"/>
    </svg>`,
    colorClass: "youtube",
    dailyTime: 0, // in minutes
    totalTime: 0,
    isActive: false,
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>`,
    colorClass: "facebook",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>`,
    colorClass: "instagram",
    dailyTime: 0,
    totalTime: 0,
    isActive: true,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>`,
    colorClass: "whatsapp",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  {
    id: "twitter",
    name: "Twitter",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>`,
    colorClass: "twitter",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M9 12a4 4 0 1 0 4 4V9a5 5 0 0 0 5-5"/>
    </svg>`,
    colorClass: "tiktok",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
];

// Sample chart data
const chartData = {
  labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  datasets: [
    {
      label: "Horas",
      data: [4.5, 6.2, 3.8, 5.1, 7.3, 8.9, 6.7],
      backgroundColor: "#8b5cf6",
      borderColor: "#8b5cf6",
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    },
  ],
};

// Initialize the dashboard
document.addEventListener("DOMContentLoaded", function () {
  // Check authentication
  checkAuthentication();

  // Initialize components
  initializeStats();
  initializePlatforms();
  initializeChart();
  initializeEventListeners();
});

// Authentication check
function checkAuthentication() {

}

// Initialize stats
function initializeStats() {
  const totalDailyTime = socialPlatforms.reduce(
    (sum, platform) => sum + platform.dailyTime,
    0,
  );
  const totalAccumulatedTime = socialPlatforms.reduce(
    (sum, platform) => sum + platform.totalTime,
    0,
  );

  document.getElementById("dailyTime").textContent = formatTime(totalDailyTime);
  document.getElementById("totalTime").textContent =
    formatTime(totalAccumulatedTime);
}

// Initialize platforms grid
function initializePlatforms() {
  const platformsGrid = document.getElementById("platformsGrid");
  platformsGrid.innerHTML = "";

  socialPlatforms.forEach((platform) => {
    const platformCard = createPlatformCard(platform);
    platformsGrid.appendChild(platformCard);
  });
}

// Create platform card
function createPlatformCard(platform) {
  const card = document.createElement("div");
  card.className = "platform-card";
  card.onclick = () => navigateToPlatform(platform.id);

  card.innerHTML = `
    <div class="platform-header">
      <div class="platform-info">
        <div class="platform-icon ${platform.colorClass}-bg">
          <div class="${platform.colorClass}-text">
            ${platform.icon}
          </div>
        </div>
        <div class="platform-details">
          <h3>${platform.name}</h3>
          <p>${platform.isActive ? "Activo" : "Inactivo"}</p>
        </div>
      </div>
      ${platform.isActive ? '<div class="platform-badge">En uso</div>' : ""}
    </div>
    <div class="platform-stats">
      <div class="stat-row">
        <span class="stat-label">Hoy:</span>
        <span class="stat-value-small">${formatTime(platform.dailyTime)}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Total:</span>
        <span class="stat-value-small">${formatTime(platform.totalTime)}</span>
      </div>
    </div>
  `;

  return card;
}

// Initialize chart
function initializeChart() {
  const ctx = document.getElementById("weeklyChart").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: chartData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "#1a1a24",
          titleColor: "#fafafa",
          bodyColor: "#fafafa",
          borderColor: "#333340",
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            label: function (context) {
              return `${context.parsed.y} horas`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: "#a6a6a6",
            font: {
              size: 12,
            },
          },
          border: {
            display: false,
          },
        },
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(166, 166, 166, 0.1)",
            drawBorder: false,
          },
          ticks: {
            color: "#a6a6a6",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value + "h";
            },
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        bar: {
          borderRadius: 8,
        },
      },
    },
  });
}

// Initialize event listeners
function initializeEventListeners() {
  const logoutButton = document.getElementById("logoutBtn");
  if (logoutButton) {
    logoutButton.addEventListener("click", handleLogout);
  }

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      // Any modal close logic here
    }
  });

  // Auto-refresh data every 30 segundos
  setInterval(updatePlatformData, 30000);
}

// Handle logout
function handleLogout() {
  // Clear authentication data
  localStorage.removeItem("auth_token");
  localStorage.removeItem("user_email");
  localStorage.removeItem("user_name");

  // Show logout message
  showNotification("Has cerrado sesión correctamente", "success");

  // Redirect to login after a short delay
  setTimeout(() => {
    window.location.href = "/login";
  }, 1000);
}

// Navigate to platform detail
function navigateToPlatform(platformId) {
  window.location.href = `/platform-detail?platform=${platformId}`;
}
// Update platform data (simulate real-time updates)
function updatePlatformData() {
  // In a real app, this would fetch fresh data from an API
  socialPlatforms.forEach((platform) => {
    if (platform.isActive) {
      platform.dailyTime += Math.floor(Math.random() * 3); // Add 0-2 minutes
      platform.totalTime += Math.floor(Math.random() * 3);
    }
  });

  // Update the display
  initializeStats();
  initializePlatforms();
}

// Utility function to format time
function formatTime(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

// Show notification
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification");
  existingNotifications.forEach((notification) => notification.remove());

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    font-weight: 500;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    animation: slideIn 0.3s ease-out;
    max-width: 400px;
  `;

  // Set colors based on type
  switch (type) {
    case "success":
      notification.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
      notification.style.border = "1px solid #10b981";
      notification.style.color = "#10b981";
      break;
    case "error":
      notification.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
      notification.style.border = "1px solid #ef4444";
      notification.style.color = "#ef4444";
      break;
    default:
      notification.style.backgroundColor = "rgba(139, 92, 246, 0.1)";
      notification.style.border = "1px solid #8b5cf6";
      notification.style.color = "#8b5cf6";
  }

  notification.textContent = message;
  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOut 0.3s ease-out";
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }, 3000);
}

// Add notification animations
function addNotificationStyles() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Initialize notification styles
document.addEventListener("DOMContentLoaded", addNotificationStyles);

// Handle visibility change (pause/resume tracking when tab is not visible)
document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    console.log("Dashboard hidden - pausing tracking");
  } else {
    console.log("Dashboard visible - resuming tracking");
    // Refresh data when user returns to tab
    updatePlatformData();
  }
});

// Performance optimization: Intersection Observer for animations
function initializeIntersectionObserver() {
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

  // Observe all cards
  document
    .querySelectorAll(".platform-card, .stat-card, .chart-card")
    .forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(card);
    });
}

// Initialize intersection observer after DOM load
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(initializeIntersectionObserver, 100);
});
