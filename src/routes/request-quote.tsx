import { createFileRoute } from "@tanstack/react-router";
import { RequestQuoteScreen } from "@/features/quote";

type QuoteSearch = {
  type?: "services" | "products" | "both";
  product?: string;
  sku?: string;
  category?: string;
  service?: string;
  quantity?: number;
};

function searchText(value: unknown, maxLength = 300): string | undefined {
  return typeof value === "string" ? value.trim().slice(0, maxLength) || undefined : undefined;
}

export const Route = createFileRoute("/request-quote")({
  validateSearch: (search: Record<string, unknown>): QuoteSearch => {
    const quantity = Number(search.quantity);
    return {
      type: search.type === "services" || search.type === "products" || search.type === "both" ? search.type : undefined,
      product: searchText(search.product),
      sku: searchText(search.sku, 100),
      category: searchText(search.category, 160),
      service: searchText(search.service),
      quantity: Number.isSafeInteger(quantity) && quantity > 0 ? quantity : undefined,
    };
  },
  component: RequestQuoteScreen,
});
