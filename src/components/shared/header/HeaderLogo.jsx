import { Link } from "react-router-dom";
import skillinkLogo from "../../../assets/Logo.svg";

export default function HeaderLogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="العودة إلى الصفحة الرئيسية - SKILLINK"
      className="inline-flex shrink-0 items-center focus:outline-none"
    >
      <img
        src={skillinkLogo}
        alt="شعار منصة مهارة بمهارة SKILLINK"
        className="w-auto object-contain"
        style={{ height: "var(--spacing-3xl)" }}
      />
    </Link>
  );
}