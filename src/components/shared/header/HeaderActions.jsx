import { useEffect, useState } from "react";
import Button from "../../ui/Button";

export default function HeaderActions({ onNavigate, fullWidth = false }) {
  const [hoveredAction, setHoveredAction] = useState(null);
  const [activeAction, setActiveAction] = useState(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("[data-header-actions]")) {
        setActiveAction(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  const getButtonStyle = (key, idleBgColor, activeBgColor) => {
    const isHovered = hoveredAction === key;
    const isSelected = activeAction === key;

    return {
      backgroundColor: isSelected ? activeBgColor : idleBgColor,
      boxShadow: isHovered
        ? "0 var(--space-sm) var(--space-md) rgba(0, 0, 0, 0.14)"
        : "0 var(--space-xs) var(--space-sm) rgba(0, 0, 0, 0.06)",
      transform: isSelected
        ? "translateY(-1px) scale(0.985)"
        : isHovered
        ? "translateY(-3px) scale(1)"
        : "translateY(0px) scale(1)",
      transition:
        "background-color 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 250ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms cubic-bezier(0.22, 1, 0.36, 1)",
    };
  };

  return (
    <div
      data-header-actions="true"
      className={`items-center shrink-0 ${
        fullWidth ? "flex sm:hidden" : "hidden sm:flex"
      }`}
      style={{ gap: "var(--space-md)" }}
    >
      <Button
        to="/login"
        size="sm"
        onClick={(e) => {
          setActiveAction("login");
          onNavigate?.(e);
        }}
        onMouseEnter={() => setHoveredAction("login")}
        onMouseLeave={() => setHoveredAction(null)}
        className={`whitespace-nowrap ${fullWidth ? "flex-1" : ""}`}
        style={getButtonStyle(
          "login",
          "var(--golden-yellow-80, #FFC629CC)",
          "var(--golden-yellow, #FFC629)"
        )}
      >
        تسجيل الدخول
      </Button>

      <Button
        to="/register"
        size="sm"
        onClick={(e) => {
          setActiveAction("register");
          onNavigate?.(e);
        }}
        onMouseEnter={() => setHoveredAction("register")}
        onMouseLeave={() => setHoveredAction(null)}
        className={`whitespace-nowrap ${fullWidth ? "flex-1" : ""}`}
        style={getButtonStyle(
          "register",
          "var(--accent-orange-80, #FF653FCC)",
          "var(--accent-orange, #FF653F)"
        )}
      >
        إنشاء حساب
      </Button>
    </div>
  );
}