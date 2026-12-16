import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { App } from "./App";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "en";
});

afterEach(() => {
  cleanup();
});

/** Render app pada hash route tertentu. */
function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe("smoke test routing", () => {
  test("landing page tampil di root", async () => {
    renderAt("#/");
    expect(
      await screen.findByRole("heading", { level: 1 }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("halaman docs getting started", async () => {
    renderAt("#/docs");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Introduction" }, { timeout: 5000 }),
    ).toBeTruthy();
    expect(
      (await screen.findAllByRole("button", { name: "Design Tokens" }, { timeout: 5000 })).length,
    ).toBeGreaterThan(0);
  });

  test("halaman docs section tokens", async () => {
    renderAt("#/docs/tokens");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Design Tokens" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("halaman docs components menampilkan referensi komponen", async () => {
    renderAt("#/docs/components");
    expect(
      await screen.findByRole("heading", { level: 1, name: /Components/ }, { timeout: 5000 }),
    ).toBeTruthy();
    // Daftar komponen ada di sidebar kiri dan setiap artikel punya anchor.
    expect(
      (await screen.findAllByRole("button", { name: "Button" }, { timeout: 5000 })).length,
    ).toBeGreaterThan(0);
  });

  test("dashboard preview tampil di /preview", async () => {
    renderAt("#/preview");
    expect(
      await screen.findByRole("heading", { level: 1 }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke daftar transaksi", async () => {
    renderAt("#/preview/transactions");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Transactions" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke detail user", async () => {
    renderAt("#/preview/users/USR-1001");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Ayu Lestari" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke detail transaksi dengan ID berisi #", async () => {
    renderAt("#/preview/transactions/%23TRX-78492");
    expect(
      await screen.findByRole("heading", { level: 1, name: "#TRX-78492" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke template email", async () => {
    renderAt("#/preview/mail/welcome");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Hi Ayu, welcome aboard!" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("halaman CMS posts tampil", async () => {
    renderAt("#/preview/cms/posts");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Posts" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("halaman editor artikel baru menampilkan RichTextEditor", async () => {
    renderAt("#/preview/cms/posts/new");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Write a new post" }, { timeout: 5000 }),
    ).toBeTruthy();
    expect(await screen.findByRole("textbox", { name: "Content" }, { timeout: 5000 })).toBeTruthy();
  });

  test("halaman theme playground tampil", async () => {
    renderAt("#/preview/theme");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Theme Playground" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("halaman docs rich text editor tampil", async () => {
    renderAt("#/docs/rich-text-editor");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Rich Text Editor" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("route lama diarahkan ulang ke preview", async () => {
    renderAt("#/transactions");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Transactions" }, { timeout: 5000 }),
    ).toBeTruthy();
  });
});
