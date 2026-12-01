import {
  BadgeCheck,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  History,
} from "lucide-react";

function HeroSwapCard({
  statusText = "جلسة تبادل جارية الآن",
  badgeText = "عقد تبادل موثّق",
  personA = {
    name: "ريم القحطاني",
    role: "مدربة لغة إنجليزية وأكاديمية",
    offer: "تقدم: ساعتان محادثة مكثفة",
    initials: "ر ق",
    avatar: "",
  },
  personB = {
    name: "سامر الراوي",
    role: "مصمم علامات تجارية وواجهات",
    offer: "يقدم: تصميم شعار احترافي",
    initials: "س ر",
    avatar: "",
  },
  exchange = {
    skillA: "تدريس الإنجليزية",
    duration: "2 ساعات",
    skillB: "تصميم الهوية",
  },
  guaranteeText = "الضمان: الساعات معلقة في بنك الساعات حتى إتمام الطرفين للاتفاق",
}) {
  return (
    <div className="w-full min-w-[300px] sm:min-w-[420px] max-w-[495px] mx-auto">
      {/* البطاقة الرئيسية */}
      <div className="w-full bg-surface-elevated rounded-[16px] p-4 sm:p-[24px] flex flex-col gap-[16px] shadow-[0_10px_30px_rgba(55,48,170,0.08)] border border-border-subtle">
        {/* 1. شريط الحالة العلوي */}
        <div className="flex items-center justify-between gap-2 min-h-[38px]">
          <div className="inline-flex items-center gap-2 shrink-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
            </span>
            <span className="font-sans text-xs sm:text-[13px] font-medium text-text-secondary whitespace-nowrap">
              {statusText}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-surface border border-border-subtle px-3 py-1 rounded-full shrink-0">
            <BadgeCheck className="w-4 h-4 text-golden-yellow shrink-0" />
            <span className="font-sans text-xs font-semibold text-text-primary whitespace-nowrap">
              {badgeText}
            </span>
          </div>
        </div>

        {/* 2. الطرف الأول (Person A) */}
        <div className="bg-surface rounded-[12px] p-3 sm:p-[16px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {personA.avatar ? (
              <img
                src={personA.avatar}
                alt={personA.name}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-surface-elevated shadow-xs shrink-0"
              />
            ) : (
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary-blue text-white font-sans font-bold text-sm flex items-center justify-center border-2 border-surface-elevated shadow-xs shrink-0">
                {personA.initials}
              </div>
            )}

            <div className="flex flex-col text-right">
              <div className="inline-flex items-center gap-1">
                <span className="font-sans text-sm sm:text-base font-bold text-text-primary whitespace-nowrap">
                  {personA.name}
                </span>
                <BadgeCheck className="w-[18px] h-[18px] fill-primary-blue text-white shrink-0" />
              </div>
              <span className="font-sans text-xs sm:text-[13px] font-normal leading-snug text-text-secondary">
                {personA.role}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center justify-center bg-secondary-blue text-white font-sans text-[11px] font-semibold rounded-[4px] py-[4px] px-[8px] whitespace-nowrap shrink-0">
            {personA.offer}
          </span>
        </div>

        {/* 3. شريط مؤشر التبادل الأوسط */}
        <div className="bg-surface rounded-[8px] min-h-[40px] px-3 sm:px-[16px] py-1.5 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-text-primary whitespace-nowrap">
            <ArrowUpRight className="w-4 h-4 text-primary-blue shrink-0" />
            <span>{exchange.skillA}</span>
          </div>

          <div className="inline-flex items-center gap-1 bg-golden-yellow text-text-primary font-sans text-xs font-bold px-3 py-1 rounded-full shadow-2xs whitespace-nowrap shrink-0">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{exchange.duration}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-text-primary whitespace-nowrap">
            <span>{exchange.skillB}</span>
            <ArrowDownLeft className="w-4 h-4 text-accent-orange shrink-0" />
          </div>
        </div>

        {/* 4. الطرف الثاني (Person B) */}
        <div className="bg-surface rounded-[12px] p-3 sm:p-[16px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {personB.avatar ? (
              <img
                src={personB.avatar}
                alt={personB.name}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-surface-elevated shadow-xs shrink-0"
              />
            ) : (
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent-orange text-white font-sans font-bold text-sm flex items-center justify-center border-2 border-surface-elevated shadow-xs shrink-0">
                {personB.initials}
              </div>
            )}

            <div className="flex flex-col text-right">
              <div className="inline-flex items-center gap-1">
                <span className="font-sans text-sm sm:text-base font-bold text-text-primary whitespace-nowrap">
                  {personB.name}
                </span>
                <BadgeCheck className="w-[18px] h-[18px] fill-primary-blue text-white shrink-0" />
              </div>
              <span className="font-sans text-xs sm:text-[13px] font-normal leading-snug text-text-secondary">
                {personB.role}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center justify-center bg-secondary-blue text-text-primary font-sans text-[11px] font-semibold rounded-[4px] py-[4px] px-[8px] whitespace-nowrap shrink-0">
            {personB.offer}
          </span>
        </div>

        {/* 5. شريط الضمان السفلي */}
        <div className="bg-bg-neutral/75 rounded-[8px] p-[12px] min-h-[64px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-right">
            <History className="w-5 h-5 text-primary-blue shrink-0" />
            <p className="font-sans text-xs leading-relaxed text-text-secondary m-0 max-w-[270px]">
              {guaranteeText}
            </p>
          </div>

          <div className="text-center font-sans text-xs font-extrabold text-accent-orange leading-tight whitespace-nowrap shrink-0">
            <span className="block">100%</span>
            <span className="block">مضمون</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSwapCard;