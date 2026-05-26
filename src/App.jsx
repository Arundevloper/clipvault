import { useCallback, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import TopBar from "./components/TopBar/TopBar";
import ClipsGrid from "./components/ClipsGrid/ClipsGrid";
import DetailPanel from "./components/DetailPanel/DetailPanel";
import AddClipModal from "./components/AddClipModal/AddClipModal";
import { useClips } from "./hooks/useClips";
import { useFilteredClips } from "./hooks/useFilteredClips";
import { useTheme } from "./hooks/useTheme";
import { copyToClipboard } from "./utils/clipboard";

export default function App() {
  const { clips, stats, addClip, togglePin, removeClip } = useClips();
  const { theme, toggle: toggleTheme } = useTheme();

  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("recent");
  const [selectedClip, setSelectedClip] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const filtered = useFilteredClips({
    clips,
    category: activeCategory,
    query,
    sortBy,
  });

  const handleCopy = useCallback(async (clip) => {
    await copyToClipboard(clip.content);
    setCopiedId(clip.id);
    setTimeout(() => setCopiedId(null), 1500);
  }, []);

  const handleDelete = useCallback(
    (id) => {
      removeClip(id);
      setSelectedClip((curr) => (curr?.id === id ? null : curr));
    },
    [removeClip]
  );

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar
        clips={clips}
        stats={stats}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onAddClip={() => setAddModalOpen(true)}
      />

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <TopBar
          query={query}
          onQueryChange={setQuery}
          view={view}
          onViewChange={setView}
          sortBy={sortBy}
          onSortChange={setSortBy}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <div style={{ flex: 1, overflowY: "auto", padding: "26px 30px" }}>
          <ClipsGrid
            clips={filtered}
            selectedClip={selectedClip}
            copiedId={copiedId}
            view={view}
            detailOpen={!!selectedClip}
            onSelect={setSelectedClip}
            onCopy={handleCopy}
            onTogglePin={togglePin}
            onDelete={handleDelete}
          />
        </div>
      </main>

      <DetailPanel
        clip={selectedClip}
        copiedId={copiedId}
        onClose={() => setSelectedClip(null)}
        onCopy={handleCopy}
        onDelete={handleDelete}
      />

      <AddClipModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={addClip}
      />
    </div>
  );
}
