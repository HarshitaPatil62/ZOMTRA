import Link from "next/link";
import { AtSign, Globe, MessageCircle, Send } from "lucide-react";

const linkGroups = [
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Careers", "/careers"],
      ["Press", "/press"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Food",
    links: [
      ["Restaurants", "/food"],
      ["Track Order", "/track"],
      ["Offers", "/offers"],
      ["Become a Partner", "/partner"],
    ],
  },
  {
    title: "Fashion",
    links: [
      ["Men", "/fashion/men"],
      ["Women", "/fashion/women"],
      ["Kids", "/fashion/kids"],
      ["Wishlist", "/wishlist"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Support", "/support"],
      ["Returns", "/returns"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <span className="flex items-center gap-2 font-display text-2xl font-black">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-food via-brand to-fashion text-white">
              Z
            </span>
            <span className="text-gradient-brand">ZOMTRA</span>
          </span>
          <p className="mt-4 max-w-sm text-sm text-muted">
            One app, two cravings. Premium food delivery and fashion ecommerce —
            engineered for the way you actually shop.
          </p>
          <div className="mt-5 flex gap-2">
            {[AtSign, MessageCircle, Globe, Send].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-foreground hover:text-foreground"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {linkGroups.map((g) => (
          <div key={g.title} className="md:col-span-2">
            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">
              {g.title}
            </div>
            <ul className="flex flex-col gap-2 text-sm">
              {g.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-foreground/80 hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-5 text-xs text-muted md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} ZOMTRA Technologies Pvt Ltd</span>
          <span>Crafted with obsession in Mumbai · Built on Next.js 16</span>
        </div>
      </div>
    </footer>
  );
}
