// src/store/readingListSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Book } from "../types/book";

export type ReadingStatus = "want-to-read" | "reading" | "finished";

export type ReadingItem = {
  book: Book;
  status: ReadingStatus;
  addedAt: string;
  progress?: number;
  notes?: string;
};

const STORAGE_KEY = "reading_list";

const loadFromStorage = (): ReadingItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items: ReadingItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

interface ReadingListState {
  items: ReadingItem[];
}

const initialState: ReadingListState = {
  items: loadFromStorage(),
};

const readingListSlice = createSlice({
  name: "readingList",
  initialState,
  reducers: {
    addToReadingList: (
      state,
      action: PayloadAction<{ book: Book; status: ReadingStatus }>
    ) => {
      const { book, status } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.book.id === book.id
      );

      if (existingIndex !== -1) {
        // อัปเดตสถานะถ้ามีอยู่แล้ว
        state.items[existingIndex].status = status;
      } else {
        // เพิ่มใหม่
        state.items.push({
          book,
          status,
          addedAt: new Date().toISOString(),
          progress: status === "reading" ? 0 : undefined,
        });
      }
      saveToStorage(state.items);
    },

    removeFromReadingList: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.book.id !== action.payload
      );
      saveToStorage(state.items);
    },

    updateProgress: (
      state,
      action: PayloadAction<{ bookId: string; progress: number }>
    ) => {
      const item = state.items.find(
        (i) => i.book.id === action.payload.bookId
      );
      if (item) {
        item.progress = action.payload.progress;
        saveToStorage(state.items);
      }
    },

    updateNotes: (
      state,
      action: PayloadAction<{ bookId: string; notes: string }>
    ) => {
      const item = state.items.find(
        (i) => i.book.id === action.payload.bookId
      );
      if (item) {
        item.notes = action.payload.notes;
        saveToStorage(state.items);
      }
    },

    updateStatus: (
      state,
      action: PayloadAction<{ bookId: string; status: ReadingStatus }>
    ) => {
      const item = state.items.find(
        (i) => i.book.id === action.payload.bookId
      );
      if (item) {
        item.status = action.payload.status;
        if (action.payload.status === "finished") {
          item.progress = 100;
        }
        saveToStorage(state.items);
      }
    },
  },
});

export const {
  addToReadingList,
  removeFromReadingList,
  updateProgress,
  updateNotes,
  updateStatus,
} = readingListSlice.actions;

export default readingListSlice.reducer;