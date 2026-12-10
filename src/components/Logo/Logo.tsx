import { Link } from "react-router-dom";
import compactLogo from "../../assets/logos/logo-compact.svg";
import "./Logo.css";

type LogoProps = {
  variant?: "full" | "compact";
};

export default function Logo({ variant = "full" }: LogoProps) {
  return (
    <Link to="/" className={`logo logo--${variant}`} aria-label="Kodel – Home">
      {variant === "compact" ? (
        <img src={compactLogo} alt="" />
      ) : (
        <span aria-hidden="true">//kodel</span>
      )}
    </Link>
  );
}
