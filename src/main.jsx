import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ThemeState from "./Context/ThemeState.jsx";
import BalanceState from "./Context/BalanceState.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeState>
      <BalanceState>
        <App />
      </BalanceState>
    </ThemeState>
  </StrictMode>
);
