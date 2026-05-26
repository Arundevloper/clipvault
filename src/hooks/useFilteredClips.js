import { useMemo } from "react";

export function useFilteredClips({ clips, category, query, sortBy }) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    return clips
      .filter((c) => category === "all" || c.category === category)
      .filter((c) => {
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.content.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === "recent") return b.timestamp - a.timestamp;
        if (sortBy === "stars") return b.stars - a.stars;
        if (sortBy === "alpha") return a.title.localeCompare(b.title);
        if (sortBy === "pinned")
          return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
        return 0;
      });
  }, [clips, category, query, sortBy]);
}
