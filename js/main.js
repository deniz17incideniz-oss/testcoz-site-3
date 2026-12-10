/* TestÇöz genel arayüz davranışları. Sayfa ve test verileri data/ altında tutulur. */
(function () {
  function initMobileMenu() {
    const button = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileMenu");
    if (!button || !menu) return;

    button.setAttribute("aria-controls", "mobileMenu");
    document.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open"); button.setAttribute("aria-expanded", "false"); button.focus();
      }
    });
    menu.addEventListener("click", function(event) {
      if(event.target.closest("a")) { menu.classList.remove("open"); button.setAttribute("aria-expanded", "false"); }
    });
    button.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (event) {
      if (!button.contains(event.target) && !menu.contains(event.target)) {
        menu.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth <= 1050 || !menu.classList.contains("open")) return;
      const focusWasInMenu = menu.contains(document.activeElement);
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      if (focusWasInMenu) {
        const firstDesktopLink = document.querySelector(".main-nav a");
        if (firstDesktopLink) firstDesktopLink.focus({ preventScroll: true });
      }
    });
  }

  function highlightActiveNav() {
    function normalizePath(path) {
      return path.endsWith("/") ? path + "index.html" : path;
    }
    const page = normalizePath(window.location.pathname);
    document.querySelectorAll(".main-nav, .mobile-nav").forEach(function (nav) {
      const links = Array.from(nav.querySelectorAll("a[href]"));
      const targets = links.map(function (link) { return new URL(link.getAttribute("href"), window.location.href); });
      const isSamePage = function (target) { return target.origin === window.location.origin && normalizePath(target.pathname) === page; };
      const hasCurrentSection = Boolean(window.location.hash) && targets.some(function (target) {
        return isSamePage(target) && target.hash === window.location.hash;
      });
      links.forEach(function (link, index) {
        const target = targets[index];
        const active = isSamePage(target) && (hasCurrentSection ? target.hash === window.location.hash : !target.hash);
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", target.hash ? "location" : "page");
        else link.removeAttribute("aria-current");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    highlightActiveNav();
    window.addEventListener("hashchange", highlightActiveNav);
  });
})();
