import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <span className="font-display text-[10rem] font-black leading-none">
        <span className="text-gradient-brand">404</span>
      </span>
      <h1 className="mt-2 font-display text-3xl font-black md:text-4xl">
        That page is on its delivery break.
      </h1>
      <p className="mt-2 max-w-md text-muted">
        Maybe the rider missed the address. While we figure it out — order
        something delicious, or treat yourself to a hoodie.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/food" className="btn-primary">Order food</Link>
        <Link href="/fashion" className="btn-ghost">Shop fashion</Link>
      </div>
    </section>
  );
}
