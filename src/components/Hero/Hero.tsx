import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <p className="hero-eyebrow">Independent design & development</p>

      <h1 id="hero-heading">
        <span>Digital experiences</span>
        <em>with a human touch.</em>
      </h1>

      <div className="hero-intro">
        <p>
          Thoughtful design and frontend development, with people at the heart
          of every decision.
        </p>
      </div>
    </section>
  );
}
