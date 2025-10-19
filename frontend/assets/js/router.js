(function () {
  const routes = {
    "": "pages/home.html",
    "home": "pages/home.html",
    "about": "pages/about.html",
    "services": "pages/services.html",
    "contact": "pages/contact.html",
    "team": "pages/team.html",
    "testimonials": "pages/testimonials.html"
  };

  const headerEl = document.getElementById('header');
  const viewEl = document.getElementById('view');
  const footerEl = document.getElementById('footer');
  const spinner = document.getElementById('route-spinner');

  async function fetchText(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status + " fetching " + url);
    return await res.text();
  }

  async function loadPartials() {
    if (!headerEl.dataset.loaded) {
      try {
        headerEl.innerHTML = await fetchText('partials/header.html');
        headerEl.dataset.loaded = "1";
      } catch (e) { console.warn("Header load failed:", e); }
    }
    if (!footerEl.dataset.loaded) {
      try {
        footerEl.innerHTML = await fetchText('partials/footer.html');
        footerEl.dataset.loaded = "1";
      } catch (e) { console.warn("Footer load failed:", e); }
    }
  }

  function routeFromHash() {
    const h = window.location.hash || "#/home";
    const m = h.match(/^#\/(.*)$/);
    const key = (m && m[1] || "").toLowerCase();
    return key;
  }

  function setActiveLink(key) {
    const links = document.querySelectorAll('[data-route]');
    links.forEach(a => {
      const r = (a.getAttribute('data-route')||"").toLowerCase();
      if (r === key || (key==="" && r==="home")) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  async function navigate() {
    spinner && spinner.classList.add('active');
    await loadPartials();

    const key = routeFromHash();
    const page = routes[key] || "pages/not-found.html";
    try {
      const html = await fetchText(page);
      viewEl.innerHTML = html;
      setActiveLink(key);
      window.scrollTo(0,0);
      // Re-init vendor libs if present
      if (window.WOW) { new WOW().init(); }
      if (window.jQuery && jQuery.fn.owlCarousel) {
        // If templates expect a carousel init in main.js, leave it to main.js
      }
    } catch (e) {
      console.error("Navigation error:", e);
      viewEl.innerHTML = "<section class='container py-5'><h1>Error</h1><p>Failed to load page.</p></section>";
    } finally {
      setTimeout(() => spinner && spinner.classList.remove('active'), 150);
    }
  }

  window.addEventListener('hashchange', navigate);
  window.addEventListener('DOMContentLoaded', navigate);
})();