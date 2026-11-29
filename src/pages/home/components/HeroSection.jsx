import { Globe, ArrowLeft, Hourglass } from "lucide-react";
import SectionHeader from "../../../components/common/SectionHeader";
import Button from "../../../components/ui/Button";

function HeroSection({ visualSlot }) {
  const stats = [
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

  return (
    <section className="py-section-y bg-bg-neutral">
      <div className="skillink-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          {/* العمود الأيمن: الترويسة + الأزرار + الإحصائيات */}
          <div className="lg:col-span-7 flex flex-col gap-xl">
            <SectionHeader
              align="right"
              size="hero"
              badgeVariant="pill"
              badgeIcon={Globe}
              badge="شبكة التبادل المعرفي التكافلي الأولى عربياً"
              title={
                <>
                  علّمني الإنجليزية وأصمّم لك
                  <br />
                  هويتك البصرية..
                </>
              }
              highlightedTitle="تبادل المهارات بلا مال!"
              description="المنصة التشاركية الأولى التي تتيح لك تعلم ومشاركة المعرفة والخدمات الاحترافية دون الحاجة للنقود. كل ساعة تقدمها لتعليم غيرك تُسجّل لك كرصيد في «بنك الساعات» لتنفقها في تعلم أي مهارة ترغب بها بحرية كاملة وتكافؤ إنساني نبيل."
            >
              {/* استدعاء الأزرار الجاهزة بألوان الهوية */}
              <Button
                to="/register"
                size="lg"
                className="bg-accent-orange text-white hover:opacity-90 shadow-sm"
              >
                <span>ابدأ التبادل الآن مجاناً</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>

              <Button
                to="/how-it-works"
                size="lg"
                className="bg-primary-blue text-white hover:opacity-90 shadow-sm"
              >
                <Hourglass className="w-4 h-4" />
                <span>كيف يعمل بنك الساعات؟</span>
              </Button>
            </SectionHeader>

            {/* شريط الإحصائيات السفلي */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md pt-sm">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-surface-elevated border border-border-subtle rounded-xl p-md text-center shadow-xs"
                >
                  <div
                    className={`text-xl sm:text-2xl font-extrabold ${stat.valueColor}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-text-secondary mt-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* العمود الأيسر: مكان بطاقة التبادل التفاعلية */}
          <div className="lg:col-span-5">{visualSlot}</div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;