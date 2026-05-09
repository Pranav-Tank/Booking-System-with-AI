const STORAGE_KEY = "hair-rap-chat-sessions";
const EVENT_NAME = "chat-sessions-updated";

const safeParse = (value) => {
  if (!value) return [];
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
};

const loadSessions = () => {
  return safeParse(sessionStorage.getItem(STORAGE_KEY));
};

const notify = () => {
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
};

const saveSessions = (sessions) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  notify();
  return sessions;
};

const generateId = () => {
  if (crypto?.randomUUID) {
    return crypto.randomUUID();
  }
  return `chat-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
};

export const listSessions = () => {
  const sessions = loadSessions();
  return [...sessions].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  );
};

export const getSessionById = (id) => {
  return loadSessions().find((session) => session.id === id) || null;
};

export const getLatestSession = () => {
  return listSessions()[0] || null;
};

export const createSession = (title = "New Chat") => {
  const now = new Date().toISOString();
  const session = {
    id: generateId(),
    title,
    messages: [],
    createdAt: now,
    updatedAt: now,
  };

  const sessions = loadSessions();
  saveSessions([session, ...sessions]);
  return session;
};

export const updateSession = (id, updater) => {
  const sessions = loadSessions();
  const index = sessions.findIndex((session) => session.id === id);
  if (index === -1) return null;
  const updated = updater(sessions[index]);
  sessions[index] = {
    ...sessions[index],
    ...updated,
    updatedAt: new Date().toISOString(),
  };
  saveSessions(sessions);
  return sessions[index];
};

export const addMessageToSession = (id, message) => {
  return updateSession(id, (session) => ({
    messages: [...(session.messages || []), message],
  }));
};

export const updateSessionTitle = (id, title) => {
  return updateSession(id, () => ({ title }));
};

export const buildTitleFromMessage = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return "New Chat";
  return trimmed.length > 40 ? `${trimmed.slice(0, 40)}...` : trimmed;
};

export const subscribeToSessions = (handler) => {
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
};
