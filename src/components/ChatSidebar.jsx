import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  createSession,
  listSessions,
  subscribeToSessions,
} from "../services/chatStorage.js";

export default function ChatSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const refresh = () => setSessions(listSessions());
    refresh();
    return subscribeToSessions(refresh);
  }, []);

  const handleNewChat = () => {
    const session = createSession();
    navigate(`/chat/${session.id}`);
  };

  if (!isOpen) {
    return (
      <div className="flex h-screen shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-4">
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)] transition-colors"
          title="Open Sidebar"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
          </svg>
        </button>
      </div>
    );
  }

  return (
    <aside className="flex h-screen w-[330px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface-soft)] px-8 py-10 transition-all duration-300">
      {/* Logo + close */}
      <div className="flex items-center justify-between">
        <Link to="/" className="shrink-0">
          <img src="/Logo.jpg" alt="Hair Rap by YOYO" className="h-10" />
        </Link>
        <button
          onClick={() => setIsOpen(false)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)] transition-colors"
          title="Close Sidebar"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
          </svg>
        </button>
      </div>

      {/* New Chat */}
      <button
        type="button"
        onClick={handleNewChat}
        className="mt-12 flex items-center gap-3 px-2 text-left"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M14 2v6h6" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L10 16l-4 1 1-4 9.5-9.5z" />
        </svg>
        <span className="text-[19px] font-semibold text-[var(--text)]">
          New Chat
        </span>
      </button>

      {/* Chat History */}
      <div className="mt-10 flex-1 overflow-y-auto">
        <p className="mb-5 text-[16px] text-[var(--muted)]">Chat History</p>

        {sessions.length === 0 ? (
          <div className="rounded-[10px] bg-[var(--surface)] p-4 text-sm text-[var(--muted)] border border-[var(--border)]">
            No chats yet. Start a new chat to begin.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Today section */}
            <div>
              <p className="mb-2 text-[15px] text-[var(--text)]">Today</p>
              <div className="space-y-0">
                {sessions.slice(0, 1).map((session) => {
                  const active = location.pathname === `/chat/${session.id}`;
                  const lastMessage =
                    session.messages?.[session.messages.length - 1];
                  const preview = lastMessage?.text || "No messages yet";
                  return (
                    <Link
                      key={session.id}
                      to={`/chat/${session.id}`}
                      className={`flex flex-col gap-1 rounded-[10px] p-5 ${
                        active
                          ? "bg-[#C55580] text-white"
                          : "border-b border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <div className="text-[20px] font-semibold leading-6 truncate">
                        {session.title}
                      </div>
                      <div
                        className={`text-[15px] leading-[18px] truncate ${
                          active ? "text-white" : "text-[var(--muted)]"
                        }`}
                      >
                        {preview}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Yesterday section */}
            {sessions.length > 1 && (
              <div>
                <p className="mb-2 text-[15px] text-[var(--text)]">Yesterday</p>
                <div className="space-y-0">
                  {sessions.slice(1).map((session) => {
                    const lastMessage =
                      session.messages?.[session.messages.length - 1];
                    const preview = lastMessage?.text || "No messages yet";
                    return (
                      <Link
                        key={session.id}
                        to={`/chat/${session.id}`}
                        className="flex flex-col gap-1 border-b border-[var(--border)] p-5 text-[var(--text)] hover:bg-[var(--surface)]"
                      >
                        <div className="text-[20px] font-semibold leading-6 truncate">
                          {session.title}
                        </div>
                        <div className="text-[15px] leading-[18px] truncate text-[var(--muted)]">
                          {preview}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
