const VIEWS = [
  { id: "grid", glyph: "▦", label: "Grid view" },
  { id: "list", glyph: "☰", label: "List view" },
];

export default function ViewToggle({ value, onChange }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 2,
        background: "var(--bg-elevated)",
        borderRadius: 10,
        padding: 3,
        border: "1px solid var(--border)",
      }}
    >
      {VIEWS.map((v) => {
        const active = value === v.id;
        return (
          <button
            key={v.id}
            onClick={() => onChange(v.id)}
            aria-label={v.label}
            className="btn"
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              background: active
                ? "linear-gradient(135deg, #8B5CF625, #6D28D915)"
                : "transparent",
              color: active ? "#C4B5FD" : "var(--text-faint)",
              fontFamily: "inherit",
              fontSize: 15,
              fontWeight: 600,
              minWidth: 38,
            }}
          >
            {v.glyph}
          </button>
        );
      })}
    </div>
  );
}
