import React, { useContext } from "react";
import BalanceContext from "../Context/BalanceContext";
import { useTheme } from "../Context/ThemeState";
import { Moon, Sun } from "lucide-react";

function Navbar() {
  const { balance } = useContext(BalanceContext);
  const { theme, DarkModeFun, LightModeFun } = useTheme();

  function themeChanger() {
    if (theme === "dark") {
      LightModeFun();
    } else {
      DarkModeFun();
    }
  }

  return (
    <nav className="bg-white dark:bg-gray-700 w-full border-b border-gray-200 dark:border-gray-600">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto py-4 px-10">
        <div className="flex items-center space-x-3">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="Logo"
          />
          <span className="text-2xl font-semibold text-gray-900 dark:text-white">
            counterApp
          </span>
        </div>

        <div className="flex items-center gap-6">
          {/* Theme Toggle */}
          <span onClick={themeChanger} className="cursor-pointer">
            {theme === "light" ? (
              <Moon className="text-gray-800" />
            ) : (
              <Sun className="text-yellow-400" />
            )}
          </span>

          {/* Balance Button */}
          <button className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 font-medium rounded-lg text-sm px-5 py-2.5">
            Balance: <span>{balance}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
