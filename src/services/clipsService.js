import { SAMPLE_CLIPS } from "../data/sampleClips";

/**
 * Clips service — single integration point for clip persistence.
 *
 * Replace these implementations with real HTTP calls when the backend
 * is ready. Keep the function signatures stable so callers don't change.
 */

const simulate = (data, ms = 120) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

let memoryStore = [...SAMPLE_CLIPS];

export const clipsService = {
  list: () => simulate([...memoryStore]),

  create: (input) => {
    const clip = {
      id: Date.now(),
      title: input.title,
      content: input.content,
      category: input.category || "text",
      tags: input.tags || [],
      pinned: false,
      timestamp: Date.now(),
      stars: 0,
    };
    memoryStore = [clip, ...memoryStore];
    return simulate(clip);
  },

  update: (id, patch) => {
    memoryStore = memoryStore.map((c) =>
      c.id === id ? { ...c, ...patch } : c
    );
    return simulate(memoryStore.find((c) => c.id === id));
  },

  remove: (id) => {
    memoryStore = memoryStore.filter((c) => c.id !== id);
    return simulate(true);
  },
};
