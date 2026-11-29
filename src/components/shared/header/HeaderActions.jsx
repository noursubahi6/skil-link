import { useState } from "react";
import { Link } from "react-router-dom";

export default function HeaderActions({ onNavigate, fullWidth = false }) {
  const [hoveredAction, setHoveredAction] = useState(null);
  const [pressedAction, setPressedAction] = useState(null);

  const getButtonStyle = (key, bgColor) => {
    const isHovered = hoveredAction === key;
    const isPressed = pressedAction === key;

    return {
      backgroundColor: bgColor,
      color: "#FFFFFF",
      paddingInline: "var(--space-lg)",
      paddingBlock: "var(--space-sm)",
      opacity: isPressed ? 0.92 : isHovered ? 0.95 : 1,
      transform: isPressed
        ? "translateY(0px) scale(0.985)"
        : isHovered
        ? "translateY(-1px) scale(1)"
        : "translateY(0px) scale(1)",
      transition:
        "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease-out",
    };
  };

  return (
    <div
      className={`items-center shrink-0 ${
        fullWidth ? "flex sm:hidden" : "hidden sm:flex"
      }`}
      style={{ gap: "var(--space-md)" }}
    >
      <Link
        to="/login"
        onClick={onNavigate}
        onMouseEnter={() => setHoveredAction("login")}
        onMouseLeave={() => {
          setHoveredAction(null);
          setPressedAction(null);
        }}
        onMouseDown={() => setPressedAction("login")}
        onMouseUp={() => setPressedAction(null)}
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ${
          fullWidth ? "flex-1" : ""
        }`}
        style={getButtonStyle("login", "var(--golden-yellow)")}
      >
        تسجيل الدخول
      </Link>

      <Link
        to="/register"
        onClick={onNavigate}
        onMouseEnter={() => setHoveredAction("register")}
        onMouseLeave={() => {
          setHoveredAction(null);
          setPressedAction(null);
        }}
        onMouseDown={() => setPressedAction("register")}
        onMouseUp={() => setPressedAction(null)}
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ${
          fullWidth ? "flex-1" : ""
        }`}
        style={getButtonStyle("register", "var(--accent-orange)")}
      >
        إنشاء حساب
      </Link>
    </div>
  );
}