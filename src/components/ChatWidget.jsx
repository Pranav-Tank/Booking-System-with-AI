import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ChatMessage from "./ChatMessage.jsx";
import { getAIResponse } from "../services/aiService.js";
import { getBookings } from "../services/api.js";
import {
  addMessageToSession,
  buildTitleFromMessage,
  createSession,
  getLatestSession,
  getSessionById,
  subscribeToSessions,
  updateSessionTitle,
} from "../services/chatStorage.js";

export default function ChatWidget() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookingsCount, setBookingsCount] = useState(0);
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    if (!open) return;
    let active = true;

    const ensureSession = () => {
      const latest = getLatestSession() || createSession();
      setSessionId(latest.id);
      setMessages(latest.messages || []);
    };

    const loadBookings = async () => {
      try {
        const data = await getBookings({ limit: 1 });
        if (active) {
          setBookingsCount(data.total || 0);
        }
      } catch {
        if (active) {
          setBookingsCount(0);
        }
      }
    };

    ensureSession();
    loadBookings();
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!sessionId) return;
    const refresh = () => {
      const session = getSessionById(sessionId);
      if (session) {
        setMessages(session.messages || []);
      }
    };
    refresh();
    return subscribeToSessions(refresh);
  }, [sessionId]);

  const context = useMemo(
    () => ({
      onServicePage:
        location.pathname.startsWith("/services") ||
        location.pathname.startsWith("/booking"),
      bookingsCount,
    }),
    [location.pathname, bookingsCount],
  );

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setError("");
    setInput("");
    if (!sessionId) return;
    const userMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      text: trimmed,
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
        updateSessionTitle(sessionId, buildTitleFromMessage(trimmed));
      }
    }
    setIsLoading(true);

    try {
      const reply = await getAIResponse(trimmed, context, history);
      const assistantMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        text: reply,
        createdAt: new Date().toISOString(),
      };
      const updated = addMessageToSession(sessionId, assistantMessage);
      if (updated) {
        setMessages(updated.messages || []);
      }
    } catch {
      setError("AI is unavailable right now.");
      const assistantMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        text: "Sorry, I ran into an issue. Please try again.",
        createdAt: new Date().toISOString(),
      };
      const updated = addMessageToSession(sessionId, assistantMessage);
      if (updated) {
        setMessages(updated.messages || []);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-4 w-80 rounded-2xl border border-[var(--border)] bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <div>
              <p className="text-sm font-semibold">AI Assistant</p>
              <p className="text-xs text-[var(--muted)]">Hair Rap by YOYO</p>
            </div>
            <Link
              to={`/chat/${sessionId || "new"}`}
              className="text-xs text-[var(--accent)]"
            >
              Open full chat
            </Link>
          </div>

          <div className="max-h-64 space-y-3 overflow-y-auto px-4 py-3">
            {messages.length === 0 && (
              <ChatMessage
                isWidget
                message={{
                  id: "welcome",
                  role: "assistant",
                  text: "Hi! I can help you choose services, find slots, and manage bookings.",
                }}
              />
            )}
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} isWidget />
            ))}
            {isLoading && (
              <ChatMessage
                isWidget
                message={{ id: "typing", role: "assistant", text: "Typing..." }}
              />
            )}
          </div>

          {error && <div className="px-4 text-xs text-red-500">{error}</div>}

          <div className="flex items-center gap-2 border-t border-[var(--border)] px-4 py-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about booking..."
              className="flex-1 rounded-full border border-[var(--border)] px-3 py-2 text-xs"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSend();
                }
              }}
            />
            <button
              type="button"
              onClick={handleSend}
              className="btn-accent rounded-full px-4 py-2 text-xs font-semibold"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-14 w-14 ml-auto items-center justify-center rounded-full bg-[var(--accent)] text-xl text-white shadow-soft transition hover:-translate-y-1"
        aria-label="Toggle chat assistant"
      >
        💬
      </button>
    </div>
  );
}
