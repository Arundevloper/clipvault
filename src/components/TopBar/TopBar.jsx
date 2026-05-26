import SearchInput from "./SearchInput";
import ViewToggle from "./ViewToggle";
import SortSelect from "./SortSelect";
import ThemeToggle from "./ThemeToggle";

export default function TopBar({
  query,
  onQueryChange,
  view,
  onViewChange,
  sortBy,
  onSortChange,
  theme,
  onToggleTheme,
}) {
  return (
    <header
      style={{
        padding: "18px 30px",
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "var(--bg-topbar)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <SearchInput value={query} onChange={onQueryChange} />
      <ViewToggle value={view} onChange={onViewChange} />
      <SortSelect value={sortBy} onChange={onSortChange} />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  );
}
