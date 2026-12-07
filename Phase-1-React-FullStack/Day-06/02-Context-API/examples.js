import {
  createContext,
  useContext,
  useState,
} from "react";

// Create Context

const ThemeContext =
  createContext();

// Create Provider

function ThemeProvider({
  children,
}) {
  const [theme, setTheme] =
    useState("light");

  const toggleTheme = () => {
    setTheme(
      theme === "light"
        ? "dark"
        : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Component Consuming Context

function Navbar() {
  const {
    theme,
    toggleTheme,
  } = useContext(
    ThemeContext
  );

  return (
    <div>
      <h3>
        Current Theme: {theme}
      </h3>

      <button
        onClick={toggleTheme}
      >
        Toggle Theme
      </button>
    </div>
  );
}

// App Component

function App() {
  return (
    <ThemeProvider>
      <Navbar />
    </ThemeProvider>
  );
}

export default App;