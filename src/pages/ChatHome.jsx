import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatSidebar from "../components/ChatSidebar.jsx";
import { createSession } from "../services/chatStorage.js";

export default function ChatHome() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");

  const startChat = (prompt) => {
    const session = createSession();
    if (prompt) {
      navigate(`/chat/${session.id}`, { state: { prompt } });
    } else {
      navigate(`/chat/${session.id}`);
    }
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    startChat(trimmed);
  };

  return (
    <div className="flex h-screen bg-[var(--bg)] overflow-hidden text-[var(--text)]">
      <ChatSidebar />

      <main className="relative flex flex-1 flex-col overflow-y-auto">
        {/* Top right icons */}
        <div className="absolute right-10 top-10 flex items-center gap-5">
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
            <svg
              viewBox="0 0 24 24"
              className="h-[18px] w-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .67.39 1.27 1 1.51.25.1.52.15.8.15H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
          <div className="h-10 w-10 rounded-full overflow-hidden bg-[var(--border)]">
            <img
              src="/John Smith.png"
              alt="John Smith"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Center content */}
        <div className="flex flex-1 flex-col items-center justify-center px-8 pb-32 pt-50">
          {/* Greeting */}
          <div className="mb-12 text-center">
            <h1 className="text-[40px] font-semibold leading-[48px] text-[var(--text)]">
              Hey! How can I assist you today?
            </h1>
          </div>

          <div className="mb-12 w-full max-w-[900px]">
            <div className="flex flex-col gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <div className="text-left text-[18px] font-normal text-[var(--muted)]">
                Browse help topics
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20px] border-2 border-[var(--border)] text-[20px] font-normal text-[var(--text)] hover:border-[var(--accent)] transition-colors"
                >
                  +
                </button>
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 border-none bg-transparent text-[16px] text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleSend();
                    }
                  }}
                />
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSend}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20px] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                    >
                      <path d="M12 3a4 4 0 0 1 4 4v5a4 4 0 1 1-8 0V7a4 4 0 0 1 4-4zm7 9a1 1 0 0 1 2 0 9 9 0 0 1-8 8.94V23a1 1 0 0 1-2 0v-2.06A9 9 0 0 1 3 12a1 1 0 1 1 2 0 7 7 0 0 0 14 0z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20px] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="4" y1="21" x2="4" y2="14" />
                      <line x1="9" y1="21" x2="9" y2="8" />
                      <line x1="14" y1="21" x2="14" y2="12" />
                      <line x1="19" y1="21" x2="19" y2="5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="flex w-full max-w-[901px] flex-col gap-[30px]">
            {/* First row - 3 cards */}
            <div className="flex items-center justify-between gap-5">
              <button
                onClick={() => startChat("Book an Appointment")}
                className="flex flex-col items-start justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left transition-all hover:border-[var(--accent)] w-[280px] h-[142px]"
              >
                <span className="text-[40px] leading-[48px]">✂️</span>
                <p className="text-[20px] font-semibold leading-6 text-[var(--text)]">
                  Book an Appointment
                </p>
                <p className="text-[15px] leading-[18px] text-[var(--muted)]">
                  Haircut, styling, spa & more
                </p>
              </button>

              <button
                onClick={() => startChat("Explore Services")}
                className="flex flex-col items-start justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left transition-all hover:border-[var(--accent)] w-[280px] h-[142px]"
              >
                <span className="text-[40px] leading-[48px]">💆</span>
                <p className="text-[20px] font-semibold leading-6 text-[var(--text)]">
                  Explore Services
                </p>
                <p className="text-[15px] leading-[18px] text-[var(--muted)]">
                  Prices, duration & details
                </p>
              </button>

              <button
                onClick={() => startChat("Salon Products")}
                className="flex flex-col items-start justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left transition-all hover:border-[var(--accent)] w-[280px] h-[142px]"
              >
                <span className="text-[40px] leading-[48px]">🧴</span>
                <p className="text-[20px] font-semibold leading-6 text-[var(--text)]">
                  Salon Products
                </p>
                <p className="text-[15px] leading-[18px] text-[var(--muted)]">
                  Give me 10 product ideas
                </p>
              </button>
            </div>

            {/* Second row - 2 cards */}
            <div className="flex items-center gap-7.5">
              <button
                onClick={() => startChat("My Bookings")}
                className="flex flex-col items-start justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left transition-all hover:border-[var(--accent)] w-[280px] h-[142px]"
              >
                <span className="text-[30px] leading-[30px]">🧾</span>
                <p className="text-[20px] font-semibold leading-6 text-[var(--text)]">
                  My Bookings
                </p>
                <p className="text-[15px] leading-[18px] text-[var(--muted)]">
                  View, reschedule or cancel
                </p>
              </button>

              <button
                onClick={() => startChat("Talk to Expert")}
                className="flex flex-col items-start justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-left transition-all hover:border-[var(--accent)] w-[280px] h-[142px]"
              >
                <span className="text-[30px] leading-[30px]">💬</span>
                <p className="text-[20px] font-semibold leading-6 text-[var(--text)]">
                  Talk to Expert
                </p>
                <p className="text-[15px] leading-[18px] text-[var(--muted)]">
                  Hair & skin consultation
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
