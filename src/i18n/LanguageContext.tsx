import { useEffect, useMemo, useState } from "react";
import {
  getCurrentLanguage,
  LANGUAGE_STORAGE_KEY,
  type Language,
} from "./language";

import { LanguageContext } from "./languageContextValue";

export function LanguageProvider({ children }: React.PropsWithChildren) {
  const [language, setLanguageState] = useState<Language>(getCurrentLanguage);

  useEffect(() => {
    document.documentElement.lang = language === "ja" ? "ja" : "zh-CN";
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage: setLanguageState,
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
