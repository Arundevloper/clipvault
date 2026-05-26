export default function AddClipButton({ onClick }) {
  return (
    <div style={{ padding: "18px 20px", borderTop: "1px solid var(--border-subtle)" }}>
      <button
        onClick={onClick}
        className="btn btn-primary"
        style={{
          width: "100%",
          padding: "13px 16px",
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
          color: "white",
          fontFamily: "inherit",
          fontWeight: 600,
          fontSize: 15,
          letterSpacing: "0.3px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 20,
            height: 20,
            borderRadius: 6,
            background: "rgba(255,255,255,0.18)",
            fontSize: 16,
            lineHeight: 1,
            fontWeight: 700,
          }}
        >
          +
        </span>
        New Clip
      </button>
    </div>
  );
}
