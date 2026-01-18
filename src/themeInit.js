const STORAGE_KEY = "theme";

function getSystemTheme() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const theme = saved === "light" || saved === "dark" ? saved : getSystemTheme();
  document.documentElement.dataset.theme = theme;
}
