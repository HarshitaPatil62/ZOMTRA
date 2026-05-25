import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { SignupForm } from "./_form";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your ZOMTRA"
      sub="Free forever. No spam. Cancel anytime."
      footer={{ q: "Already have an account?", linkText: "Login", href: "/login" }}
    >
      <SignupForm />
    </AuthShell>
  );
}
