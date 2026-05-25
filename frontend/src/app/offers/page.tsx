import type { Metadata } from "next";
import { OffersBanner } from "@/components/sections/offers-banner";
import { FlashSale } from "@/components/sections/flash-sale";

export const metadata: Metadata = { title: "Offers & Coupons" };

export default function OffersPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-rose-500/15 via-amber-500/10 to-fuchsia-500/15">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <span className="chip border-brand/30 bg-brand/10 text-brand">
            🎁 Live offers
          </span>
          <h1 className="mt-3 font-display text-4xl font-black md:text-6xl">
            Save more across food & fashion
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            All the active codes — tap any to copy, then apply at checkout.
          </p>
        </div>
      </section>

      <FlashSale />
      <OffersBanner />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold">Bank offers</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            { bank: "HDFC", offer: "10% extra off on orders above ₹1499" },
            { bank: "ICICI", offer: "Flat ₹150 cashback on UPI payments" },
            { bank: "AMEX", offer: "5% reward points across all categories" },
          ].map((b) => (
            <div
              key={b.bank}
              className="rounded-3xl border border-border bg-surface p-5"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-muted">
                {b.bank} Cards
              </div>
              <div className="mt-1 font-display text-lg font-bold">
                {b.offer}
              </div>
              <button className="mt-3 text-xs font-semibold text-brand hover:underline">
                T&Cs apply →
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
