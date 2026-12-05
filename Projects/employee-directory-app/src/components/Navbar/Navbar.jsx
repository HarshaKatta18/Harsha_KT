import { Link } from "react-router-dom";

import {
  useThemeContext,
} from "../../context/ThemeContext";

function Navbar() {
  const {
    theme,
    toggleTheme,
  } = useThemeContext();

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/employees">
        Employees
      </Link>

      <button
        className="theme-btn"
        onClick={toggleTheme}
      >
        {theme === "light"
          ? "🌙 Dark Mode"
          : "☀️ Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;