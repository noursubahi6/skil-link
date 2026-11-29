import { create } from "zustand";
import { persist } from "zustand/middleware";

const applyDarkModeToDocument = (isDarkMode) => {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const themeName = isDarkMode ? "dark" : "light";

  root.setAttribute("data-theme", themeName);
  root.style.colorScheme = themeName;

  if (isDarkMode) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
};

export const useThemeStore = create(
  persist(
    (set, get) => ({
      isDarkMode: false,

      toggleDarkMode: () =>
        set((state) => {
          const nextValue = !state.isDarkMode;
          applyDarkModeToDocument(nextValue);
          return { isDarkMode: nextValue };
        }),

      initTheme: () => {
        applyDarkModeToDocument(Boolean(get().isDarkMode));
      },
    }),
    {
      name: "theme-storage",
      onRehydrateStorage: () => (state) => {
        applyDarkModeToDocument(Boolean(state?.isDarkMode));
      },
    }
  )
);