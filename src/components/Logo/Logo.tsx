import { Link } from "react-router-dom";
import fullLogo from "../../assets/logos/logo.svg";
import compactLogo from "../../assets/logos/logo-compact.svg";
import "./Logo.css";

type LogoProps = {
  variant?: "full" | "compact";
};

export default function Logo({ variant = "full" }: LogoProps) {
  return (
    <Link to="/" className={`logo logo--${variant}`}>
      <img
        src={variant === "compact" ? compactLogo : fullLogo}
        alt="Kodel – Home"
      />
    </Link>
  );
}
