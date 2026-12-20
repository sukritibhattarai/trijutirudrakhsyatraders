import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Gajraj Cement | Trijuti Rudrakshya Traders",
    template: "%s | Trijuti Rudrakshya Traders",
  },
  description:
    "Request a current quotation for Gajraj OPC 43 Grade cement in Nepal.",
  alternates: { canonical: "/" },
  applicationName: "Trijuti Rudrakshya Traders",
  authors: [{ name: "Trijuti Rudrakshya Traders Pvt. Ltd." }],
  category: "Construction materials",
  robots: { index: true, follow: true },
  icons: {
    icon: "/images/trijuti-rudrakshya-office-logo.jpeg",
    apple: "/images/trijuti-rudrakshya-office-logo.jpeg",
  },
  keywords: ["Gajraj Cement", "OPC 43 Grade", "cement quotation Kathmandu"],
  openGraph: {
    title: "Trijuti Rudrakshya Traders Pvt. Ltd.",
    description: "Request a quotation for Gajraj Cement based on grade, quantity and delivery location.",
    url: "/",
    siteName: "Trijuti Rudrakshya Traders Pvt. Ltd.",
    locale: "en_NP",
    type: "website",
    images: [{ url: "/images/gajraj-opc-cement.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trijuti Rudrakshya Traders Pvt. Ltd.",
    description: "Request a Gajraj Cement quotation from Trijuti Rudrakshya Traders.",
    images: ["/images/gajraj-opc-cement.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
