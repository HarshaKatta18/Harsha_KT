import { Link } from "react-router-dom";

import {
  useThemeContext,
} from "../../context/ThemeContext";
import Button from
"../common/Button/Button";

function Navbar() {
  const {
    theme,
    toggleTheme,
  } = useThemeContext();

  const handleResetData = () => {
    const confirmReset =
      window.confirm(
        "Are you sure you want to restore the original employee data?"
      );

    if (confirmReset) {
      localStorage.removeItem(
        "employees"
      );

      window.location.reload();
    }
  };

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/employees">
        Employees
      </Link>

      <Button
        className="theme-btn"
        onClick={toggleTheme}
      >
        {theme === "light"
          ? "🌙 Dark Mode"
          : "☀️ Light Mode"}
      </Button>

      <Button
        className="reset-btn"
        onClick={
          handleResetData
        }
      >
        🔄 Reset Data
      </Button>
    </nav>
  );
}

export default Navbar;