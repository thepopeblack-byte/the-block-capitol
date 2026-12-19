import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const storageKey = "blockcapitol-theme";

function readPreference() {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export default function ThemeToggle() {
  const [preference, setPreference] = useState(readPreference);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const root = document.documentElement;
      root.dataset.theme = preference ?? (system.matches ? "dark" : "light");
      const scheme = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      if (scheme) scheme.content = root.dataset.theme;
      const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (bar) bar.content = getComputedStyle(root).backgroundColor;
    };
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setPreference(readPreference());
    };

    apply();
    if (!preference) system.addEventListener("change", apply);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", apply);
      window.removeEventListener("storage", sync);
    };
  }, [preference]);

  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setPreference(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Keep the choice in memory when browser storage is unavailable.
    }
  }

  return (
    <button type="button" className="theme-toggle" title="Switch theme" onClick={toggle}>
      <span className="switch-to-dark">
        <Moon size={19} aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="switch-to-light">
        <Sun size={21} aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
