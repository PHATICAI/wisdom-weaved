import { create } from 'zustand';

export interface Song {
  id: string;
  title: string;
  artist: string;
  category: string;
  fileUrl: string;
  duration?: number;
}

interface MusicState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Song[];
  shuffleMode: boolean;
  radioMode: boolean;
  setCurrentSong: (song: Song | null) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setQueue: (queue: Song[]) => void;
  toggleShuffle: () => void;
  toggleRadioMode: () => void;
  playNext: () => void;
  playPrevious: () => void;
  addToQueue: (song: Song) => void;
}

export const useMusicStore = create<MusicState>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  queue: [],
  shuffleMode: false,
  radioMode: false,
  setCurrentSong: (song) => set({ currentSong: song }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => set({ volume }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration: duration }),
  setQueue: (queue) => set({ queue }),
  toggleShuffle: () => set((state) => ({ shuffleMode: !state.shuffleMode })),
  toggleRadioMode: () => set((state) => ({ radioMode: !state.radioMode })),
  playNext: () => {
    const { queue, currentSong, shuffleMode } = get();
    if (queue.length === 0) return;
    
    const currentIndex = queue.findIndex((s) => s.id === currentSong?.id);
    let nextIndex: number;
    
    if (shuffleMode) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }
    
    set({ currentSong: queue[nextIndex], currentTime: 0 });
  },
  playPrevious: () => {
    const { queue, currentSong } = get();
    if (queue.length === 0) return;
    
    const currentIndex = queue.findIndex((s) => s.id === currentSong?.id);
    const prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;
    
    set({ currentSong: queue[prevIndex], currentTime: 0 });
  },
  addToQueue: (song) => set((state) => ({ queue: [...state.queue, song] })),
}));
