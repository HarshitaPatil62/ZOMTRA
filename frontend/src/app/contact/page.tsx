import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center">
        <span className="chip border-brand/30 bg-brand/10 text-brand">📞 Contact</span>
        <h1 className="mt-3 font-display text-4xl font-black md:text-6xl">
          We&apos;d love to hear from you
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-muted">
          Founders read every message. Average response time: under 4 hours.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          { Icon: Phone, t: "Call us", s: "+91 80 4040 5050" },
          { Icon: Mail, t: "Email", s: "hello@zomtra.example" },
          { Icon: MessageCircle, t: "Live chat", s: "9 AM — 11 PM, every day" },
        ].map((c) => (
          <div
            key={c.t}
            className="glass rounded-3xl p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand">
              <c.Icon className="h-5 w-5" />
            </span>
            <div className="mt-3 font-bold">{c.t}</div>
            <div className="text-sm text-muted">{c.s}</div>
          </div>
        ))}
      </div>

      <form className="mt-10 grid gap-4 rounded-[2rem] border border-border bg-surface p-6 md:grid-cols-2 md:p-10">
        <Field label="Your name" placeholder="Aarav Sharma" />
        <Field label="Email" placeholder="you@example.com" type="email" />
        <Field label="Subject" placeholder="Order issue, partnership..." className="md:col-span-2" />
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted">Message</span>
          <textarea
            rows={5}
            placeholder="Tell us what's up..."
            className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-foreground"
          />
        </label>
        <button type="submit" className="btn-primary md:col-span-2">
          Send message
        </button>
      </form>

      <div className="mt-8 flex items-center gap-2 text-xs text-muted">
        <MapPin className="h-3 w-3" /> Mumbai · Bengaluru · Delhi
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  className,
}: {
  label: string;
  placeholder: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1 ${className ?? ""}`}>
      <span className="text-xs font-bold uppercase tracking-wider text-muted">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-foreground"
      />
    </label>
  );
}
