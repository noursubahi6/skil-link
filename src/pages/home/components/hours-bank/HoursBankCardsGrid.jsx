import { Scale, Ban, ShieldCheck } from "lucide-react";
import HoursBankCardItem from "./HoursBankCardItem";

const HOURS_BANK_CARDS = [
  {
    id: "equal-time",
    icon: Scale,
    iconVariant: "blue",
    title: "ساعة تعليم = ساعة تعلم",
    description:
      "المهارات متساوية في القيمة الجوهرية. ساعة يقضيها حرفي في تدريب الخياطة أو النجارة تعادل ساعة يقضيها مستشار مالي أو مبرمج سحابي.",
    footerText: "تحدي تحقيق توازن عادل ✓",
    footerColor: "var(--primary-blue)",
  },
  {
    id: "zero-speculation",
    icon: Ban,
    iconVariant: "orange",
    title: "صفر مضاربات وأعباء",
    description:
      "تحرر تماماً من عوائق السيولة وحسابات الدفع الإلكتروني المعقدة. لا أحد يطلب منك بطاقة ائتمانية؛ رصيدك يُبنى فقط مما تشاركه من شغف ومعرفة مع رفاق المجتمع.",
    footerText: "اكتفاء ذاتي تشاركي ✓",
    footerColor: "var(--accent-orange)",
  },
  {
    id: "escrow-guarantee",
    icon: ShieldCheck,
    iconVariant: "yellow",
    title: "توثيق وضمان معتمد",
    description:
      "كل اتفاقية تبادل تحظى بحماية تلقائية: يُحجز الرصيد في حساب وسيط (Escrow) ولا يُحرر في دفتر الحسابات إلا بعد مصادقة كلا الطرفين وتقييم تجربة الاستفادة.",
    footerText: "حفظ حقوق الجميع ✓",
    footerColor: "var(--ink-black)",
  },
];

function HoursBankCardsGrid() {
  return (
    <div
      className="w-full grid grid-cols-1 md:grid-cols-3 items-stretch"
      style={{ gap: "var(--space-lg)" }}
    >
      {HOURS_BANK_CARDS.map((card, index) => (
        <HoursBankCardItem
          key={card.id}
          icon={card.icon}                 
          iconVariant={card.iconVariant}
          title={card.title}
          description={card.description}
          footerText={card.footerText}
          footerColor={card.footerColor}
          index={index}
        />
      ))}
      
    </div>
  );
}

export default HoursBankCardsGrid;
