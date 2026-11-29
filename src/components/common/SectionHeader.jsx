function SectionHeader({
  badge,
  badgeIcon: BadgeIcon,
  badgeVariant = "text", // "pill" للهيرو | "text" لباقي الأقسام
  title,
  highlightedTitle,
  description,
  align = "center", // "right" | "center"
  size = "section", // "hero" | "section"
  className = "",
  children,
}) {
  const isRight = align === "right";
  const isHero = size === "hero";

  return (
    <div
      className={`flex flex-col ${
        isRight ? "items-start text-right" : "items-center text-center"
      } gap-md ${className}`.trim()}
    >
      {/* الشارة العلوية */}
      {badge && (
        <>
          {badgeVariant === "pill" ? (
            <div className="inline-flex items-center gap-sm bg-surface-elevated border border-border-subtle px-md py-xs rounded-full shadow-xs">
              {BadgeIcon && (
                <BadgeIcon className="w-4 h-4 text-primary-blue shrink-0" />
              )}
              <span className="font-sans text-xs sm:text-sm font-semibold text-text-primary">
                {badge}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-xs font-sans text-xs sm:text-sm font-bold text-accent-orange">
              {BadgeIcon && <BadgeIcon className="w-4 h-4 shrink-0" />}
              {badge}
            </span>
          )}
        </>
      )}

      {/* العنوان الرئيسي بخط Firjar (font-heading) ووزن Bold 700 */}
      {isHero ? (
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight m-0">
          {title}
          {highlightedTitle && (
            <span className="block text-golden-yellow mt-xs">
              {highlightedTitle}
            </span>
          )}
        </h1>
      ) : (
        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-snug m-0">
          {title}
          {highlightedTitle && (
            <span className="block text-golden-yellow mt-xs">
              {highlightedTitle}
            </span>
          )}
        </h2>
      )}

      {/* الوصف: خط Cairo (font-sans)، وزن 400 (font-normal)، حجم 18px، ارتفاع سطر 100% (leading-none)، لون #4B4E6D (text-text-secondary) */}
      {description && (
        <p
          className={`font-sans text-[18px] font-normal  tracking-normal text-text-secondary m-0 ${
            isRight ? "max-w-[668px]" : "max-w-3xl"
          }`}
        >
          {description}
        </p>
      )}

      {/* منطقة الأزرار */}
      {children && (
        <div
          className={`flex flex-wrap items-center gap-md mt-sm ${
            isRight ? "justify-start" : "justify-center"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default SectionHeader;