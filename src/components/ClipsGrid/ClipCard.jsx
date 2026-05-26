import { getCategoryColor } from "../../constants/categories";
import { timeAgo } from "../../utils/time";

const MASK = "••••••••••••••••••••";

export default function ClipCard({
  clip,
  isSelected,
  isCopied,
  view,
  index,
  onSelect,
  onCopy,
  onTogglePin,
  onDelete,
}) {
  const color = getCategoryColor(clip.category);
  const isMonoCategory = clip.category === "code" || clip.category === "command";

  return (
    <div
      className="clip-card"
      onClick={() => onSelect(clip)}
      style={{
        background: isSelected
          ? `linear-gradient(180deg, ${color}10, var(--bg-card-selected) 50%)`
          : "linear-gradient(180deg, var(--bg-card-1) 0%, var(--bg-card-2) 100%)",
        border: `1px solid ${isSelected ? color + "55" : "var(--border)"}`,
        borderRadius: 14,
        padding: 18,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        animationDelay: `${index * 0.04}s`,
        animationFillMode: "both",
        boxShadow: isSelected
          ? `0 8px 28px -10px ${color}55, 0 0 0 1px ${color}25`
          : "0 1px 0 rgba(255,255,255,0.02) inset",
      }}
    >
      {/* Top accent stripe */}
      <span
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${color}, ${color}55 60%, transparent)`,
          opacity: isSelected ? 1 : 0.55,
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flex: 1,
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              flexShrink: 0,
              background: color,
              boxShadow: `0 0 0 3px ${color}22, 0 0 10px ${color}80`,
            }}
          />
          <span
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "var(--text-primary)",
              fontFamily: "'Space Grotesk', sans-serif",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              letterSpacing: "-0.1px",
            }}
          >
            {clip.title}
          </span>
        </div>
        {clip.pinned && (
          <span
            style={{
              fontSize: 11,
              padding: "3px 7px",
              borderRadius: 6,
              background: "#F59E0B18",
              color: "#F59E0B",
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              flexShrink: 0,
            }}
          >
            📌 Pinned
          </span>
        )}
      </div>

      {/* Content preview */}
      <div
        style={{
          fontSize: 13,
          color: "var(--text-muted)",
          lineHeight: 1.65,
          maxHeight: view === "grid" ? 64 : 44,
          overflow: "hidden",
          position: "relative",
          fontFamily: isMonoCategory
            ? "'JetBrains Mono', 'SF Mono', monospace"
            : "inherit",
          background: clip.category === "code" ? "var(--bg-deep)" : "transparent",
          border: clip.category === "code" ? "1px solid var(--bg-card-selected)" : "none",
          padding: clip.category === "code" ? "10px 12px" : 0,
          borderRadius: 8,
          marginBottom: 14,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {clip.category === "keys" ? MASK : clip.content}
      </div>

      {/* Tags */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          marginBottom: 14,
          minHeight: 22,
        }}
      >
        {clip.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="tag"
            style={{
              fontSize: 11,
              padding: "4px 9px",
              borderRadius: 999,
              background: `${color}14`,
              color: color,
              fontWeight: 600,
              letterSpacing: "0.3px",
              border: `1px solid ${color}25`,
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 10,
          borderTop: "1px solid var(--bg-pill)",
        }}
      >
        <span style={{ fontSize: 11, color: "var(--text-dim)", fontWeight: 500 }}>
          {timeAgo(clip.timestamp)}
        </span>
        <div style={{ display: "flex", gap: 5 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin(clip.id);
            }}
            className="btn"
            style={{
              padding: "5px 10px",
              border: `1px solid ${clip.pinned ? "#F59E0B30" : "var(--border-strong)"}`,
              borderRadius: 7,
              background: clip.pinned ? "#F59E0B15" : "transparent",
              cursor: "pointer",
              color: clip.pinned ? "#F59E0B" : "var(--text-faint)",
              fontSize: 11,
              fontFamily: "inherit",
              fontWeight: 600,
            }}
          >
            {clip.pinned ? "Unpin" : "Pin"}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCopy(clip);
            }}
            className="btn"
            style={{
              padding: "5px 12px",
              border: "none",
              borderRadius: 7,
              background: isCopied
                ? "linear-gradient(135deg, #10B981, #059669)"
                : `${color}22`,
              cursor: "pointer",
              color: isCopied ? "#fff" : color,
              fontSize: 11,
              fontFamily: "inherit",
              fontWeight: 700,
              letterSpacing: "0.3px",
              boxShadow: isCopied
                ? "0 4px 14px -4px rgba(16,185,129,0.5)"
                : "none",
            }}
          >
            {isCopied ? "✓ Copied" : "Copy"}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(clip.id);
            }}
            className="btn"
            style={{
              padding: "5px 9px",
              border: "1px solid var(--border-strong)",
              borderRadius: 7,
              background: "transparent",
              cursor: "pointer",
              color: "#EF444480",
              fontSize: 11,
              fontFamily: "inherit",
            }}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
