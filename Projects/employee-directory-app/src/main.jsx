import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import ErrorBoundary
from "./components/ErrorBoundary/ErrorBoundary";

import "./styles.css";
import {
  ThemeProvider,
} from "./context/ThemeContext";
import {
  EmployeeProvider,
} from "./context/EmployeeContext";

createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
<ErrorBoundary>
  <ThemeProvider>
    <EmployeeProvider>
      <App />
    </EmployeeProvider>
  </ThemeProvider>
</ErrorBoundary>
  </StrictMode>
);