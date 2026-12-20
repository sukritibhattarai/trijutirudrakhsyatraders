"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Mail, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { bagPriceLabel, formatNpr } from "@/lib/pricing";
import type { Product } from "@/lib/products";

const sectionLinks: [string, string][] = [
  ["Product", "#product"],
  ["Details", "#details"],
  ["Delivery & payment", "#delivery"],
  ["FAQ", "#faq"],
];

const maxBags = 1_000_000;

export function ProductLandingPage({
  product,
  phone,
  email,
}: {
  product: Product;
  phone?: string;
  email: string;
}) {
  const router = useRouter();
  const [quantity, setQuantity] = useState("1");
  const bagCount = Number(quantity);
  const validQuantity = Number.isInteger(bagCount) && bagCount >= 1 && bagCount <= maxBags;
  const subtotal = validQuantity ? bagCount * product.bagPriceNpr : 0;
  const price = bagPriceLabel(product.bagPriceNpr);
  const grade = product.variants[0];

  function adjustQuantity(change: number) {
    const current = Number.isFinite(bagCount) ? Math.trunc(bagCount) : 1;
    setQuantity(String(Math.max(1, Math.min(maxBags, current + change))));
  }

  function continueToCheckout() {
    if (!validQuantity) return;
    const items = [{
      productId: product.id,
      productName: product.name,
      variant: grade,
      quantity: bagCount,
      unit: "Bags",
    }];
    router.push(`/checkout?${new URLSearchParams({ items: JSON.stringify(items) })}`);
  }

  const faqs = [
    ["What is the price per bag?", `The listed price is ${price}. The order summary shows the bag subtotal before VAT and delivery.`],
    ["How much does delivery cost?", "Share your project location at checkout. The office will confirm the delivery charge and timing for that location."],
    ["Can I request a bulk order?", "Yes. Enter the number of bags you need and include your preferred delivery date or project details at checkout."],
    ["How do I pay?", "The office will confirm availability, the final amount and any advance before sharing verified company bank instructions."],
  ];

  return (
    <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <SiteHeader phone={phone} links={sectionLinks} actionHref="#request-price" actionLabel="Order now" />
      <main id="main-content">
        <section id="product" className="relative scroll-mt-20 overflow-hidden bg-[#07182d] text-white">
          <div className="grid-texture absolute inset-0 opacity-70" />
          <div className="container-shell relative grid items-center gap-8 py-10 sm:gap-12 sm:py-14 lg:grid-cols-[1fr_1fr] lg:py-20">
            <div>
              <p className="eyebrow !text-[#f8bd52]">Construction cement</p>
              <h1 className="mt-5 max-w-xl text-[clamp(3rem,7vw,6rem)] font-black leading-[.94] tracking-[-.065em]">{product.name}</h1>
              <p className="mt-4 text-2xl font-bold text-slate-200">{grade}</p>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-300">Cement for concrete work where your project specification calls for OPC 43 Grade.</p>
              <p className="mt-7 text-2xl font-black text-[#f8bd52] sm:text-3xl">{price}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#request-price" className="btn-primary focus-ring">Order now</a>
                <a href="#details" className="btn-light focus-ring">Product details</a>
              </div>
            </div>
            <figure className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/15 bg-[#f4f6f8] shadow-2xl sm:aspect-[4/3]">
              <Image src={product.image} alt={product.imageAlt} fill fetchPriority="high" sizes="(max-width: 1023px) 92vw, 560px" className="object-contain p-7 sm:p-10" />
            </figure>
          </div>
        </section>

        <section id="request-price" className="scroll-mt-20 bg-[#f7f9fb] py-14 sm:py-20">
          <div className="container-shell grid gap-8 lg:grid-cols-[.86fr_1.14fr] lg:gap-14">
            <div>
              <h2 className="section-title">Order {product.name}</h2>
              <p className="section-copy mt-4">Choose how many bags you need. At checkout, share your contact details and exact delivery location.</p>
              <p className="mt-6 flex items-start gap-3 text-base leading-7 text-slate-600"><Truck className="mt-1 shrink-0 text-[#a65b00]" size={20} />The office confirms stock and delivery before accepting your order.</p>
            </div>

            <form onSubmit={(event) => { event.preventDefault(); continueToCheckout(); }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(12,36,66,.08)] sm:p-8">
              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <Image src={product.image} alt="" fill sizes="64px" className="object-contain p-1" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0c2442]">{product.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{grade} · {price}</p>
                </div>
              </div>

              <label htmlFor="bag-quantity" className="mt-6 block text-sm font-bold text-[#263b57]">Quantity (bags)</label>
              <div className="mt-2 inline-flex h-12 overflow-hidden rounded-xl border border-slate-300">
                <button type="button" onClick={() => adjustQuantity(-1)} className="focus-ring grid w-12 place-items-center text-[#0c2442]" aria-label="Remove one bag"><Minus size={18} /></button>
                <input id="bag-quantity" type="number" inputMode="numeric" required min={1} max={maxBags} step={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} aria-describedby="bag-subtotal" className="w-24 border-x border-slate-200 text-center font-extrabold text-[#0c2442] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a65b00]" />
                <button type="button" onClick={() => adjustQuantity(1)} className="focus-ring grid w-12 place-items-center text-[#0c2442]" aria-label="Add one bag"><Plus size={18} /></button>
              </div>

              <div id="bag-subtotal" className="mt-6 rounded-xl bg-[#fff4df] p-4" aria-live="polite">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-[#6d420f]">Bag subtotal before VAT</span>
                  <strong className="text-xl text-[#0c2442]">{validQuantity ? formatNpr(subtotal) : "—"}</strong>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#6d420f]">VAT applies. Delivery is confirmed for your project location.</p>
              </div>
              <button type="submit" disabled={!validQuantity} className="btn-primary focus-ring mt-5 w-full">Continue to checkout</button>
            </form>
          </div>
        </section>

        <section id="details" className="scroll-mt-20 bg-white py-14 sm:py-20">
          <div className="container-shell grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="section-title">Product details</h2>
              <p className="section-copy mt-4">{product.details}</p>
              <ul className="mt-6 space-y-3">
                {product.applications.map((application) => (
                  <li key={application} className="flex items-start gap-3 text-base text-slate-700"><Check className="mt-1 shrink-0 text-[#a65b00]" size={18} />{application}</li>
                ))}
              </ul>
            </div>
            <dl className="self-start rounded-2xl border border-slate-200 bg-[#f7f9fb] px-5 sm:px-7">
              {[["Product", product.name], ["Cement grade", grade], ["Order unit", "Bag"], ["Listed price", price]].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[1fr_1.3fr] gap-3 border-b border-slate-200 py-4 last:border-0">
                  <dt className="text-sm font-semibold text-slate-600">{label}</dt>
                  <dd className="text-sm font-extrabold text-[#0c2442]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="delivery" className="scroll-mt-20 bg-[#0c2442] py-14 text-white sm:py-20">
          <div className="container-shell">
            <h2 className="section-title">Delivery and payment</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Truck className="text-[#f8bd52]" size={24} />
                <h3 className="mt-4 text-xl font-extrabold">Delivery to your project site</h3>
                <p className="mt-2 text-base leading-7 text-slate-300">Share the exact address and any access restrictions. The office will confirm the delivery charge and schedule with you.</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <ShieldCheck className="text-[#f8bd52]" size={24} />
                <h3 className="mt-4 text-xl font-extrabold">Payment after office confirmation</h3>
                <p className="mt-2 text-base leading-7 text-slate-300">Submit your request online. Pay any agreed advance using verified company bank instructions after the office confirms the total.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 bg-[#f7f9fb] py-14 sm:py-20">
          <div className="container-shell grid gap-7 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <h2 className="section-title">Frequently asked questions</h2>
              <a href={`mailto:${email}`} className="focus-ring mt-5 inline-flex items-center gap-2 rounded text-base font-bold text-[#0c2442]"><Mail size={19} /> Email the office</a>
            </div>
            <div className="space-y-3">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group rounded-xl border border-slate-200 bg-white px-5">
                  <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-3 rounded py-4 text-base font-extrabold text-[#0c2442]">
                    {question}<ChevronDown size={18} className="shrink-0 group-open:rotate-180" />
                  </summary>
                  <p className="pb-4 text-base leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f59e0b] py-10 text-[#07182d] sm:py-14">
          <div className="container-shell flex flex-wrap items-center justify-between gap-5">
            <div><h2 className="text-3xl font-black tracking-tight">{product.name} · {grade}</h2><p className="mt-2 text-base font-semibold">{price}</p></div>
            <a href="#request-price" className="btn-light focus-ring">Order now</a>
          </div>
        </section>
      </main>
      <SiteFooter phone={phone} email={email} />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_25px_rgba(7,24,45,.12)] lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div><p className="text-sm font-extrabold">{product.name}</p><p className="mt-0.5 text-sm text-slate-600">{price}</p></div>
          <a href="#request-price" className="btn-primary focus-ring shrink-0 !min-h-11 !px-4 text-sm">Order now</a>
        </div>
      </div>
    </div>
  );
}
