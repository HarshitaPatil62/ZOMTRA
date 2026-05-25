const items = [
  "✨ 30 min food delivery",
  "🚀 Free returns on fashion",
  "💳 Pay with UPI · COD · Card",
  "🔥 Exclusive drops weekly",
  "📦 Live order tracking",
  "🌙 Premium dark UI",
  "🤖 AI recommendations",
  "🏷️ Verified deals only",
];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/40 py-4">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap px-4 text-sm font-medium text-muted">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="inline-flex items-center gap-2">
            <span className="text-foreground">{it}</span>
            <span className="h-1 w-1 rounded-full bg-brand/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
