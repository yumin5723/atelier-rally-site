// Atelier Chrono — Live Instrument Preview & EN/ZH Language Toggle

(function () {
  const finishLabels = {
    cobalt: { name: "MODERN ATELIER · COBALT", unit: "KM/H" },
    porcelain: { name: "MODERN ATELIER · PORCELAIN", unit: "KM/H" },
    giallo: { name: "MODERN ATELIER · GIALLO", unit: "KM/H" },
    chalk: { name: "FIELD MODULAR · CHALK", unit: "KM/H" },
    obsidian: { name: "FIELD MODULAR · OBSIDIAN", unit: "KM/H" },
    walnut: { name: "CLASSIC GT · WALNUT", unit: "KM/H" }
  };

  // Interactive finish switcher
  const swatchButtons = document.querySelectorAll(".swatch-btn");
  const finishBadge = document.getElementById("active-finish-label");

  swatchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const finish = btn.dataset.finish;
      if (!finish) return;
      document.body.setAttribute("data-finish", finish);
      swatchButtons.forEach((b) => b.classList.toggle("active", b === btn));
      if (finishBadge && finishLabels[finish]) {
        finishBadge.textContent = finishLabels[finish].name;
      }
    });
  });

  // Subtle live demo speedometer oscillation (smooth touring cruise 62–78 km/h)
  const speedValueEl = document.getElementById("demo-speed");
  const needleEl = document.getElementById("demo-needle");
  const gForceEl = document.getElementById("demo-gforce");
  const altEl = document.getElementById("demo-alt");

  if (speedValueEl && needleEl) {
    let startTime = performance.now();
    function tick(now) {
      const t = (now - startTime) / 1000;
      const speed = 68 + Math.sin(t * 0.7) * 9 + Math.sin(t * 1.9) * 2.5;
      const clamped = Math.max(0, Math.min(200, speed));
      speedValueEl.textContent = Math.round(clamped).toString();
      // Map 0..200 km/h across -135deg .. +135deg
      const angle = -135 + (clamped / 200) * 270;
      needleEl.setAttribute("transform", `rotate(${angle.toFixed(1)} 100 100)`);

      if (gForceEl) {
        const g = Math.abs(Math.sin(t * 0.95) * 0.28 + 0.06);
        gForceEl.textContent = `${g.toFixed(2)} G`;
      }
      if (altEl) {
        const alt = 482 + Math.sin(t * 0.35) * 14;
        altEl.textContent = `${Math.round(alt)} M`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // EN / 中文 bilingual switch
  const langToggle = document.getElementById("lang-toggle");
  let currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-en][data-zh]").forEach((el) => {
      el.textContent = lang === "zh" ? el.dataset.zh : el.dataset.en;
    });
    if (langToggle) {
      langToggle.textContent = lang === "zh" ? "EN" : "中文";
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }
})();
