import { describe, expect, it } from "vitest";

import { getProductById, products } from "@/lib/products";

describe("product catalog", () => {
  it("gives every product detail-page content", () => {
    for (const product of products) {
      expect(product.id).toMatch(/^[a-z0-9-]+$/);
      expect(product.detail.intro.length).toBeGreaterThan(0);
      expect(product.detail.benefits.length).toBeGreaterThanOrEqual(3);
      expect(product.detail.bestFor).not.toBe("");
      expect(product.images.length).toBeGreaterThanOrEqual(2);
      expect(product.askText).toContain(product.name);
    }
  });

  it("looks products up by their detail-page slug", () => {
    expect(getProductById("maziwa-mix")?.name).toBe("Maziwa Mix");
    expect(getProductById("supalick")?.name).toBe("Supalick");
    expect(getProductById("not-a-product")).toBeUndefined();
  });
});
