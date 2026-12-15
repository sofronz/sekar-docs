import { describe, expect, test } from "bun:test";
import { CATEGORIES, MEDIA, POSTS, POST_STATUSES } from "./cms";
import { products } from "./products";
import { transactions } from "./transactions";
import { managedUsers } from "./users";

describe("dataset transactions", () => {
  test("ID unik dan nominal konsisten", () => {
    const ids = new Set(transactions.map((item) => item.id));
    expect(ids.size).toBe(transactions.length);

    for (const item of transactions) {
      const subtotal = item.items.reduce((sum, line) => sum + line.price * line.qty, 0);
      expect(item.amount).toBe(subtotal + item.fee);
      expect(item.fee).toBeGreaterThanOrEqual(0);
      expect(item.events.length).toBeGreaterThan(0);
    }
  });

  test("status hanya memakai nilai yang dikenal UI", () => {
    const allowed = new Set(["success", "pending", "failed", "refunded"]);
    for (const item of transactions) expect(allowed.has(item.status)).toBe(true);
  });
});

describe("dataset products", () => {
  test("ID unik dan nilai stok/harga valid", () => {
    const ids = new Set(products.map((item) => item.id));
    expect(ids.size).toBe(products.length);

    for (const item of products) {
      expect(item.price).toBeGreaterThanOrEqual(0);
      expect(item.stock).toBeGreaterThanOrEqual(0);
      expect(item.salesHistory).toHaveLength(7);
    }
  });
});

describe("dataset users", () => {
  test("ID unik dan email valid", () => {
    const ids = new Set(managedUsers.map((item) => item.id));
    expect(ids.size).toBe(managedUsers.length);

    for (const item of managedUsers) {
      expect(item.email).toContain("@");
      expect(["active", "invited", "suspended"]).toContain(item.status);
    }
  });
});

describe("dataset cms", () => {
  test("post ID & slug unik, kategori valid, status dikenal", () => {
    const ids = new Set(POSTS.map((item) => item.id));
    const slugs = new Set(POSTS.map((item) => item.slug));
    const categoryIds = new Set(CATEGORIES.map((item) => item.id));
    expect(ids.size).toBe(POSTS.length);
    expect(slugs.size).toBe(POSTS.length);

    for (const post of POSTS) {
      expect(categoryIds.has(post.categoryId)).toBe(true);
      expect(POST_STATUSES).toContain(post.status);
      expect(post.title.id.length).toBeGreaterThan(0);
      expect(post.title.en.length).toBeGreaterThan(0);
      expect(post.views).toBeGreaterThanOrEqual(0);
    }
  });

  test("kategori ID & slug unik", () => {
    expect(new Set(CATEGORIES.map((item) => item.id)).size).toBe(CATEGORIES.length);
    expect(new Set(CATEGORIES.map((item) => item.slug)).size).toBe(CATEGORIES.length);
  });

  test("media ID unik dan kind dikenal", () => {
    expect(new Set(MEDIA.map((item) => item.id)).size).toBe(MEDIA.length);
    for (const media of MEDIA) {
      expect(["image", "document", "video"]).toContain(media.kind);
      expect(media.sizeKb).toBeGreaterThan(0);
    }
  });
});
