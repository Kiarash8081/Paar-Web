(function () {
  try {
    var stored = localStorage.getItem("liftx-theme") || "system";
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var dark = stored === "dark" || (stored === "system" && prefersDark);
    var root = document.documentElement;
    if (dark) root.classList.add("dark");
    root.style.colorScheme = dark ? "dark" : "light";

    var locale = localStorage.getItem("liftx-locale");
    if (locale === "fa" || locale === "en" || locale === "ar" || locale === "zh") {
      root.lang = locale;
      root.dir = locale === "fa" || locale === "ar" ? "rtl" : "ltr";
    }
  } catch (error) {
    /* تنظیمات پیش‌فرض بدون دسترسی به حافظه محلی اعمال می‌شود. */
  }
})();
