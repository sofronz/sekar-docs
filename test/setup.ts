import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { mock } from "bun:test";
import * as React from "react";
import * as JsxRuntime from "react/jsx-runtime";
import path from "node:path";

/** Daftarkan DOM global untuk seluruh test Bun. */
GlobalRegistrator.register({ url: "http://localhost/" });

// @sofronzz/sekar-ui saat dev di-link dari folder lokal (symlink), sehingga
// resolusi dari realpath-nya mengambil salinan React milik repo sekar-ui
// (duplicate React -> "Invalid hook call"). Paksa semua import react dari
// package linked memakai salinan React preview.
const uiDir = path.resolve(import.meta.dir, "../node_modules/@sofronzz/sekar-ui/dist");
for (const target of ["react", "react/jsx-runtime"]) {
  const resolved = Bun.resolveSync(target, uiDir);
  mock.module(resolved, () => (target === "react" ? React : JsxRuntime));
}

// API browser yang belum lengkap di happy-dom.
Object.defineProperty(window, "scrollTo", { value: () => undefined, writable: true });
Element.prototype.scrollIntoView = () => undefined;
