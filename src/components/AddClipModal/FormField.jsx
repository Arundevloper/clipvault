const labelStyle = {
  fontSize: 11,
  color: "var(--text-muted)",
  letterSpacing: "1.8px",
  textTransform: "uppercase",
  display: "block",
  marginBottom: 8,
  fontWeight: 700,
};

const inputStyle = {
  width: "100%",
  background: "var(--bg-deep)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: "13px 15px",
  color: "var(--text-strong)",
  fontFamily: "inherit",
  fontSize: 14,
  outline: "none",
  letterSpacing: "0.1px",
};

export function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

export function TextInput(props) {
  return <input {...props} className="form-input" style={inputStyle} />;
}

export function TextArea(props) {
  return (
    <textarea
      {...props}
      className="form-input"
      style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
    />
  );
}

export function Select(props) {
  return (
    <select
      {...props}
      className="form-input"
      style={{
        ...inputStyle,
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
        paddingRight: 36,
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path fill='%237C82A0' d='M2.5 4.5h7L6 9z'/></svg>\")",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 14px center",
      }}
    >
      {props.children}
    </select>
  );
}
