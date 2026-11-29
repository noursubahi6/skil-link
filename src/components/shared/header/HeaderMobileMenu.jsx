import { useState } from "react";
import { NavLink } from "react-router-dom";
import HeaderActions from "./HeaderActions";

const MOBILE_NAV_ITEMS = [
  { label: "الرئيسية", to: "/" },
  { label: "كيف يعمل؟", to: "/how-it-works" },
  { label: "استكشاف المهارات", to: "/skills" },
  { label: "بنك الساعات", to: "/hours-bank" },
  { label: "المواسم والمجموعات", to: "/seasons" },
  { label: "العضوية والباقات", to: "/membership" },
];

export default function HeaderMobileMenu({ isOpen, onClose }) {
  const [hoveredPath, setHoveredPath] = useState(null);
  const [pressedPath, setPressedPath] = useState(null);

  if (!isOpen) return null;

  return (
    <div
      className="lg:hidden"
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <div
        className="skillink-container flex flex-col"
        style={{
          paddingBlock: "var(--space-md)",
          gap: "var(--space-sm)",
        }}
      >
        <nav
          aria-label="تنقل الجوال"
          className="flex flex-col"
          style={{ gap: "var(--space-xs)" }}
        >
          {MOBILE_NAV_ITEMS.map((item) => {
            const isHovered = hoveredPath === item.to;
            const isPressed = pressedPath === item.to;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={onClose}
                onMouseEnter={() => setHoveredPath(item.to)}
                onMouseLeave={() => {
                  setHoveredPath(null);
                  setPressedPath(null);
                }}
                onMouseDown={() => setPressedPath(item.to)}
                onMouseUp={() => setPressedPath(null)}
                className="relative rounded-lg text-sm"
                style={({ isActive }) => {
                  const highlighted = isActive || isHovered || isPressed;
                  return {
                    color: highlighted
                      ? "var(--primary-blue)"
                      : "var(--text-secondary)",
                    backgroundColor: isActive
                      ? "var(--bg-neutral)"
                      : isHovered
                      ? "var(--surface)"
                      : "transparent",
                    fontWeight: isActive ? 700 : isHovered ? 600 : 500,
                    paddingInline: "var(--space-md)",
                    paddingBlock: "var(--space-sm)",
                    transform: isPressed ? "scale(0.99)" : "scale(1)",
                    transition:
                      "color 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                  };
                }}
              >
                {({ isActive }) => {
                  const showUnderline = isActive || isHovered;
                  return (
                    <span className="relative inline-block">
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="block rounded-full origin-right"
                        style={{
                          height: "2px",
                          marginTop: "var(--space-xs)",
                          backgroundColor: "var(--primary-blue)",
                          opacity: showUnderline ? 1 : 0,
                          transform: showUnderline ? "scaleX(1)" : "scaleX(0)",
                          transition:
                            "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease-out",
                        }}
                      />
                    </span>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        <div
          style={{
            paddingTop: "var(--space-sm)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <HeaderActions onNavigate={onClose} fullWidth />
        </div>
      </div>
    </div>
  );
}