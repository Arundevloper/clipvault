const STAT_CONFIG = [
  { key: "total", label: "Total", color: "#A78BFA" },
  { key: "prompts", label: "Prompts", color: "#F59E0B" },
  { key: "code", label: "Code", color: "#60A5FA" },
  { key: "pinned", label: "Pinned", color: "#F472B6" },
];

export default function StatsGrid({ stats }) {
  return (
    <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border-subtle)" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        {STAT_CONFIG.map((s) => (
          <div
            key={s.key}
            style={{
              position: "relative",
              background:
                "linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-card-2) 100%)",
              borderRadius: 10,
              padding: "12px 14px",
              border: "1px solid var(--border-strong)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.02) inset",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${s.color}, transparent)`,
                opacity: 0.7,
              }}
            />
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: s.color,
                lineHeight: 1,
              }}
            >
              {stats[s.key]}
            </div>
            <div
              style={{
                fontSize: 11,
                color: "var(--text-muted)",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginTop: 6,
                fontWeight: 500,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
