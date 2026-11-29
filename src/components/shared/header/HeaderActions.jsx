import { useState } from "react";
import Button from "../../ui/Button";

export default function HeaderActions({ onNavigate, fullWidth = false }) {
  const [hoveredAction, setHoveredAction] = useState(null);
  const [pressedAction, setPressedAction] = useState(null);

  const getButtonStyle = (key, bgColor) => {
    const isHovered = hoveredAction === key;
    const isPressed = pressedAction === key;

    return {
      backgroundColor: bgColor,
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
      <Button
        to="/login"
        size="md"
        onClick={onNavigate}
        onMouseEnter={() => setHoveredAction("login")}
        onMouseLeave={() => {
          setHoveredAction(null);
          setPressedAction(null);
        }}
        onMouseDown={() => setPressedAction("login")}
        onMouseUp={() => setPressedAction(null)}
        className={`whitespace-nowrap ${fullWidth ? "flex-1" : ""}`}
        style={getButtonStyle("login", "var(--golden-yellow)")}
      >
        تسجيل الدخول
      </Button>

      <Button
        to="/register"
        size="md"
        onClick={onNavigate}
        onMouseEnter={() => setHoveredAction("register")}
        onMouseLeave={() => {
          setHoveredAction(null);
          setPressedAction(null);
        }}
        onMouseDown={() => setPressedAction("register")}
        onMouseUp={() => setPressedAction(null)}
        className={`whitespace-nowrap ${fullWidth ? "flex-1" : ""}`}
        style={getButtonStyle("register", "var(--accent-orange)")}
      >
        إنشاء حساب
      </Button>
    </div>
  );
}