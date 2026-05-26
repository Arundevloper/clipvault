import Logo from "./Logo";
import StatsGrid from "./StatsGrid";
import CategoryList from "./CategoryList";
import AddClipButton from "./AddClipButton";

export default function Sidebar({
  clips,
  stats,
  activeCategory,
  onSelectCategory,
  onAddClip,
}) {
  return (
    <aside
      style={{
        width: 272,
        background:
          "linear-gradient(180deg, var(--bg-sidebar-1) 0%, var(--bg-sidebar-2) 100%)",
        borderRight: "1px solid var(--border-subtle)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        boxShadow: "inset -1px 0 0 rgba(255,255,255,0.02)",
      }}
    >
      <Logo />
      <StatsGrid stats={stats} />
      <CategoryList
        clips={clips}
        activeCategory={activeCategory}
        onSelect={onSelectCategory}
      />
      <AddClipButton onClick={onAddClip} />
    </aside>
  );
}
