import { useState } from "react";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { label: "الرئيسية", to: "/" },
  { label: "كيف يعمل؟", to: "/how-it-works" },
  { label: "استكشاف المهارات", to: "/skills" },
  { label: "بنك الساعات", to: "/hours-bank" },
  { label: "المواسم والمجموعات", to: "/seasons" },
  { label: "العضوية والباقات", to: "/membership" },
];

export default function HeaderNav() {
  const [hoveredPath, setHoveredPath] = useState(null);
  const [pressedPath, setPressedPath] = useState(null);

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="hidden lg:flex items-center"
      style={{ gap: "var(--space-lg)" }}
    >
      {NAV_ITEMS.map((item) => {
        const isHovered = hoveredPath === item.to;
        const isPressed = pressedPath === item.to;

        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onMouseEnter={() => setHoveredPath(item.to)}
            onMouseLeave={() => setHoveredPath(null)}
            onMouseDown={() => setPressedPath(item.to)}
            className="relative whitespace-nowrap text-sm"
            style={({ isActive }) => {
              const highlighted = isActive || isHovered || isPressed;
              return {
                color: highlighted
                  ? "var(--primary-blue)"
                  : "var(--text-secondary)",
                fontWeight: isActive ? 700 : isHovered ? 600 : 500,
                paddingBlock: "var(--space-xs)",
                transform: isPressed ? "scale(0.985)" : "scale(1)",
                transition:
                  "color 250ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              };
            }}
          >
            {({ isActive }) => {
              const showUnderline = isActive || isPressed;
              return (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 left-0 rounded-full origin-right"
                    style={{
                      bottom: 0,
                      height: "calc(var(--space-xs) * 0.5)",
                      marginTop: "var(--space-xs)",
                      backgroundColor: "var(--primary-blue)",
                      opacity: showUnderline ? 1 : 0,
                      transform: showUnderline ? "scaleX(1)" : "scaleX(0)",
                      transition:
                        "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out",
                    }}
                  />
                </>
              );
            }}
          </NavLink>
        );
      })}
    </nav>
  );
}