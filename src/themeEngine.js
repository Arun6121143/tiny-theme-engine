export class ThemeEngine {
  constructor({ themes, default: defaultTheme = "light", key = "theme" }) {
    this.themes = themes;
    this.key = key;

    const saved = localStorage.getItem(key);
    this.current = saved && themes[saved] ? saved : defaultTheme;

    this.apply(this.current);
  }

  apply(name) {
    const theme = this.themes[name];
    if (!theme) return;

    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });

    this.current = name;
    localStorage.setItem(this.key, name);
  }

  toggle() {
    const keys = Object.keys(this.themes);
    const next = keys[(keys.indexOf(this.current) + 1) % keys.length];
    this.apply(next);
    return this.current;
  }

  get currentTheme() {
    return this.current;
  }
}
