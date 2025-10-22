import React from "react";
import { useTheme } from "./useTheme";

export function ThemeToggleButton({
  icons = { light: "🌞", dark: "🌙" },
  labels = { light: "Light Mode", dark: "Dark Mode" },
  transition = true,
  config
}) {
  const { theme, toggle } = useTheme(config);
  const isLight = theme === "light";

  const style = transition
    ? { transition: "all 0.3s ease", cursor: "pointer" }
    : { cursor: "pointer" };

  return (
    <button
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      onClick={toggle}
      style={{
        ...style,
        background: "var(--bg)",
        color: "var(--text)",
        border: "1px solid var(--text)",
        borderRadius: "8px",
        padding: "0.5rem 1rem"
      }}
    >
      <span style={{ marginRight: "0.5rem" }}>
        {isLight ? icons.light : icons.dark}
      </span>
      {isLight ? labels.light : labels.dark}
    </button>
  );
}
