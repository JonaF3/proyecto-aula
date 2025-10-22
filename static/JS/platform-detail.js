// Platform Detail Page JavaScript

// Platform data definitions
const platformsData = {
  youtube: {
    id: "youtube",
    name: "YouTube",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
      <polygon points="9.75,15.02 15.5,11.75 9.75,8.48"/>
    </svg>`,
    colorClass: "youtube",
    category: "Video streaming",
    description:
      "Plataforma de videos más popular del mundo con contenido educativo y entretenimiento.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  facebook: {
    id: "facebook",
    name: "Facebook",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>`,
    colorClass: "facebook",
    category: "Red social",
    description: "Red social para conectar con amigos, familia y comunidades.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>`,
    colorClass: "instagram",
    category: "Red social visual",
    description: "Plataforma visual para compartir fotos, videos y stories.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  whatsapp: {
    id: "whatsapp",
    name: "WhatsApp",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>`,
    colorClass: "whatsapp",
    category: "Mensajería",
    description: "Aplicación de mensajería instantánea y llamadas.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  twitter: {
    id: "twitter",
    name: "Twitter",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>`,
    colorClass: "twitter",
    category: "Red social",
    description: "Plataforma de microblogging y noticias en tiempo real.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M9 12a4 4 0 1 0 4 4V9a5 5 0 0 0 5-5"/>
    </svg>`,
    colorClass: "tiktok",
    category: "Video streaming",
    description: "Plataforma de videos cortos y contenido viral.",
    dailyTime: 0,
    totalTime: 0,
    isActive: false,
  },
};

// Chart data
const weeklyData = {
  labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  datasets: [
    {
      label: "Tiempo real",
      data: [1.2, 2.1, 0.8, 1.9, 2.5, 3.2, 2.1],
      borderColor: "#8b5cf6",
      backgroundColor: "rgba(139, 92, 246, 0.1)",
      borderWidth: 3,
      fill: false,
      tension: 0.4,
      pointBackgroundColor: "#8b5cf6",
      pointBorderColor: "#8b5cf6",
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
    {
      label: "Promedio",
      data: [1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8],
      borderColor: "#a6a6a6",
      backgroundColor: "rgba(166, 166, 166, 0.1)",
      borderWidth: 2,
      borderDash: [5, 5],
      fill: false,
      pointRadius: 0,
      pointHoverRadius: 0,
    },
  ],
};

const hourlyData = {
  labels: [
    "06:00",
    "08:00",
    "10:00",
    "12:00",
    "14:00",
    "16:00",
    "18:00",
    "20:00",
    "22:00",
    "24:00",
  ],
  datasets: [
    {
      label: "Minutos",
      data: [0, 5, 15, 25, 20, 35, 45, 30, 20, 10],
      backgroundColor: "#8b5cf6",
      borderColor: "#8b5cf6",
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    },
  ],
};

// Recent activity data
const recentActivity = [
  {
    time: "18:30 - 19:15",
    date: "Hoy",
    duration: "45m",
  },
  {
    time: "16:00 - 16:30",
    date: "Hoy",
    duration: "30m",
  },
  {
    time: "20:15 - 21:45",
    date: "Ayer",
    duration: "1h 30m",
  },
  {
    time: "15:30 - 16:00",
    date: "Ayer",
    duration: "30m",
  },
  {
    time: "19:00 - 20:30",
    date: "2 días atrás",
    duration: "1h 30m",
  },
];

let currentPlatform = null;
let weeklyChart = null;
let hourlyChart = null;

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  // Check authentication


  //checkAuthentication(); ------------ Cuando se habilite el index descomentar


  // Get platform from URL
  const urlParams = new URLSearchParams(window.location.search);
  const platformId = urlParams.get("platform") || "youtube";

  // Load platform data
  loadPlatformData(platformId);


  // Initialize components
  initializeCharts();
  initializeEventListeners();
  populateRecentActivity();
});

// Authentication check

//**********DESCOMENTAR ESTA PARTE CUANDO SE AGREGE EL INDEX.HTL */


//function checkAuthentication() {
 // const authToken = localStorage.getItem("auth_token");
  //if (!authToken) {
    //window.location.href = "/login";
    //return;
  //}
//}

// Load platform data
function loadPlatformData(platformId) {
  

    console.log("Cargando plataforma:", platformId);
  currentPlatform = platformsData[platformId];
  console.log("Datos encontrados:", currentPlatform);

  if (!currentPlatform) {
    // Redirect to dashboard if platform not found
    window.location.href = "/dashboard";
    return;
  }

  // Update page elements
  updatePlatformInfo();
  updateStats();
  updateInsights();
  updateChartData();
}

// Update platform information
function updatePlatformInfo() {
  const platformIcon = document.getElementById("platformIcon");
  const platformName = document.getElementById("platformName");
  const platformCategory = document.getElementById("platformCategory");
  const platformDescription = document.getElementById("platformDescription");
  const chartPlatformName = document.getElementById("chartPlatformName");
  const activeStatus = document.getElementById("activeStatus");

  // Set platform icon with colors
  platformIcon.innerHTML = `<div class="${currentPlatform.colorClass}-text">${currentPlatform.icon}</div>`;
  platformIcon.className = `platform-logo ${currentPlatform.colorClass}-bg`;

  // Set text content
  platformName.textContent = currentPlatform.name;
  platformCategory.textContent = currentPlatform.category;
  platformDescription.textContent = currentPlatform.description;
  chartPlatformName.textContent = currentPlatform.name;

  // Show active status if platform is active
  if (currentPlatform.isActive) {
    activeStatus.classList.remove("hidden");
  } else {
    activeStatus.classList.add("hidden");
  }

  // Update page title
  document.title = `${currentPlatform.name} - SocialTime`;
}

// Update statistics
function updateStats() {
  const dailyTime = document.getElementById("dailyTime");
  const totalTime = document.getElementById("totalTime");
  const averageTime = document.getElementById("averageTime");

  dailyTime.textContent = formatTime(currentPlatform.dailyTime);
  totalTime.textContent = formatTime(currentPlatform.totalTime);

  // Calculate average (total time / 30 days)
  const avgDaily = Math.round(currentPlatform.totalTime / 30);
  averageTime.textContent = formatTime(avgDaily);
}

// Update insights
function updateInsights() {
  const peakHour = document.getElementById("peakHour");
  const mostActiveDay = document.getElementById("mostActiveDay");
  const weeklyTrend = document.getElementById("weeklyTrend");
  const avgSession = document.getElementById("avgSession");

  // Generate insights based on platform
  const insights = generateInsights(currentPlatform);

  peakHour.textContent = insights.peakHour;
  mostActiveDay.textContent = insights.mostActiveDay;
  weeklyTrend.textContent = insights.weeklyTrend;
  avgSession.textContent = insights.avgSession;
}

// Generate insights based on platform data
function generateInsights(platform) {
  const insights = {
    youtube: {
      peakHour: "6:00 PM - 8:00 PM",
      mostActiveDay: "Sábado",
      weeklyTrend: "Aumento del 15%",
      avgSession: "25 minutos",
    },
    facebook: {
      peakHour: "7:00 AM - 9:00 AM",
      mostActiveDay: "Domingo",
      weeklyTrend: "Estable",
      avgSession: "12 minutos",
    },
    instagram: {
      peakHour: "8:00 PM - 10:00 PM",
      mostActiveDay: "Viernes",
      weeklyTrend: "Aumento del 8%",
      avgSession: "18 minutos",
    },
    whatsapp: {
      peakHour: "9:00 AM - 11:00 AM",
      mostActiveDay: "Lunes",
      weeklyTrend: "Disminución del 5%",
      avgSession: "5 minutos",
    },
    twitter: {
      peakHour: "12:00 PM - 2:00 PM",
      mostActiveDay: "Miércoles",
      weeklyTrend: "Aumento del 20%",
      avgSession: "8 minutos",
    },
    tiktok: {
      peakHour: "9:00 PM - 11:00 PM",
      mostActiveDay: "Sábado",
      weeklyTrend: "Aumento del 25%",
      avgSession: "35 minutos",
    },
  };

  return insights[platform.id] || insights.youtube;
}

// Update chart data based on platform
function updateChartData() {
  if (!currentPlatform) return;

  // Update chart colors to match platform
  const platformColor = getPlatformColor(currentPlatform.colorClass);

  // Update weekly chart
  weeklyData.datasets[0].borderColor = platformColor;
  weeklyData.datasets[0].backgroundColor = platformColor + "20";
  weeklyData.datasets[0].pointBackgroundColor = platformColor;
  weeklyData.datasets[0].pointBorderColor = platformColor;

  // Update hourly chart
  hourlyData.datasets[0].backgroundColor = platformColor;
  hourlyData.datasets[0].borderColor = platformColor;

  // Refresh charts if they exist
  if (weeklyChart) {
    weeklyChart.data = weeklyData;
    weeklyChart.update();
  }

  if (hourlyChart) {
    hourlyChart.data = hourlyData;
    hourlyChart.update();
  }
}

// Get platform color
function getPlatformColor(colorClass) {
  const colors = {
    youtube: "#ff0000",
    facebook: "#1877f2",
    instagram: "#e4405f",
    whatsapp: "#25d366",
    twitter: "#1da1f2",
    tiktok: "#ff0050",
  };

  return colors[colorClass] || "#8b5cf6";
}

// Initialize charts
function initializeCharts() {
  initializeWeeklyChart();
  initializeHourlyChart();
}

// Initialize weekly trend chart
function initializeWeeklyChart() {
  const ctx = document.getElementById("weeklyTrendChart").getContext("2d");

  weeklyChart = new Chart(ctx, {
    type: "line",
    data: weeklyData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
          labels: {
            color: "#fafafa",
            font: {
              size: 12,
            },
            usePointStyle: true,
            padding: 20,
          },
        },
        tooltip: {
          backgroundColor: "#1a1a24",
          titleColor: "#fafafa",
          bodyColor: "#fafafa",
          borderColor: "#333340",
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function (context) {
              return `${context.dataset.label}: ${context.parsed.y} horas`;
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
        point: {
          hoverRadius: 8,
        },
      },
    },
  });
}

// Initialize hourly pattern chart
function initializeHourlyChart() {
  const ctx = document.getElementById("hourlyPatternChart").getContext("2d");

  hourlyChart = new Chart(ctx, {
    type: "bar",
    data: hourlyData,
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
              return `${context.parsed.y} minutos`;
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
              return value + "m";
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

// Populate recent activity
function populateRecentActivity() {
  const activityList = document.getElementById("activityList");
  activityList.innerHTML = "";

  recentActivity.forEach((activity) => {
    const activityItem = document.createElement("div");
    activityItem.className = "activity-item";

    activityItem.innerHTML = `
      <div class="activity-info">
        <div class="activity-time">${activity.time}</div>
        <div class="activity-date">${activity.date}</div>
      </div>
      <div class="activity-duration">${activity.duration}</div>
    `;

    activityList.appendChild(activityItem);
  });
}

// Initialize event listeners
function initializeEventListeners() {
  // Back button
  document.getElementById("backBtn").addEventListener("click", function () {
    window.location.href = "/dashboard";
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      window.location.href = "/dashboard";
    }
  });

  // Handle browser back button
  window.addEventListener("popstate", function () {
    window.location.href = "/dashboard";
  });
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

// Handle visibility change
document.addEventListener("visibilitychange", function () {
  if (!document.hidden && currentPlatform) {
    // Refresh data when user returns to tab
    console.log("Platform detail page visible - refreshing data");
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
    .querySelectorAll(
      ".stat-card, .chart-card, .info-card, .insights-card, .activity-card",
    )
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
