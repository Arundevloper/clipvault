import { useState } from "react";
import { CATEGORIES } from "../../constants/categories";
import { FormField, TextInput, TextArea, Select } from "./FormField";

const INITIAL = { title: "", content: "", category: "text", tags: "" };

export default function AddClipModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(INITIAL);

  if (!open) return null;

  const update = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSave = () => {
    if (!form.title || !form.content) return;
    onSave({
      title: form.title,
      content: form.content,
      category: form.category,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setForm(INITIAL);
    onClose();
  };

  const handleClose = () => {
    setForm(INITIAL);
    onClose();
  };

  return (
    <div
      onClick={handleClose}
      className="modal-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--bg-modal-backdrop)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-modal)",
          border: "1px solid var(--border-strong)",
          borderRadius: 18,
          padding: 32,
          width: 520,
          maxWidth: "92vw",
          animation: "fadeIn 0.22s ease",
          boxShadow: "var(--shadow-modal)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(90deg, #A78BFA, #8B5CF6 40%, #3B82F6 80%, transparent)",
          }}
        />

        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              letterSpacing: "2.2px",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            Create
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "-0.5px",
            }}
          >
            New Clip
          </h3>
        </div>

        <FormField label="Title">
          <TextInput
            value={form.title}
            onChange={update("title")}
            placeholder="e.g., React Auth Prompt"
          />
        </FormField>

        <FormField label="Category">
          <Select value={form.category} onChange={update("category")}>
            {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
              <option key={c.id} value={c.id} style={{ background: "var(--bg-card-1)" }}>
                {c.label}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Content">
          <TextArea
            value={form.content}
            onChange={update("content")}
            placeholder="Paste your content..."
            rows={5}
          />
        </FormField>

        <FormField label="Tags (comma separated)">
          <TextInput
            value={form.tags}
            onChange={update("tags")}
            placeholder="react, hooks, utility"
          />
        </FormField>

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button
            onClick={handleClose}
            className="btn"
            style={{
              flex: 1,
              padding: "14px 18px",
              border: "1px solid var(--border-strong)",
              borderRadius: 12,
              background: "transparent",
              color: "var(--text-secondary)",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn btn-primary"
            style={{
              flex: 1,
              padding: "14px 18px",
              border: "none",
              borderRadius: 12,
              color: "white",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.3px",
            }}
          >
            Save Clip
          </button>
        </div>
      </div>
    </div>
  );
}
