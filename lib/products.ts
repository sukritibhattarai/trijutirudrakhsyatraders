export type Product = {
  id: string;
  name: string;
  category: "Cement" | "TMT Steel" | "Wire" | "Pipe" | "Roofing" | "Gabion" | "Steel Sheet" | "Steel Section";
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  imageFit: "contain" | "cover";
  variants: string[];
  units: string[];
  defaultUnit: string;
  bagPriceNpr: number;
  accent: string;
  tagline: string;
  highlights: string[];
  applications: string[];
  inquiryTips: string[];
};

export type InquiryItem = {
  productId: string;
  productName: string;
  variant: string;
  quantity: number;
  unit: string;
};

export const products: Product[] = [
  {
    id: "gajraj-cement",
    name: "Gajraj Cement",
    category: "Cement",
    description: "Request current availability for Gajraj OPC 43 Grade cement.",
    details: "Gajraj OPC 43 Grade cement can be requested for concrete work. Check that this grade matches the project engineer’s specification before ordering.",
    image: "/images/gajraj-opc-cement.jpg",
    imageAlt: "Gajraj Premium OPC cement bag",
    imageFit: "contain",
    variants: ["OPC 43 Grade"],
    units: ["Bags", "Metric tons"],
    defaultUnit: "Bags",
    bagPriceNpr: 800,
    accent: "#c56a10",
    tagline: "Check current Gajraj OPC 43 Grade availability for your project.",
    highlights: ["OPC 43 Grade cement", "Small and bulk requirements"],
    applications: ["Home-building requirements", "Commercial project supply", "Concrete and masonry inquiries"],
    inquiryTips: ["Check that OPC 43 Grade matches your project requirements", "Enter the approximate bag quantity", "Add timing or delivery notes"],
  },
];

const legacyProductIds: Record<string, string> = {
  "giriraj-cement": "gajraj-cement",
};

export function productById(id: string) {
  const currentId = legacyProductIds[id] || id;
  return products.find((product) => product.id === currentId);
}
