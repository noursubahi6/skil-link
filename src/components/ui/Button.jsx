import { Link } from "react-router-dom";

function Button({
  children,
  type = "button",
  to,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-[var(--primary)] rounded-[3px] text-white hover:bg-[var(--bg-hover)] transition-colors cursor-pointer",
    secondary:
      "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] hover:bg-[var(--border-color)] transition-colors cursor-pointer",
    outline:
      "bg-transparent text-[var(--text-primary)] border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer",
    filter:
      "bg-[var(--bg-secondary)] rounded-[3px] text-[var(--text-primary)] border border-[var(--border-color)] hover:bg-[var(--border-color)] transition-colors cursor-pointer",
    filterActive:
      "bg-[var(--accent)] rounded-[3px] text-white border border-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer",
    dark: "bg-[var(--dark-deep)] rounded-[6px] text-white border border-[var(--dark-deep)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer",
    transparent:
      "bg-transparent rounded-[3px] text-[var(--text)] font-bold text-[12px] transition-all duration-300 hover:text-[var(--primary)] transition-colors cursor-pointer",
  };

  const sizes = {
    sm: "h-[36px] px-4 py-1.5 text-xs gap-1.5",
    md: "h-[44px] px-[24px] py-[10px] text-sm gap-[10px]",
    lg: "h-[52px] px-8 py-3 text-base gap-3",
  };

  return (
    <>
      {to ? (
        <Link
          to={to}
          className={`inline-flex items-center justify-center ${variants[variant]} ${sizes[size]} ${className}`}
          {...props}
        >
          {children}
        </Link>
      ) : (
        <button
          className={`inline-flex items-center justify-center ${variants[variant]} ${sizes[size]} ${className}`}
          {...props}
          type={type}
        >
          {children}
        </button>
      )}
    </>
  );
}

export default Button;