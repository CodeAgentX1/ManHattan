// // //Menu Section JS

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("track");
  const slides = Array.from(track.children);
  const nextBtns = document.querySelectorAll(".next");
  const prevBtns = document.querySelectorAll(".prev");
  const statusLabel = document.querySelector(".nav-status");
  const floatingNav = document.querySelector(".floating-nav");
  const kitchenSection = document.querySelector(".kitchen-section");

  let currentIndex = 0;

  // 1. Karuselni yangilash funksiyasi
  const updateCarousel = () => {
    const width = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentIndex * width}px)`;

    // Statusni yangilash (1 / 3 ko'rinishida)
    if (statusLabel) {
      statusLabel.innerText = `${currentIndex + 1} / ${slides.length}`;
    }
  };

  // 2. Tugmalar bosilganda
  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    });
  });

  prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });
  });

  // 3. Oyna o'zgarganda (Resize) karusel buzilmasligi uchun
  window.addEventListener("resize", updateCarousel);

  // 4. FLOATING NAV QOTIB TURISHI LOGIKASI (Scroll Observer)
  const observerOptions = {
    root: null,
    threshold: 0.1, // Bo'limning 10% ko'rinsa yetarli
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Karusel hududiga kirdi - Navigatsiyani chiqarish
        floatingNav.classList.add("visible");
      } else {
        // Karusel hududidan chiqdi - Navigatsiyani yashirish
        floatingNav.classList.remove("visible");
      }
    });
  }, observerOptions);

  observer.observe(kitchenSection);
});

// ========================================
// MANHATTAN - MAIN JAVASCRIPT FILE
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initBookingButton();
  initNavLinkScroll();
  initSmoothScroll();
  initHeaderScrollEffect();
  initLazyLoadImages();
  initEventTabs();
});

// ========================================
// 1. MOBILE MENU TOGGLE
// ========================================
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuToggle || !navMenu) return;

  // Toggle menu on hamburger click
  menuToggle.addEventListener("click", function (e) {
    e.preventDefault();
    toggleMenu();
  });

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    const isClickInsideNav =
      navMenu.contains(e.target) || menuToggle.contains(e.target);
    if (!isClickInsideNav && navMenu.classList.contains("active")) {
      closeMenu();
    }
  });

  // Close menu on escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
      closeMenu();
    }
  });
}

function toggleMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!menuToggle || !navMenu) return;

  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");

  // Update ARIA
  const expanded = navMenu.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", String(expanded));
}

function closeMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!menuToggle || !navMenu) return;

  menuToggle.classList.remove("active");
  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

// ========================================
// 2. BOOKING BUTTON INTERACTION
// ========================================
function initBookingButton() {
  const bookingBtn = document.querySelector(".btn-booking");

  if (!bookingBtn) return;

  bookingBtn.addEventListener("click", function () {
    showBookingModal();
  });

  // Add hover ripple effect
  bookingBtn.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-2px)";
  });

  bookingBtn.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)";
  });
}

function showBookingModal() {
  // Simple alert for now - can be replaced with modal
  alert("Бронирование столика откроется в ближайшее время!");
  console.log("Booking modal triggered");
}

// ========================================
// 3. ACTIVE NAV LINK ON SCROLL
// ========================================
function initNavLinkScroll() {
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", function () {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");

      if (href && href.startsWith("#")) {
        const section = document.querySelector(href);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        }
      }
    });
  });
}

// ========================================
// 4. SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        closeMenu(); // Close mobile menu if open
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// ========================================
// 5. ADD SCROLL EFFECT TO HEADER
// ========================================
function initHeaderScrollEffect() {
  const header = document.querySelector(".header");
  if (!header) return;

  let lastScrollTop = 0;

  window.addEventListener("scroll", function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
}

// ========================================
// 6. UTILITY: DEBOUNCE FUNCTION
// ========================================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ========================================
// 7. LAZY LOAD IMAGES
// ========================================
function initLazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    images.forEach((img) => {
      img.src = img.dataset.src;
    });
  }
}

// ========================================
// 8. ANALYTICS & LOGGING
// ========================================
console.log(
  "%c✨ ManHattan Website Loaded ✨",
  "color: #d4a574; font-size: 16px; font-weight: bold;",
);
console.log(
  "%cDesigned with ❤️ for Premium Experience",
  "color: #d4a574; font-size: 12px;",
);

//Hero section JS
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      // Tugmalarni almashtirish
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Kontentni almashtirish
      contents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === target) {
          content.classList.add("active");
        }
      });
    });
  });
});

//ManHattan Cards JS
document.querySelectorAll(".js-expand").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const card = this.closest(".manhattan-card");

    // Klasni qo'shish yoki olib tashlash
    card.classList.toggle("is-expanded");

    // Tugma matnini o'zgartirish
    if (card.classList.contains("is-expanded")) {
      this.textContent = "СВЕРНУТЬ"; // Yashirish
    } else {
      this.textContent = "ПОДРОБНЕЕ"; // Batafsil
    }
  });
});

//Texrayder JS
document.querySelectorAll(".accordion-item__header").forEach((header) => {
  header.addEventListener("click", () => {
    const parent = header.parentElement;
    const isActive = parent.classList.contains("is-active");

    // Hammasini yopish
    document.querySelectorAll(".accordion-item").forEach((item) => {
      item.classList.remove("is-active");
    });

    // Agar yopiq bo'lsa ochish
    if (!isActive) {
      parent.classList.add("is-active");
    }
  });
});

//Content Section JS
// Oddiy lekin effektli scroll animatsiyasi
const observerOptions = {
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".price-card, .benefits-list li").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all 0.6s ease-out";
  observer.observe(el);
});

//Back top JS
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.getElementById("backToTop");
  const progressPath = document.querySelector(".progress-circle path");
  const pathLength = progressPath.getTotalLength();

  // Progress bar tayyorgarligi
  progressPath.style.transition = "none";
  progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
  progressPath.style.strokeDashoffset = pathLength;
  progressPath.getBoundingClientRect();
  progressPath.style.transition = "stroke-dashoffset 10ms linear";

  const updateProgress = () => {
    const scroll = window.pageYOffset;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pathLength - (scroll * pathLength) / height;
    progressPath.style.strokeDashoffset = progress;

    // Tugmani ko'rsatish/yashirish
    if (scroll > 300) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  };

  // Yuqoriga chiqish mantiqi
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener("scroll", updateProgress);
});

// ===================================
// LOADING SPINNER LOGIC
// ===================================

const loadingOverlay = document.getElementById("loadingOverlay");

// Sahifa yuklanganda loading-ni yashirish
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingOverlay.classList.add("hidden");
  }, 600);
});

// Sahifalar o'rtasida o'tishda loading ko'rsatish
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");

  // Agar link bo'lsa va sahifaga o'tish bo'lsa
  if (link && link.getAttribute("href")) {
    const href = link.getAttribute("href");

    // Barcha pages/ linklarida loading ko'rsatish
    if (
      href &&
      href.includes("./pages/") &&
      !href.startsWith("#") &&
      !href.includes("javascript:")
    ) {
      // Loading-ni ko'rsatish
      loadingOverlay.classList.remove("hidden");
    }

    // Index.html linklarida ham (home sahifasi)
    if (href === "index.html" || href === "/") {
      loadingOverlay.classList.remove("hidden");
    }
  }
});

// Brauzer orqaga/oldinga borayotganda loading ko'rsatish
window.addEventListener("beforeunload", () => {
  if (loadingOverlay) {
    loadingOverlay.classList.remove("hidden");
  }
});
