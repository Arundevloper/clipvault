import ClipCard from "./ClipCard";
import EmptyState from "./EmptyState";

export default function ClipsGrid({
  clips,
  selectedClip,
  copiedId,
  view,
  detailOpen,
  onSelect,
  onCopy,
  onTogglePin,
  onDelete,
}) {
  if (clips.length === 0) return <EmptyState />;

  const gridTemplate =
    view === "grid"
      ? detailOpen
        ? "repeat(auto-fill, minmax(260px, 1fr))"
        : "repeat(auto-fill, minmax(300px, 1fr))"
      : "1fr";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: gridTemplate,
        gap: 14,
      }}
    >
      {clips.map((clip, i) => (
        <ClipCard
          key={clip.id}
          clip={clip}
          index={i}
          view={view}
          isSelected={selectedClip?.id === clip.id}
          isCopied={copiedId === clip.id}
          onSelect={onSelect}
          onCopy={onCopy}
          onTogglePin={onTogglePin}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
