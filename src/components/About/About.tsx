import { ArrowUpRight } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section
      id="about"
      className={styles.about}
      aria-labelledby="about-heading"
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>About Kodel</p>
          <h2 id="about-heading">
            I’m <em>Annika Eldøy.</em>
          </h2>

          <p>
            I run Kodel, a small design and frontend development studio on the
            island of Stord, off Norway’s west coast.
          </p>
          <p>
            After years in customer service, I still like to start with a
            conversation. What are people trying to do? Where do they get stuck?
            And what could I make a little easier?
          </p>

          <div className={styles.links}>
            <a href="https://www.linkedin.com/in/annika-eld%C3%B8y-6ba352198/">
              LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="https://github.com/annikaeld">
              GitHub <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <img
          className={styles.portrait}
          src="/images/about/annika-eldoy.webp"
          alt="Halftone portrait of Annika Eldøy in plum, coral and aqua"
          width={760}
          height={1140}
          loading="lazy"
        />
      </div>
    </section>
  );
}
