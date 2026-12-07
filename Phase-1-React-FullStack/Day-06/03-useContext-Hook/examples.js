import {
  createContext,
  useContext,
} from "react";

// Create Context

const ThemeContext =
  createContext();

// Custom Hook

function useThemeContext() {
  return useContext(
    ThemeContext
  );
}

// Component Consuming Context

function Navbar() {
  const {
    theme,
    toggleTheme,
  } = useThemeContext();

  return (
    <button
      onClick={toggleTheme}
    >
      Current Theme:
      {theme}
    </button>
  );
}

// App

function App() {
  return (
    <ThemeContext.Provider
      value={{
        theme: "light",
        toggleTheme: () => {},
      }}
    >
      <Navbar />
    </ThemeContext.Provider>
  );
}

export default App;