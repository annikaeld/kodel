import { ArrowUp } from "lucide-react";
import Logo from "../Logo/Logo";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Logo variant="compact" />

      <small className={styles.copyright}>
        © {new Date().getFullYear()} Kodel · Annika Eldøy
      </small>

      <a href="#root" className={styles.backToTop}>
        Back to top
        <ArrowUp size={18} aria-hidden="true" />
      </a>
    </footer>
  );
}
