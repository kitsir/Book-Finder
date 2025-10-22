// src/main.tsx
import './styles/index.css';
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { store } from "./store/store";
import { Provider } from "react-redux";

// Import Components
import App from "./App";
import Home from "./routes/Home";
import BookDetail from "./routes/BookDetail";
import Favorites from "./routes/Favorites";
import ReadingList from "./routes/ReadingList";
import About from "./routes/About";

// สร้าง Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "book/:id", element: <BookDetail /> },
      { path: "book/works/:id", element: <BookDetail /> }, // รองรับ works key
      { path: "favorites", element: <Favorites /> },
      { path: "reading-list", element: <ReadingList /> },
      { path: "about", element: <About /> },
    ],
  },
]);

// Render App
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);