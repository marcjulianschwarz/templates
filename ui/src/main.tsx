import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssThemeSwitcher } from "./CssThemeSwitcher";
// Base stylesheet: owns @tailwind + reset + the default theme tokens.
// Alternate themes are layered on top at runtime by <CssThemeSwitcher>.
import "./concepts/tokens/tokens.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <CssThemeSwitcher />
  </React.StrictMode>,
);
