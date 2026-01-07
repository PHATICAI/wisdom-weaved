import { create } from 'zustand';

interface BibleState {
  currentBook: string;
  currentChapter: number;
  selectedVerse: number | null;
  setCurrentBook: (book: string) => void;
  setCurrentChapter: (chapter: number) => void;
  setSelectedVerse: (verse: number | null) => void;
  navigateToChapter: (book: string, chapter: number) => void;
}

export const useBibleStore = create<BibleState>((set) => ({
  currentBook: 'genesis',
  currentChapter: 1,
  selectedVerse: null,
  setCurrentBook: (book) => set({ currentBook: book, currentChapter: 1 }),
  setCurrentChapter: (chapter) => set({ currentChapter: chapter }),
  setSelectedVerse: (verse) => set({ selectedVerse: verse }),
  navigateToChapter: (book, chapter) => set({ currentBook: book, currentChapter: chapter, selectedVerse: null }),
}));
