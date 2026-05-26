import { getCategoryColor, getCategoryLabel } from "../../constants/categories";
import { timeAgo } from "../../utils/time";

const SectionLabel = ({ children }) => (
  <div
    style={{
      fontSize: 11,
      color: "var(--text-faint)",
      letterSpacing: "2px",
      textTransform: "uppercase",
      marginBottom: 10,
      fontWeight: 700,
    }}
  >
    {children}
  </div>
);

export default function DetailPanel({
  clip,
  copiedId,
  onClose,
  onCopy,
  onDelete,
}) {
  if (!clip) return null;
  const color = getCategoryColor(clip.category);
  const isCopied = copiedId === clip.id;

  return (
    <aside
      className="detail-panel"
      style={{
        width: 380,
        background:
          "linear-gradient(180deg, var(--bg-panel-1) 0%, var(--bg-deep) 100%)",
        borderLeft: "1px solid var(--border-subtle)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        position: "relative",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${color}, ${color}AA 50%, transparent)`,
        }}
      />

      <div
        style={{
          padding: "22px 26px",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            color: "var(--text-strong)",
            letterSpacing: "-0.1px",
          }}
        >
          Clip Details
        </span>
        <button
          onClick={onClose}
          aria-label="Close"
          className="btn"
          style={{
            cursor: "pointer",
            color: "var(--text-muted)",
            fontSize: 14,
            background: "var(--bg-elevated-2)",
            border: "1px solid var(--border-strong)",
            borderRadius: 8,
            padding: "6px 10px",
            fontFamily: "inherit",
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "22px 26px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            background: `${color}15`,
            border: `1px solid ${color}30`,
            borderRadius: 999,
            marginBottom: 18,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 8px ${color}AA`,
            }}
          />
          <span
            style={{
              fontSize: 11,
              color: color,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1.5px",
            }}
          >
            {getCategoryLabel(clip.category)}
          </span>
        </div>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 10,
            lineHeight: 1.25,
            color: "var(--text-primary)",
            letterSpacing: "-0.3px",
          }}
        >
          {clip.title}
        </h2>
        <div
          style={{
            fontSize: 12,
            color: "var(--text-faint)",
            marginBottom: 22,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span>{timeAgo(clip.timestamp)}</span>
          <span style={{ color: "var(--text-deep)" }}>·</span>
          <span style={{ color: "#F59E0B", letterSpacing: "2px" }}>
            {"★".repeat(clip.stars)}
            <span style={{ color: "var(--text-deep)" }}>
              {"★".repeat(Math.max(0, 5 - clip.stars))}
            </span>
          </span>
        </div>

        <SectionLabel>Content</SectionLabel>
        <div
          style={{
            background: "var(--bg-deep)",
            border: "1px solid var(--bg-card-selected)",
            borderRadius: 12,
            padding: 16,
            fontSize: 13,
            lineHeight: 1.7,
            color: "var(--text-secondary)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            marginBottom: 22,
            maxHeight: 280,
            overflowY: "auto",
            fontFamily:
              clip.category === "code" || clip.category === "command"
                ? "'JetBrains Mono', 'SF Mono', monospace"
                : "inherit",
          }}
        >
          {clip.category === "keys"
            ? "🔒  Content hidden for security"
            : clip.content}
        </div>

        <SectionLabel>Tags</SectionLabel>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 7,
            marginBottom: 28,
          }}
        >
          {clip.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 12,
                padding: "5px 12px",
                borderRadius: 999,
                background: `${color}15`,
                border: `1px solid ${color}30`,
                color: color,
                fontWeight: 600,
                letterSpacing: "0.3px",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onCopy(clip)}
          className="btn"
          style={{
            width: "100%",
            padding: "14px 16px",
            border: "none",
            borderRadius: 12,
            background: isCopied
              ? "linear-gradient(135deg, #10B981, #059669)"
              : `linear-gradient(135deg, ${color}, ${color}CC)`,
            color: "white",
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.4px",
            marginBottom: 10,
            boxShadow: isCopied
              ? "0 8px 24px -8px rgba(16,185,129,0.55)"
              : `0 8px 24px -8px ${color}80`,
          }}
        >
          {isCopied ? "✓ Copied to Clipboard" : "Copy to Clipboard"}
        </button>
        <button
          onClick={() => onDelete(clip.id)}
          className="btn"
          style={{
            width: "100%",
            padding: "12px 16px",
            border: "1px solid #EF444433",
            borderRadius: 12,
            background: "transparent",
            color: "#EF4444",
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: "0.3px",
          }}
        >
          Delete Clip
        </button>
      </div>
    </aside>
  );
}
