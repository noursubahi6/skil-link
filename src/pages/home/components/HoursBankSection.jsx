import HoursBankHeader from "./hours-bank/HoursBankHeader";
import HoursBankCardsGrid from "./hours-bank/HoursBankCardsGrid";

function HoursBankSection() {
  return (
    <section
      id="hours-bank"
      aria-label="بنك الساعات"
      dir="rtl"
      style={{
        width: "100%",
        backgroundColor: "var(--surface-elevated)",
        paddingBlock: "var(--section-padding-y)",
      }}
    >
      <div className="skillink-container" style={{ width: "100%" }}>
        <HoursBankHeader />
        <HoursBankCardsGrid />
      </div>
    </section>
  );
}

export default HoursBankSection;