import { useEffect, useState } from "react";
import { ShieldCheck, Scale, Sparkles } from "lucide-react";
import "./index.css";
import Card from "./components/ui/Card";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  return (
    <div
      dir="rtl"
      className="min-h-screen py-10 px-4 sm:px-8 transition-colors duration-200"
      style={{
        backgroundColor: "var(--bg-neutral)",
        color: "var(--text-primary)",
      }}
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* شريط علوي */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold">معاينة الكاردات بأسلوب الـ UI/UX</h1>
            <p
              className="text-sm mt-1"
              style={{ color: "var(--text-secondary)" }}
            >
              أيقونات وشارات بألوان الهوية مع أسطح متناسقة
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-colors"
            style={{
              backgroundColor: "var(--primary-blue)",
              color: "#FFFFFF",
            }}
          >
            {isDark ? "الوضع النهاري" : "الوضع الليلي"}
          </button>
        </div>

        {/* 1. كاردات بأيقونات ملونة مثل المزايا */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            size="lg"
            variant="surface"
            icon={ShieldCheck}
            iconVariant="yellow"
            interactive
          >
            <h2 className="font-bold text-base">توثيق وضمان معتمد</h2>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              كل اتفاقية تبادل تحظى بحماية تلقائية وتوثيق واضح للطرفين.
            </p>
            <span
              className="text-xs font-bold mt-auto pt-2"
              style={{ color: "var(--text-primary)" }}
            >
              حفظ حقوق الجميع ✓
            </span>
          </Card>

          <Card
            size="lg"
            variant="surface"
            icon={Sparkles}
            iconVariant="orange"
            interactive
          >
            <h2 className="font-bold text-base">صفر مضاربات وأعباء</h2>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              تبادل معرفي ومهاري مباشر بدون تعقيدات أو رسوم مرهقة.
            </p>
            <span
              className="text-xs font-bold mt-auto pt-2"
              style={{ color: "var(--accent-orange)" }}
            >
              اكتفاء ذاتي تشاركي ✓
            </span>
          </Card>

          <Card
            size="lg"
            variant="surface"
            icon={Scale}
            iconVariant="blue"
            interactive
          >
            <h2 className="font-bold text-base">ساعة تعليم = ساعة تعلم</h2>
            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              المهارات متساوية في القيمة الجوهرية ضمن مجتمع التبادل.
            </p>
            <span
              className="text-xs font-bold mt-auto pt-2"
              style={{ color: "var(--primary-blue)" }}
            >
              توازن عادل ✓
            </span>
          </Card>
        </div>

        {/* 2. حاوية خطوات وكاردات مرتفعة مثل الصورة الثانية */}
        <Card size="lg" variant="neutral">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: "1",
                title: "سجّل ما تتقنه وما تحتاجه",
                desc: "أضف بطاقة مهاراتك والمهارة المقابلة التي ترغب بتعلمها.",
              },
              {
                num: "2",
                title: "طابق الشريك ووقّع الاتفاق",
                desc: "تواصل مع الشريك وحدد عدد الساعات ومواعيد الجلسات.",
              },
              {
                num: "3",
                title: "أنجز الجلسة وحصّل رصيدك",
                desc: "بعد إتمام اللقاء يُودع رصيد الساعات في محفظتك تلقائياً.",
              },
            ].map((step) => (
              <Card
                key={step.num}
                size="md"
                variant="elevated"
                interactive
                badge={
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: "var(--secondary-blue)",
                      color: "var(--primary-blue)",
                    }}
                  >
                    {step.num}
                  </span>
                }
              >
                <h3 className="font-bold text-sm sm:text-base">{step.title}</h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {step.desc}
                </p>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}