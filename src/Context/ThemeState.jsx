import { createContext, useContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeState({ children }) {
  const [theme, setTheme] = useState("dark");

  function DarkModeFun() {
    setTheme("dark");
  }

  function LightModeFun() {
    setTheme("light");
  }

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, DarkModeFun, LightModeFun }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeState;

export function useTheme() {
  return useContext(ThemeContext);
}
