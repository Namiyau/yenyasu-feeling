import { HashRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AppHeader } from "./components/AppHeader";
import { LanguageProvider } from "./i18n/LanguageContext";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage }))
);
const SelectPage = lazy(() =>
  import("./pages/SelectPage").then((module) => ({ default: module.SelectPage }))
);
const TokyoResultPage = lazy(() =>
  import("./pages/TokyoResultPage").then((module) => ({
    default: module.TokyoResultPage,
  }))
);

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppHeader />
      <Suspense
        fallback={
          <main className="page">
            <section className="panel">页面加载中… / 読み込み中…</section>
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/select" element={<SelectPage />} />
          <Route path="/result/tokyo" element={<TokyoResultPage />} />
        </Routes>
      </Suspense>
      </HashRouter>
    </LanguageProvider>
  );
}
