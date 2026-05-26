const SORT_OPTIONS = [
  { value: "recent", label: "Recent" },
  { value: "stars", label: "Top Rated" },
  { value: "alpha", label: "A → Z" },
  { value: "pinned", label: "Pinned First" },
];

export default function SortSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        color: "var(--text-secondary)",
        fontFamily: "inherit",
        fontSize: 13,
        fontWeight: 500,
        padding: "11px 14px",
        paddingRight: 32,
        outline: "none",
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path fill='%23A1A5BC' d='M2.5 4.5h7L6 9z'/></svg>\")",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 10px center",
      }}
    >
      {SORT_OPTIONS.map((o) => (
        <option key={o.value} value={o.value} style={{ background: "var(--bg-elevated)" }}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
