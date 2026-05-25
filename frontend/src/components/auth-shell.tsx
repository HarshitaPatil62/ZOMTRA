import Link from "next/link";

export function AuthShell({
  title,
  sub,
  footer,
  children,
}: {
  title: string;
  sub?: string;
  footer?: { q: string; linkText: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section className="relative mx-auto grid min-h-[80vh] max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden rounded-[2rem] border border-border lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-food via-brand to-fashion" />
        <div className="bg-noise absolute inset-0 opacity-50" />
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="relative flex h-full flex-col justify-between p-10 text-white">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold backdrop-blur-md">
              ✨ ZOMTRA
            </span>
            <h2 className="mt-6 font-display text-4xl font-black leading-tight md:text-5xl">
              One app for cravings.
              <br />
              One app for closets.
            </h2>
            <p className="mt-3 max-w-md text-white/85">
              Login to track orders, save favorites, and unlock weekly drops.
            </p>
          </div>
          <ul className="space-y-2 text-sm text-white/85">
            <li>🔒 Bank-grade security</li>
            <li>🎁 Personalised offers across food + fashion</li>
            <li>📦 One unified order history</li>
          </ul>
        </div>
      </div>

      <div className="flex items-center">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-black md:text-4xl">{title}</h1>
          {sub ? <p className="mt-2 text-sm text-muted">{sub}</p> : null}
          <div className="mt-7">{children}</div>
          {footer ? (
            <p className="mt-6 text-sm text-muted">
              {footer.q}{" "}
              <Link
                href={footer.href}
                className="font-bold text-foreground hover:underline"
              >
                {footer.linkText} →
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
