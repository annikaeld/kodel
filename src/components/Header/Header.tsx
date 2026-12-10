import Logo from "../Logo/Logo";
import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <Logo />

      <nav aria-label="Main navigation">
        <ul className="site-nav">
          <li>
            <a href="/#work">Work</a>
          </li>
          <li>
            <a href="/#about">About</a>
          </li>
          <li>
            <a href="/#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
