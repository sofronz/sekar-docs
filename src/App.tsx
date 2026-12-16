import * as React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { ContentState, ToastProvider, TooltipProvider } from "@sofronzz/sekar-ui";
import { LanguageProvider } from "./i18n";
import { LandingPage } from "./site/LandingPage";
import { LegacyOrNotFound, SiteLayout } from "./site/SiteLayout";
import { DocsLayout, DocsLoading } from "./site/docs/DocsLayout";
import { DocsPage } from "./site/docs/DocsPage";

const Shell = React.lazy(() =>
  import("./dashboard/Shell").then((module) => ({ default: module.Shell })),
);
const DocsComponents = React.lazy(() =>
  import("./site/docs/DocsComponents").then((module) => ({ default: module.DocsComponents })),
);

/** Fallback loading sederhana saat chunk dashboard/docs dimuat. */
function LoadingScreen() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl p-4">
      <div className="k-panel p-8">
        <ContentState state="loading" title="Loading…" />
      </div>
    </div>
  );
}

/**
 * Root aplikasi: provider global + router situs publik (landing & docs)
 * serta dashboard preview di bawah `/preview`.
 */
export function App() {
  return (
    <LanguageProvider>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <HashRouter>
            <Routes>
              <Route
                path="/preview/*"
                element={
                  <React.Suspense fallback={<LoadingScreen />}>
                    <Shell />
                  </React.Suspense>
                }
              />

              <Route element={<SiteLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/docs" element={<DocsLayout />}>
                  <Route index element={<DocsPage />} />
                  <Route
                    path="components"
                    element={
                      <React.Suspense fallback={<DocsLoading />}>
                        <DocsComponents />
                      </React.Suspense>
                    }
                  />
                  <Route path=":sectionId" element={<DocsPage />} />
                </Route>
                <Route path="*" element={<LegacyOrNotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ToastProvider>
      </TooltipProvider>
    </LanguageProvider>
  );
}
