function HeroStats({ items }) {
  const defaultStats = [
    {
      value: "+4,800",
      label: "ساعة معرفية تم تبادلها",
      valueColor: "text-primary-blue",
    },
    {
      value: "1,250",
      label: "مهارة وخبرة معتمدة",
      valueColor: "text-accent-orange",
    },
    {
      value: "0 ل.س",
      label: "تكلفة مالية تماماً",
      valueColor: "text-text-primary",
    },
  ];

  const statsList = items || defaultStats;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-[568px] pt-xs">
      {statsList.map((stat, index) => (
        <div
          key={index}
          className="bg-surface-elevated rounded-[12px] p-[12px] min-h-[80px] flex flex-col items-center justify-center gap-[4px] text-center shadow-[0_1px_2px_rgba(0,0,0,0.08)] border border-border-subtle/50"
        >
          <div
            className={`font-sans text-xl sm:text-2xl font-extrabold leading-tight ${stat.valueColor}`}
          >
            {stat.value}
          </div>
          <div className="font-sans font-medium text-[12px] leading-[18px] text-text-secondary">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default HeroStats;