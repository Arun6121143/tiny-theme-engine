import { useEffect, useState } from "react";
import { ThemeEngine } from "../themeEngine";

let sharedEngine = null;

export function useTheme(config) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (!sharedEngine) sharedEngine = new ThemeEngine(config);
    setTheme(sharedEngine.currentTheme);
  }, [config]);

  const toggle = () => {
    const next = sharedEngine.toggle();
    setTheme(next);
  };

  return { theme, toggle };
}
