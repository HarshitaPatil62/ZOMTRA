import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "./_form";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      sub="Login with your phone or email — we'll handle the rest."
      footer={{ q: "New to ZOMTRA?", linkText: "Create an account", href: "/signup" }}
    >
      <LoginForm />
    </AuthShell>
  );
}
