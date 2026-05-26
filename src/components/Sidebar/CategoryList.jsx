import { CATEGORIES } from "../../constants/categories";

export default function CategoryList({ clips, activeCategory, onSelect }) {
  return (
    <div style={{ padding: "18px 12px", flex: 1, overflowY: "auto" }}>
      <div
        style={{
          fontSize: 11,
          color: "var(--text-faint)",
          letterSpacing: "2.4px",
          textTransform: "uppercase",
          padding: "0 10px",
          marginBottom: 12,
          fontWeight: 600,
        }}
      >
        Categories
      </div>
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat.id;
        const count =
          cat.id === "all"
            ? clips.length
            : clips.filter((c) => c.category === cat.id).length;
        return (
          <div
            key={cat.id}
            className="cat-btn"
            onClick={() => onSelect(cat.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 14px",
              borderRadius: 10,
              cursor: "pointer",
              marginBottom: 3,
              background: isActive
                ? `linear-gradient(90deg, ${cat.color}20, ${cat.color}08 60%, transparent)`
                : "transparent",
              borderLeft: `3px solid ${isActive ? cat.color : "transparent"}`,
              boxShadow: isActive
                ? `inset 0 0 0 1px ${cat.color}15`
                : "none",
            }}
          >
            <span
              style={{
                fontSize: 17,
                width: 24,
                height: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 6,
                background: isActive ? `${cat.color}20` : "transparent",
                color: isActive ? cat.color : "var(--text-secondary)",
                transition: "background 0.2s ease, color 0.2s ease",
              }}
            >
              {cat.icon}
            </span>
            <span
              style={{
                flex: 1,
                fontSize: 14,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                letterSpacing: "0.1px",
              }}
            >
              {cat.label}
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: isActive ? cat.color : "var(--text-faint)",
                background: isActive ? `${cat.color}1F` : "var(--bg-pill)",
                padding: "3px 9px",
                borderRadius: 999,
                minWidth: 22,
                textAlign: "center",
              }}
            >
              {count}
            </span>
          </div>
        );
      })}
    </div>
  );
}
