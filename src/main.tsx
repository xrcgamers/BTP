import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import {
  applyTheme,
  getInitialTheme,
} from "./components/theme/ThemeBoot";
import "./index.css";

/*
 * Apply the saved/system theme before React mounts.
 * This substantially reduces the light/dark flash on first render.
 */
applyTheme(getInitialTheme());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
