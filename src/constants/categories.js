export const CATEGORIES = [
  { id: "all", label: "All Clips", icon: "✦", color: "#8B5CF6" },
  { id: "prompt", label: "AI Prompts", icon: "⚡", color: "#F59E0B" },
  { id: "response", label: "AI Responses", icon: "💬", color: "#10B981" },
  { id: "code", label: "Code Snippets", icon: "{ }", color: "#3B82F6" },
  { id: "command", label: "Commands", icon: "▶", color: "#EF4444" },
  { id: "keys", label: "Secrets / Keys", icon: "🔐", color: "#EC4899" },
  { id: "text", label: "General Text", icon: "¶", color: "#6B7280" },
];

export const DEFAULT_COLOR = "#6B7280";

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

export const getCategoryColor = (id) => getCategory(id)?.color || DEFAULT_COLOR;

export const getCategoryLabel = (id) => getCategory(id)?.label || "Uncategorized";
