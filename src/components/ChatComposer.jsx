export default function ChatComposer({ value, onChange, onSend }) {
  return (
    <div className="mt-8 flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-white px-4 py-3">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#EBEBEB] text-lg"
      >
        +
      </button>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Browse help topics"
        className="flex-1 border-none bg-transparent text-sm outline-none"
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onSend();
          }
        }}
      />
      <button
        type="button"
        onClick={onSend}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EBEBEB]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3a4 4 0 0 1 4 4v5a4 4 0 1 1-8 0V7a4 4 0 0 1 4-4zm7 9a1 1 0 0 1 2 0 9 9 0 0 1-8 8.94V23a1 1 0 0 1-2 0v-2.06A9 9 0 0 1 3 12a1 1 0 1 1 2 0 7 7 0 0 0 14 0z" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onSend}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EBEBEB]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 12c0-1.1.9-2 2-2h12a2 2 0 1 1 0 4H5a2 2 0 0 1-2-2z" />
        </svg>
      </button>
    </div>
  );
}
