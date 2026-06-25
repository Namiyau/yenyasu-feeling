import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import type { Language } from "../i18n/language";

const navItems: Record<Language, { path: string; label: string }[]> = {
  zh: [
    { path: "/", label: "首页" },
    { path: "/select", label: "选择条件" },
    { path: "/result/tokyo", label: "查看结果" },
  ],
  ja: [
    { path: "/", label: "ホーム" },
    { path: "/select", label: "条件入力" },
    { path: "/result/tokyo", label: "結果" },
  ],
};

function isActivePath(currentPath: string, itemPath: string) {
  if (itemPath === "/") {
    return currentPath === "/";
  }

  return currentPath.startsWith(itemPath);
}

export function AppHeader() {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand-link" aria-label="YenyasuFeeling">
          <span className="brand-title">YenyasuFeeling</span>
          <span className="brand-version">v0.9.6</span>
        </div>

        <nav
          className="top-nav progress-nav"
          aria-label={language === "ja" ? "現在の進行状況" : "当前进度"}
        >
          {navItems[language].map((item, index) => (
            <span
              key={item.path}
              className={
                isActivePath(location.pathname, item.path)
                  ? "top-nav-link progress-step active"
                  : "top-nav-link progress-step"
              }
            >
              <span className="step-number">{index + 1}</span>
              {item.label}
            </span>
          ))}
        </nav>

        <div className="language-switch" aria-label="Language switcher">
          <button
            type="button"
            className={language === "zh" ? "language-button active" : "language-button"}
            onClick={() => setLanguage("zh")}
          >
            中文
          </button>
          <button
            type="button"
            className={language === "ja" ? "language-button active" : "language-button"}
            onClick={() => setLanguage("ja")}
          >
            日本語
          </button>
        </div>
      </div>
    </header>
  );
}
