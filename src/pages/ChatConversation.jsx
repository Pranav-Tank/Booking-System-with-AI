import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ChatSidebar from "../components/ChatSidebar.jsx";
import ChatMessage from "../components/ChatMessage.jsx";
import { getAIResponse } from "../services/aiService.js";
import { getBookings } from "../services/api.js";
import {
  addMessageToSession,
  buildTitleFromMessage,
  createSession,
  getSessionById,
  subscribeToSessions,
  updateSessionTitle,
} from "../services/chatStorage.js";

export default function ChatConversation() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [bookingsCount, setBookingsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadBookings = async () => {
      try {
        const data = await getBookings({ limit: 1 });
        if (active) setBookingsCount(data.total || 0);
      } catch {
        if (active) setBookingsCount(0);
      }
    };
    loadBookings();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!sessionId || sessionId === "new") {
      const newSession = createSession();
      navigate(`/chat/${newSession.id}`, { replace: true });
      return;
    }
    const existing = getSessionById(sessionId);
    if (!existing) {
      const newSession = createSession();
      navigate(`/chat/${newSession.id}`, { replace: true });
      return;
    }
  }, [navigate, sessionId]);

  useEffect(() => {
    if (!sessionId) return;
    const refresh = () => {
      const updated = getSessionById(sessionId);
      if (updated) {
        setMessages(updated.messages || []);
      }
    };
    refresh();
    return subscribeToSessions(refresh);
  }, [sessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const context = useMemo(
    () => ({ bookingsCount, onServicePage: false }),
    [bookingsCount],
  );

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || !sessionId) return;
    setError("");
    const userMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      text,
      createdAt: new Date().toISOString(),
    };
    const updatedSession = addMessageToSession(sessionId, userMessage);
    const history = (updatedSession?.messages || [])
      .slice(0, -1)
      .slice(-8)
      .map((item) => ({ role: item.role, content: item.text }));
    if (updatedSession) {
      setMessages(updatedSession.messages || []);
      if (updatedSession.title === "New Chat") {
        updateSessionTitle(sessionId, buildTitleFromMessage(text));
      }
    }
    setIsLoading(true);
    try {
      const reply = await getAIResponse(text, context, history);
      const assistantMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        text: reply,
        createdAt: new Date().toISOString(),
      };
      const updated = addMessageToSession(sessionId, assistantMessage);
      if (updated) setMessages(updated.messages || []);
    } catch {
      setError("AI is unavailable right now.");
      const assistantMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        text: "Sorry, I ran into an issue. Please try again.",
        createdAt: new Date().toISOString(),
      };
      const updated = addMessageToSession(sessionId, assistantMessage);
      if (updated) setMessages(updated.messages || []);
    } finally {
      setIsLoading(false);
    }
  }, [context, sessionId]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    await sendMessage(trimmed);
  };

  useEffect(() => {
    const prompt = location.state?.prompt;
    if (!sessionId || sessionId === "new" || !prompt?.trim()) return;

    const sentinelKey = `chat-initial-prompt:${sessionId}`;
    try {
      if (sessionStorage.getItem(sentinelKey)) return;
      sessionStorage.setItem(sentinelKey, "1");
    } catch {
      /* ignore quota / private mode */
    }

    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: {},
    });

    void sendMessage(prompt);
  }, [sessionId, location.state?.prompt, navigate, sendMessage]);

  return (
    <div className="flex h-screen bg-[var(--bg)] text-[var(--text)]">
      <ChatSidebar />

      <main className="relative flex flex-1 flex-col">
        {/* Top left icons */}
        <div className="absolute left-10 top-10 flex items-center">
          <button
            onClick={() => navigate("/chat")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition-colors hover:bg-[var(--surface-soft)]"
            aria-label="Go back"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
        </div>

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

        {/* Messages area */}
        <div className="flex flex-1 flex-col overflow-hidden px-8 pb-40 pt-24">
          <div className="mx-auto w-full max-w-[960px] space-y-8 overflow-y-auto">
            {messages.length === 0 && (
              <div className="text-left">
                <ChatMessage
                  message={{
                    id: "welcome",
                    role: "assistant",
                    text: "Hi! Ask me about booking services, slots, or cancellations.",
                  }}
                />
              </div>
            )}
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="text-left">
                <ChatMessage
                  message={{ id: "typing", role: "assistant", text: "Typing…" }}
                />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {error && (
          <div className="absolute bottom-36 left-1/2 -translate-x-1/2 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Bottom composer */}
        <div className="absolute bottom-8 left-1/2 w-full max-w-[900px] -translate-x-1/2 px-8">
          <div className="flex flex-col gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lg">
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
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
