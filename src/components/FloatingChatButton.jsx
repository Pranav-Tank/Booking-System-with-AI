import { Link } from "react-router-dom";

export default function FloatingChatButton() {
  return (
    <Link
      to="/chat"
      className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-xl text-white shadow-soft transition hover:-translate-y-1"
      aria-label="Open chat assistant"
    >
      💬
    </Link>
  );
}
