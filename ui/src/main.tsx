import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssThemeSwitcher } from "./CssThemeSwitcher";
// Entry stylesheet: Tailwind directives + tokens (:root vars) + base (reset).
// Alternate themes are layered on top at runtime by <CssThemeSwitcher>.
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <CssThemeSwitcher />
  </React.StrictMode>,
);
