import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import "./CTA.css";

type CTAVariant =
  | "primary"
  | "soft-primary"
  | "secondary"
  | "ghost"
  | "graphic"
  | "text-link";

type CTAProps = {
  to: string;
  children: ReactNode;
  variant?: CTAVariant;
};

export default function CTA({ to, children, variant = "secondary" }: CTAProps) {
  const Icon = variant === "graphic" ? ArrowUpRight : ArrowRight;

  return (
    <Link to={to} className={`cta cta--${variant}`}>
      <span className="cta__label">{children}</span>

      <span className="cta__icon" aria-hidden="true">
        <Icon size={variant === "graphic" ? 24 : 16} />
      </span>
    </Link>
  );
}
