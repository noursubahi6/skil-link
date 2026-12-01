import { useEffect } from "react";
import "./App.css";
import AppRoute from "./route/AppRoute";
import { useThemeStore } from "./store/useThemeStore";

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    if (typeof initTheme === "function") {
      initTheme();
    }
  }, [initTheme]);

    return (
    <div
      dir="rtl"
      className="min-h-screen"
      style={{
        backgroundColor: "var(--bg-neutral)",
        color: "var(--text-primary)",
      }}
    >
      <AppRoute />
    </div>
  );
}

