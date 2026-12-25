import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { products } from "@/lib/products";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the products page for /products", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/products");

    expect(matches.at(-1)?.routeId).toBe("/products");
  });

  it("matches a detail page for every product slug", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const product of products) {
      const matches = router.matchRoutes(`/products/${product.id}`);

      expect(matches.at(-1)?.routeId).toBe("/products/$slug");
    }
  });

  it("does not match detail pages for unknown product slugs", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/products/not-a-product");

    expect(matches.at(-1)?.routeId).toBe(rootRouteId);
  });
});
