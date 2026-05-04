"use client";

import { create } from "zustand";
import type { Track } from "@/types";

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  queue: Track[];
  volume: number;
  setTrack: (track: Track) => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  addToQueue: (track: Track) => void;
  playNext: () => void;
  clearQueue: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],
  volume: 80,

  setTrack: (track: Track) => set({ currentTrack: track, isPlaying: true }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setVolume: (volume: number) => set({ volume }),

  addToQueue: (track: Track) =>
    set((state) => ({ queue: [...state.queue, track] })),

  playNext: () => {
    const { queue } = get();
    if (queue.length === 0) {
      set({ currentTrack: null, isPlaying: false });
      return;
    }
    const [next, ...rest] = queue;
    set({ currentTrack: next, queue: rest, isPlaying: true });
  },

  clearQueue: () => set({ queue: [] }),
}));
