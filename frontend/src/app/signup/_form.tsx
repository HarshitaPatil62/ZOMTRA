"use client";

import { ArrowRight, Mail, Phone, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";

export function SignupForm() {
  const router = useRouter();
  const { push } = useToast();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        push({ title: "Account created", tone: "success" });
        router.push("/profile");
      }}
      className="space-y-4"
    >
      <Field icon={<User className="h-4 w-4 text-muted" />} label="Full name" placeholder="Aarav Sharma" />
      <Field icon={<Mail className="h-4 w-4 text-muted" />} label="Email" placeholder="you@example.com" type="email" />
      <Field icon={<Phone className="h-4 w-4 text-muted" />} label="Phone" placeholder="+91 98xxx xxxxx" />
      <label className="flex items-start gap-2 text-xs text-muted">
        <input type="checkbox" defaultChecked className="mt-0.5 accent-brand" />
        I agree to the Terms of Service and Privacy Policy.
      </label>
      <button type="submit" className="btn-primary w-full">
        Create account <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({
  icon,
  label,
  placeholder,
  type = "text",
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-muted">
        {label}
      </label>
      <div className="mt-1 flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3 transition focus-within:border-foreground">
        {icon}
        <input
          required
          type={type}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none"
        />
      </div>
    </div>
  );
}
