export default function Logo() {
  return (
    <div
      style={{
        padding: "26px 22px 22px",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            position: "relative",
            width: 44,
            height: 44,
            borderRadius: 12,
            background:
              "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 40%, #3B82F6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            fontWeight: 700,
            color: "#fff",
            animation: "glow 3.5s ease infinite",
          }}
        >
          <span style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.4))" }}>
            ✦
          </span>
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 12,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.18), transparent 55%)",
              pointerEvents: "none",
            }}
          />
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "-0.6px",
              background:
                "linear-gradient(180deg, #F5F3FF 0%, #C4B5FD 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ClipVault
          </div>
          <div
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              letterSpacing: "2.2px",
              textTransform: "uppercase",
              marginTop: 2,
              fontWeight: 500,
            }}
          >
            smart clipboard
          </div>
        </div>
      </div>
    </div>
  );
}
