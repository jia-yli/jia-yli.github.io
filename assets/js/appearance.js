// Apply the saved appearance before the first paint. A storage preference is optional.
(function () {
  const root = document.documentElement;
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem("theme");
  } catch (_) {}
  function apply() {
    const dark = preference === "dark" || (preference !== "light" && scheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.querySelector(".theme-switch");
    if (button) button.setAttribute("aria-pressed", String(dark));
  }
  apply();
  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".theme-switch");
    if (!button) return;
    apply();
    button.addEventListener("click", function () {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      apply();
      try {
        localStorage.setItem("theme", preference);
      } catch (_) {}
    });
  });
  if (scheme.addEventListener) scheme.addEventListener("change", apply);
})();
