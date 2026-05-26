export default function EmptyState() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 20px",
        color: "var(--text-dim)",
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: "50%",
          margin: "0 auto 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 30% 30%, rgba(139,92,246,0.15), rgba(139,92,246,0.02) 70%)",
          border: "1px solid var(--border-subtle)",
          fontSize: 40,
        }}
      >
        🗂
      </div>
      <div
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 20,
          fontWeight: 600,
          color: "var(--text-secondary)",
          marginBottom: 8,
        }}
      >
        No clips found
      </div>
      <div style={{ fontSize: 13, color: "var(--text-faint)" }}>
        Try a different search or category
      </div>
    </div>
  );
}
