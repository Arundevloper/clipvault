import { useCallback, useEffect, useMemo, useState } from "react";
import { clipsService } from "../services/clipsService";

export function useClips() {
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    clipsService.list().then((data) => {
      if (mounted) {
        setClips(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const addClip = useCallback(async (input) => {
    const clip = await clipsService.create(input);
    setClips((prev) => [clip, ...prev]);
    return clip;
  }, []);

  const togglePin = useCallback(async (id) => {
    setClips((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    );
    const target = clips.find((c) => c.id === id);
    if (target) clipsService.update(id, { pinned: !target.pinned });
  }, [clips]);

  const removeClip = useCallback(async (id) => {
    setClips((prev) => prev.filter((c) => c.id !== id));
    clipsService.remove(id);
  }, []);

  const stats = useMemo(
    () => ({
      total: clips.length,
      prompts: clips.filter((c) => c.category === "prompt").length,
      code: clips.filter((c) => c.category === "code").length,
      pinned: clips.filter((c) => c.pinned).length,
    }),
    [clips]
  );

  return { clips, loading, stats, addClip, togglePin, removeClip };
}
