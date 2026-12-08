(() => {
  const STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;
  const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

  function getEffectiveTheme() {
    const saved = root.dataset.theme;
    if (saved === "light" || saved === "dark") return saved;
    return mediaQuery.matches ? "light" : "dark";
  }

  function updateToggleButton(btn) {
    if (!btn) return;
    const current = getEffectiveTheme();
    const next = current === "dark" ? "light" : "dark";
    btn.textContent = `Theme: ${current}`;
    btn.setAttribute("aria-label", `Switch to ${next} theme`);
    btn.setAttribute("aria-pressed", String(current === "light"));
  }

  function applyStoredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        root.dataset.theme = saved;
      }
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  applyStoredTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    updateToggleButton(btn);

    btn.addEventListener("click", () => {
      const next = getEffectiveTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage restrictions
      }
      updateToggleButton(btn);
    });

    mediaQuery.addEventListener("change", () => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          delete root.dataset.theme;
        }
      } catch (_) {
        // Ignore storage restrictions
      }
      updateToggleButton(btn);
    });
  });
})();
