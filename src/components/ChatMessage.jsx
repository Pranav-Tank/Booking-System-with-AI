export default function ChatMessage({ message, isWidget }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[85%] rounded-[20px] ${
          isWidget
            ? "px-4 py-2.5 text-[14px]"
            : "px-5 py-3 text-[16px] leading-[24px]"
        } ${
          isUser
            ? "bg-[var(--accent)] text-white"
            : "bg-[var(--surface-soft)] text-[var(--text)] border border-[var(--border)]"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
