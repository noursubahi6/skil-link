import { Globe, ArrowLeft, Hourglass } from "lucide-react";
import SectionHeader from "../../../components/common/SectionHeader";
import Button from "../../../components/ui/Button";
import HeroStats from "./HeroStats";

function HeroSection({ visualSlot }) {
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
              <Button
                to="/register"
                size="lg"
                className="bg-accent-orange-80 hover:bg-accent-orange shadow-sm"
              >
                <span>ابدأ التبادل الآن مجاناً</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>

              <Button
                to="/how-it-works"
                size="lg"
                className="bg-primary-blue-80 hover:bg-primary-blue shadow-sm"
              >
                <Hourglass className="w-4 h-4" />
                <span>كيف يعمل بنك الساعات؟</span>
              </Button>
            </SectionHeader>

            {/* مكون بطاقات الإحصائيات */}
            <HeroStats />
          </div>

          {/* العمود الأيسر: مكان بطاقة التبادل التفاعلية */}
          <div className="lg:col-span-5">{visualSlot}</div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;