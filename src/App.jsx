import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./Component/Navbar";
import Herosection from "./Component/Herosection";
import BalanceState from "./Context/BalanceState";
import ThemeState, { useTheme } from "./Context/ThemeState";

function App() {
  const { theme } = useTheme();
  const applyTheme = () => {
    const htmlTag = document.querySelector("html");
    htmlTag.classList.remove("dark", "light");
    htmlTag.classList.add(theme);
  };

  useEffect(applyTheme, [theme]);

  return (
    <div
      className="bg-gray-800  min-h-screen"
      style={{
        backgroundColor: `${theme == "light" ? "#F3F4F6" : "#1E2939"}`,
        color: `${theme == "light" ? "black" : "white"}`,
      }}
    >
      <Navbar />
      <Herosection />
    </div>
  );
}

export default App;
