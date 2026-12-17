import CTA from "../components/CTA/CTA";

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>Page not found</h1>
      <CTA to="/#work" variant="graphic">
        Explore projects
      </CTA>
    </main>
  );
}
