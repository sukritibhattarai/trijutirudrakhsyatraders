import { productById, type InquiryItem } from "@/lib/products";

const nprFormatter = new Intl.NumberFormat("en-NP", { maximumFractionDigits: 2 });

export function formatNpr(amount: number) {
  return `NPR ${nprFormatter.format(amount)}`;
}

export function bagPriceLabel(price: number) {
  return `${formatNpr(price)} + VAT per bag`;
}

export function bagSubtotal(items: InquiryItem[]) {
  return items.reduce<number | null>((subtotal, item) => {
    const product = productById(item.productId);
    if (subtotal === null || item.unit !== "Bags" || !product) return null;
    return subtotal + item.quantity * product.bagPriceNpr;
  }, items.length ? 0 : null);
}
