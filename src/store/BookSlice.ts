// src/store/booksSlice.ts
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { BooksResponse, Book } from '../types/book';

type BooksState = {
  items: Book[];
  total: number;
  offset: number;
  limit: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
  q: string;
};

const initialState: BooksState = {
  items: [],
  total: 0,
  offset: 0,
  limit: 20,
  status: 'idle',
  q: 'programming', // ตั้งค่าเริ่มต้นให้แสดงหนังสือทันที
};

/**
 * ดึงข้อมูลหนังสือจาก Google Books API
 */
export const fetchBooks = createAsyncThunk<
  BooksResponse,
  { q: string; offset?: number; limit?: number }
>('books/fetchGoogleBooks', async ({ q, offset = 0, limit = 20 }) => {
  const startIndex = offset;
  const maxResults = limit;
  
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&startIndex=${startIndex}&maxResults=${maxResults}`;
  
  const res = await fetch(url, { method: 'GET' });
  
  if (!res.ok) {
    throw new Error(`Google Books API error: ${res.status}`);
  }
  
  const data = await res.json();
  
  const items: Book[] = (data.items || []).map((item: any) => {
    const volumeInfo = item.volumeInfo;
    
    // ใช้รูปขนาดใหญ่สุดที่มี
    let cover = null;
    if (volumeInfo.imageLinks) {
      cover = volumeInfo.imageLinks.extraLarge ||
              volumeInfo.imageLinks.large ||
              volumeInfo.imageLinks.medium ||
              volumeInfo.imageLinks.thumbnail ||
              volumeInfo.imageLinks.smallThumbnail;
      
      // เปลี่ยนเป็น https และขอขนาดใหญ่ขึ้น
      if (cover) {
        cover = cover.replace('http:', 'https:').replace('&zoom=1', '&zoom=2');
      }
    }
    
    return {
      id: item.id,
      title: volumeInfo.title || '(No title)',
      author: volumeInfo.authors?.[0] || null,
      year: volumeInfo.publishedDate?.split('-')[0] || null,
      cover,
      rating: volumeInfo.averageRating || null,
    };
  });
  
  return {
    total: data.totalItems || 0,
    count: items.length,
    offset,
    limit,
    items,
  };
});

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.q = action.payload;
    },
    setPage(state, action: PayloadAction<{ offset: number; limit?: number }>) {
      state.offset = action.payload.offset;
      if (action.payload.limit) state.limit = action.payload.limit;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.offset = action.payload.offset;
        state.limit = action.payload.limit;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Fetch failed';
      });
  },
});

export const { setQuery, setPage } = booksSlice.actions;
export default booksSlice.reducer;