import { motion } from "framer-motion";
import SectionHeader from "../../../../components/common/SectionHeader";

function HoursBankHeader() {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        width: "100%",
        maxWidth: "100%",
        marginBottom: "var(--space-2xl)",
      }}
    >
      <SectionHeader
        align="center"
        size="section"
        badgeVariant="text"
        title="كيف يعمل «بنك الساعات» دون مضاربات مالية؟"
        description="أسسنا المنصة على مبدأ المساواة الزمنية: ساعة من وقتك في تعليم أي مهارة تعادل بالضبط ساعة من وقت خبير آخر. لا نعتمد المعايير الرأسمالية المجهدة، بل نحتفي بالقيمة الإنسانية المتبادلة."
      />
    </motion.div>
  );
}

export default HoursBankHeader;