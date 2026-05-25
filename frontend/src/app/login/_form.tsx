"use client";

import { motion } from "motion/react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"id" | "otp">("id");
  const [mode, setMode] = useState<"phone" | "email">("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const { push } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "id") {
      setStep("otp");
      push({ title: "OTP sent", description: "Use 1234 to continue", tone: "success" });
    } else {
      if (otp.join("") === "1234") {
        push({ title: "Logged in", tone: "success" });
        router.push("/profile");
      } else {
        push({ title: "Invalid OTP", description: "Try 1234 in this demo" });
      }
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {step === "id" ? (
        <>
          <div className="flex gap-2 rounded-full border border-border bg-surface p-1 text-xs font-bold">
            {(["phone", "email"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  "flex-1 rounded-full py-2 transition",
                  mode === m
                    ? "bg-foreground text-background"
                    : "text-muted hover:text-foreground",
                )}
              >
                {m === "phone" ? "Phone" : "Email"}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-muted">
              {mode === "phone" ? "Mobile number" : "Email address"}
            </label>
            <div className="mt-1 flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3 transition focus-within:border-foreground">
              {mode === "phone" ? (
                <>
                  <Phone className="h-4 w-4 text-muted" />
                  <span className="text-sm font-semibold text-muted">+91</span>
                  <input
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98xxx xxxxx"
                    className="flex-1 bg-transparent text-sm outline-none"
                  />
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 text-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 bg-transparent text-sm outline-none"
                  />
                </>
              )}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full">
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm text-muted">
            We sent a 4-digit code to{" "}
            <span className="font-bold text-foreground">
              {mode === "phone" ? `+91 ${phone || "98xxx xxxxx"}` : email || "you@example.com"}
            </span>
          </p>
          <div className="mt-4 flex justify-center gap-3">
            {otp.map((d, i) => (
              <input
                key={i}
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  setOtp((prev) => prev.map((x, idx) => (idx === i ? v : x)));
                  if (v) {
                    const next = document.getElementById(`otp-${i + 1}`);
                    next?.focus();
                  }
                }}
                id={`otp-${i}`}
                className="h-14 w-12 rounded-2xl border border-border bg-surface text-center text-2xl font-bold outline-none focus:border-foreground"
              />
            ))}
          </div>
          <button type="submit" className="btn-primary mt-6 w-full">
            Verify <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setStep("id")}
            className="mt-3 block w-full text-xs text-muted hover:text-foreground"
          >
            ← Use a different {mode}
          </button>
        </motion.div>
      )}

      <div className="relative my-3 text-center">
        <span className="absolute inset-x-0 top-1/2 -z-10 h-px bg-border" />
        <span className="bg-background px-3 text-xs uppercase tracking-widest text-muted">
          or
        </span>
      </div>

      <button
        type="button"
        onClick={() => push({ title: "Google Sign-In", description: "Coming soon" })}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface py-3 text-sm font-semibold transition hover:border-foreground"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-amber-500 to-emerald-500" />
        Continue with Google
      </button>
    </form>
  );
}
