function Eyebrow({ children, icon: Icon, color = "var(--primary-deep)", className = "" }) {
  return (
    <span
      style={{ color }}
      className={`
        inline-flex
        items-center
        gap-[8px]
        rounded-full
        py-[4px]
        px-[12px]
        text-[12px]
        leading-[22px]
        font-bold
        tracking-[0.12px]
        ${className}
      `}
    >
      {Icon && (
        <span
          style={{ backgroundColor: color }}
          className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-white shrink-0"
        >
          <Icon className="w-[11px] h-[11px]" strokeWidth={2.5} />
        </span>
      )}
      {children}
    </span>
  );
}

export default Eyebrow;