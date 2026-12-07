(function () {
  try {
    var saved = localStorage.getItem("aiknots_theme");
    var theme = saved === "dark" ? "dark" : "light";
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
