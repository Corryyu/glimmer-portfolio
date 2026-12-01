import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "glimmer-portfolio-theme";

function getInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
  return "light";
}

/** 亮色 / 深色主题切换 Hook，持久化到 localStorage。 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = themeColor.dataset[theme] ?? themeColor.content;
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // 隐私模式下忽略存储异常
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return { theme, setTheme, toggleTheme };
}
