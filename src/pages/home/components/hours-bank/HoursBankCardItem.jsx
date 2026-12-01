import { motion } from "framer-motion";
import Card from "../../../../components/ui/Card";
import Eyebrow from "../../../../components/ui/Eyebrow";
import Button from "../../../../components/ui/Button";

function HoursBankCardItem({
  icon,
  iconVariant = "blue",
  title,
  description,
  footerText,
  footerColor = "var(--primary-blue)",
  ctaLabel,
  ctaTo,
  index = 0,
}) {
  return (
    <motion.div
      className="h-full flex min-w-0"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Card
        size="lg"
        variant="neutral"
        icon={icon}
        iconVariant={iconVariant}
        interactive
        className="w-full h-full justify-between"
        style={{
          padding: "var(--card-padding)",
          backgroundColor: "var(--bg-neutral)",
          borderColor: "var(--border-subtle)",
          boxShadow: "0 6px 20px rgba(23, 43, 77, 0.12)",
        }}
      >
        <div
          className="flex flex-col"
          style={{ gap: "var(--space-sm)" }}
        >
          <h3
            className="font-bold text-base sm:text-lg m-0"
            style={{ color: "var(--ink-black)" }}
          >
            {title}
          </h3>
          <p
            className="text-xs sm:text-sm leading-relaxed m-0"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2"
          style={{
            marginTop: "var(--space-lg)",
            paddingTop: "var(--space-xs)",
          }}
        >
          <Eyebrow color={footerColor} className="px-0 py-0">
            {footerText}
          </Eyebrow>

          {ctaLabel && ctaTo && (
            <Button
              to={ctaTo}
              size="sm"
              style={{
                backgroundColor: "var(--primary-blue)",
                color: "#FFFFFF",
              }}
            >
              {ctaLabel}
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export default HoursBankCardItem;