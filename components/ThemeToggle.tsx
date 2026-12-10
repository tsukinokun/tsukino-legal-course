"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("tsukino-law-theme", next);
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={toggle} aria-label="表示テーマを切り替える">
      {theme === "dark" ? "☀ ライト" : "☾ ダーク"}
    </button>
  );
}

/** 最初の描画前にテーマを決める（ちらつき防止） */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("tsukino-law-theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;
