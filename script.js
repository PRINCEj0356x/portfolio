/* =========================================================
   EDIT_CONFIG: Update your personal details ONCE right here
   ========================================================= */
const SITE_CONFIG = {
  email: "princejha3458@gmail.com",                 // EDIT_EMAIL
  whatsappNumber: "918745061590",                // EDIT_WHATSAPP (Country code + 10 digits, no + or spaces)
  githubUrl: "https://github.com/PRINCEj0356x",  // EDIT_GITHUB
  linkedinUrl: "https://linkedin.com/in/prince-kumar-jha-2b13a337a"  // EDIT_LINKEDIN
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Populate contact & social links from SITE_CONFIG
  const displayEmail = document.getElementById("displayEmail");
  const emailFooterLink = document.getElementById("emailFooterLink");
  const whatsappDirectLink = document.getElementById("whatsappDirectLink");
  const githubLink = document.getElementById("githubLink");
  const linkedinLink = document.getElementById("linkedinLink");
  const currentYear = document.getElementById("currentYear");

  if (displayEmail) displayEmail.textContent = SITE_CONFIG.email;
  if (emailFooterLink) emailFooterLink.href = `mailto:${SITE_CONFIG.email}`;
  if (githubLink) githubLink.href = SITE_CONFIG.githubUrl;
  if (linkedinLink) linkedinLink.href = SITE_CONFIG.linkedinUrl;
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  if (whatsappDirectLink) {
    const defaultMsg = encodeURIComponent("Hi Prince, I saw your portfolio and would like to discuss a web project.");
    whatsappDirectLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${defaultMsg}`;
  }

  // 2. Dark / Light Theme Toggle (saves choice in localStorage)
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // 3. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // 4. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  });

  // 5. Quote Form -> Opens Pre-Filled WhatsApp Message
  const projectForm = document.getElementById("projectForm");
  projectForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const type = document.getElementById("projectType").value;
    const budget = document.getElementById("budgetRange").value;
    const details = document.getElementById("projectDetails").value.trim();

    const message = [
      `Hi Prince, I'd like to discuss a project:`,
      `• Name: ${name}`,
      `• Service: ${type}`,
      `• Budget: ${budget}`,
      `• Details: ${details}`
    ].join("\n");

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // 6. Scroll Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
});