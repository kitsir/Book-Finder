import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [theme, setTheme] = useState<string>(() => {
    // อ่านค่าธีมจาก localStorage ถ้ามี
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // อัปเดตธีมใน document และบันทึกลง localStorage
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          📚 BookFinder
        </Link>
      </div>

      <div className="flex-none gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `btn btn-ghost ${isActive ? "btn-active" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/reading-list"
          className={({ isActive }) =>
            `btn btn-ghost ${isActive ? "btn-active" : ""}`
          }
        >
          Reading List
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `btn btn-ghost ${isActive ? "btn-active" : ""}`
          }
        >
          Favorites
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `btn btn-ghost ${isActive ? "btn-active" : ""}`
          }
        >
          About
        </NavLink>

        {/* ปุ่มสลับธีม */}
        
      </div>
    </div>
  );
}
