import React, { useEffect, useState } from "react";
import Home from "./components/home/home";

const THEME_KEY = "theme";

function getInitialDarkMode(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {
    // localStorage can be unavailable (e.g. privacy mode); fall through.
  }
  // No saved choice: follow the OS setting, defaulting to dark.
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? false : true;
}

function App() {
  const [enabled, setEnabledState] = useState(getInitialDarkMode);

  // Follow OS theme changes until the visitor picks a theme themselves.
  useEffect(() => {
    const query = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!query) return;
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(THEME_KEY)) return;
      } catch {
        // ignore
      }
      setEnabledState(e.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const setEnabled = (dark: boolean) => {
    setEnabledState(dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      // ignore
    }
  };

  return (
    <div className={`${enabled ? "dark h-full" : "h-full"}` }>
      <div className="h-full bg-white dark:bg-slate-800">
        <Home enabled={enabled} setEnabled={setEnabled}></Home>
      </div>
    </div>
  );
}

export default App;
