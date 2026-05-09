import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-20 text-center">
      <h1 className="text-display text-4xl font-semibold text-[var(--text)]">
        Page not found
      </h1>
      <p className="text-[var(--muted)]">
        The page you are looking for does not exist. Head back to the homepage.
      </p>
      <Link to="/" className="btn-accent rounded-full px-5 py-2 text-sm font-semibold">
        Go to Home
      </Link>
    </section>
  );
}
