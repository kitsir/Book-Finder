// src/App.tsx
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div data-theme="cupcake" className="min-h-screen bg-base-200">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 min-h-[calc(100vh-200px)]">
        <Outlet />
      </main>

      <footer className="footer footer-center p-6 bg-white border-t border-gray-200 text-gray-700 mt-10">
        <aside>
          <p className="font-bold text-lg text-gray-900">
            © {new Date().getFullYear()} BookFinder — Powered by Google Books API
          </p>
          <p className="text-sm text-gray-600">Development Team</p>
        </aside>
      </footer>
    </div>
  );
}