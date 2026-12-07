import { createSlice } from "@reduxjs/toolkit";

const THEME_STORAGE_KEY = "aiknots_theme";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function applyThemeToDocument(theme) {
  if (typeof document === "undefined") return;
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const initialState = {
  mobileMenuOpen: false,
  openNavDropdown: null,
  toast: null,
  theme: getInitialTheme(),
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = Boolean(action.payload);
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setOpenNavDropdown(state, action) {
      state.openNavDropdown = action.payload;
    },
    showToast(state, action) {
      const { type = "info", message } = action.payload || {};
      if (!message) return;
      state.toast = {
        id: Date.now(),
        type,
        message,
      };
    },
    clearToast(state) {
      state.toast = null;
    },
    setTheme(state, action) {
      state.theme = action.payload === "dark" ? "dark" : "light";
      applyThemeToDocument(state.theme);
    },
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyThemeToDocument(state.theme);
    },
  },
});

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  setOpenNavDropdown,
  showToast,
  clearToast,
  setTheme,
  toggleTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
