/* ==========================================================================
   Yatheesh Kumar — Interactive Portfolio Script
   ========================================================================== */

(function () {
  "use strict";

  // 1. Theme Persistence (Dark by default)
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
  }

  function updateThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    themeBtn.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      if (next === "dark") {
        root.removeAttribute("data-theme");
      } else {
        root.setAttribute("data-theme", "light");
      }
      localStorage.setItem("portfolio-theme", next);
      updateThemeIcon();
    });
  }

  // 2. Navbar scroll shadow & Active Section Highlight
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Mobile Drawer Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
    });
    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  // 4. Typing Role Animation in Hero
  const roleTarget = document.getElementById("typingRole");
  const roles = [
    "Frontend Lead · React.js & TypeScript",
    "AirForce ProHM+ & L&T IoT Engineer",
    "Full-Stack MERN & Python/Django Developer",
    "Real-Time Telemetry, WebSockets & WebRTC"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tickRole() {
    if (!roleTarget) return;
    const phrase = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      roleTarget.textContent = phrase.slice(0, charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(tickRole, 1900);
        return;
      }
      setTimeout(tickRole, 45);
    } else {
      charIdx--;
      roleTarget.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickRole, 350);
        return;
      }
      setTimeout(tickRole, 24);
    }
  }
  tickRole();

  // 5. Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // 6. Skills Filter
  const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-category]");
  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-skill-filter");
      skillFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      skillCards.forEach((card) => {
        const cat = card.getAttribute("data-skill-category");
        card.classList.toggle("hidden-card", target !== "all" && cat !== target);
      });
    });
  });

  // 7. Projects Filter
  const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("[data-project-category]");
  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-project-filter");
      projectFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-project-category") || "").split(" ");
        card.classList.toggle("hidden-card", target !== "all" && !cats.includes(target));
      });
    });
  });

  // 8. Project Case Study Modal Data
  const caseStudies = {
    prohm: {
      badge: "Defense & Aviation Telemetry · 2024 – Present",
      title: "ProHM+ — Aircraft Health Monitoring & Flight Telemetry Analytics",
      company: "Radome Technologies and Services Pvt Ltd · Frontend Lead",
      image: "images/project-prohm.jpg",
      overview:
        "Enterprise Indian Air Force aircraft health monitoring and flight telemetry platform tracking fleet sorties, flight hours, fuel consumption, and operational parameter diagnostics with dynamic date-range filtering.",
      architecture: [
        "Led frontend development across Engine, APU, Airframe, Sortie, Statistical, and FOQA analytics modules.",
        "Built Uni-Sortie and Multi-Sortie telemetry comparison views with Bivariate and Multivariate Highcharts visualizations.",
        "Architected scalable React.js + TypeScript component libraries using Material UI, Tailwind CSS, and Styled Components.",
        "Integrated RESTful APIs with Axios, Redux Toolkit, and Context API alongside Python/Django & MongoDB backend teams.",
        "Coordinated task allocation, peer code reviews, and end-to-end debugging across cross-functional teams."
      ],
      stack: [
        "React.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Context API",
        "Axios", "Highcharts", "Material UI", "Tailwind CSS", "Styled Components",
        "Python", "Django", "Django REST Framework", "MongoDB"
      ]
    },
    ltiot: {
      badge: "Industrial IoT & Smart Manufacturing · 2025",
      title: "L&T — Industrial IoT & OEE Manufacturing Monitoring Platform",
      company: "Radome Technologies and Services Pvt Ltd · Frontend Developer",
      image: "images/project-lt-iot.jpg",
      overview:
        "Real-time manufacturing telemetry and Overall Equipment Effectiveness (OEE) monitoring platform engineered for L&T industrial press stages, curing cycles, and PLC machine health diagnostics.",
      architecture: [
        "Implemented live PLC machine telemetry monitoring over WebSockets and RESTful APIs.",
        "Engineered interactive dashboards displaying machine states, cycle times, production stages, runtime losses, alerts, and OEE metrics.",
        "Built sensor & manufacturing analytics views with historical and shift-wise filtering.",
        "Implemented automated OEE and sensor report generation with one-click PDF and structured table export."
      ],
      stack: [
        "React.js", "TypeScript", "WebSockets", "RESTful APIs",
        "Highcharts", "Material UI", "Dashboard Development", "PDF / Table Export"
      ]
    },
    ray: {
      badge: "Enterprise Operations & Asset Suite · 2023 – 2024",
      title: "RAY-QHSE & RAY ASSETS — Warehouse, Attendance & Dashboard Management",
      company: "Sang Solutions (Kannur, Kerala) · Frontend Developer",
      image: "images/project-sang-ray.jpg",
      overview:
        "Comprehensive enterprise operations suite built over 1 year at Sang Solutions covering Warehouse Management, Executive Dashboard Management, Employee Attendance Management, and Asset Tracking.",
      architecture: [
        "Built responsive React.js modules using Material UI (MUI), SASS/SCSS, Bootstrap, HTML5, and CSS3.",
        "Developed RAY-QHSE and RAY ASSETS interactive dashboards, operational reports, and asset lifecycle tracking views.",
        "Implemented Chart.js analytics visualizations for warehouse inventory throughput, attendance logs, and compliance KPIs.",
        "Created reusable UI component libraries and integrated enterprise RESTful APIs."
      ],
      stack: [
        "React.js", "Material UI (MUI)", "Chart.js", "SASS/SCSS",
        "Bootstrap", "HTML5", "CSS3", "RESTful APIs"
      ]
    },
    hospital: {
      badge: "Telemedicine & Healthcare · 2023",
      title: "Hospital Management & Online Doctor Consultation Platform",
      company: "Brototype (Bangalore) · Full Stack Developer",
      image: "images/project-hospital.jpg",
      overview:
        "Full-stack healthcare & telemedicine web application enabling patients to book appointments, consult doctors via live browser video calls, chat in real time, and manage clinical records under role-based portals.",
      architecture: [
        "Built real-time 1-on-1 doctor-patient online video consultations using WebRTC, WebSockets, and Socket.IO.",
        "Engineered separate Admin, Doctor, and Patient workflows protected by JWT Authentication and Role-Based Access Control (RBAC).",
        "Structured the Node.js & Express.js backend using clean MVC architecture and MongoDB schemas.",
        "Styled a fast, accessible responsive UI with React.js and Tailwind CSS, including Figma-aligned design flows and email/OTP notifications."
      ],
      stack: [
        "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB",
        "WebRTC", "Socket.IO", "WebSockets", "JWT Auth", "RBAC", "MVC Architecture", "Figma"
      ]
    },
    ecommerce: {
      badge: "Full-Stack E-Commerce Platform · 2022 – 2023",
      title: "Fashion & Dress Selling E-Commerce Platform",
      company: "Brototype (Bangalore) · Full Stack Developer",
      image: "images/project-ecommerce.jpg",
      overview:
        "Production-grade full-stack dress selling e-commerce platform with rich storefront filtering, cart & checkout, dual payment gateways, cloud media storage, and full admin inventory & order management.",
      architecture: [
        "Developed responsive React.js + Tailwind CSS storefront and admin dashboard from Figma designs.",
        "Integrated dual online payment processing with Stripe and Razorpay, plus order confirmation via Nodemailer.",
        "Implemented multi-image product uploads using Multer and Cloudinary CDN optimization.",
        "Built RESTful APIs in Node.js & Express.js following MVC architecture with MongoDB, JWT Authentication, RBAC, and cloud deployment on AWS / Vercel / Netlify."
      ],
      stack: [
        "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB",
        "Stripe", "Razorpay", "Multer", "Cloudinary", "AWS",
        "JWT Auth", "RBAC", "MVC", "Vercel", "Netlify"
      ]
    }
  };

  const projectModal = document.getElementById("projectModal");
  const projectModalBody = document.getElementById("projectModalBody");
  const resumeModal = document.getElementById("resumeModal");

  document.querySelectorAll("[data-case-study]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-case-study");
      const data = caseStudies[key];
      if (!data || !projectModal || !projectModalBody) return;

      projectModalBody.innerHTML = `
        <span class="section-eyebrow" style="margin-bottom: 10px;">${data.badge}</span>
        <h2 style="font-family: var(--font-display); font-size: 1.65rem; line-height: 1.25; margin-bottom: 6px;">${data.title}</h2>
        <p style="color: var(--accent-cyan); font-family: var(--font-mono); font-size: 0.84rem; margin-bottom: 12px;">${data.company}</p>
        <img src="${data.image}" alt="${data.title}" class="modal-cover" />
        <p style="color: var(--text-secondary); margin-bottom: 18px;">${data.overview}</p>
        <h4 style="font-family: var(--font-display); margin-bottom: 10px;">Key Engineering Highlights</h4>
        <ul class="timeline-bullets" style="margin-bottom: 20px;">
          ${data.architecture.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <h4 style="font-family: var(--font-display); margin-bottom: 10px;">Technology Stack</h4>
        <div class="tech-pill-row">
          ${data.stack.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
        </div>
      `;
      projectModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (resumeModal) {
        resumeModal.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  function closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  // 9. Year in Footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
