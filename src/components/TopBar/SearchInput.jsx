export default function SearchInput({ value, onChange }) {
  return (
    <div
      className="search-shell"
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "0 16px",
      }}
    >
      <span
        style={{
          color: "var(--text-muted)",
          fontSize: 16,
          lineHeight: 1,
          display: "inline-flex",
        }}
      >
        🔍
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search clips, tags, content..."
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          color: "var(--text-strong)",
          fontFamily: "inherit",
          fontSize: 14,
          padding: "13px 0",
          letterSpacing: "0.1px",
        }}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          style={{
            color: "var(--text-muted)",
            cursor: "pointer",
            fontSize: 13,
            background: "var(--border-subtle)",
            border: "none",
            borderRadius: 6,
            padding: "4px 8px",
            fontFamily: "inherit",
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
