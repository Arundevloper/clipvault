export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      onClick={onToggle}
      className="btn"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: "10px 14px",
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        color: "var(--text-secondary)",
        cursor: "pointer",
        fontFamily: "inherit",
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "0.2px",
      }}
    >
      <span
        style={{
          fontSize: 15,
          lineHeight: 1,
          filter: isDark ? "none" : "saturate(1.2)",
        }}
      >
        {isDark ? "☾" : "☀"}
      </span>
      <span style={{ color: "var(--text-strong)" }}>
        {isDark ? "Dark" : "Light"}
      </span>
    </button>
  );
}
