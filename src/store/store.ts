// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./BookSlice";
import favoritesReducer from "./favoritesSlice";
import readingListReducer from "./readingListSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    favorites: favoritesReducer,
    readingList: readingListReducer,
  },
});

// Export Type สำหรับ TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;