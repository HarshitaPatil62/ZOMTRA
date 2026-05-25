import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CrossBanner } from "@/components/cross-banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zomtra.example"),
  title: {
    default: "ZOMTRA — Food & Fashion in one app",
    template: "%s · ZOMTRA",
  },
  description:
    "ZOMTRA is a premium dual-mode commerce app — order food in 30 minutes and shop the latest streetwear, all from one beautifully designed experience.",
  keywords: [
    "food delivery",
    "fashion ecommerce",
    "Zomato alternative",
    "Myntra alternative",
    "ZOMTRA",
  ],
  openGraph: {
    title: "ZOMTRA — Food & Fashion in one app",
    description:
      "Order food and shop fashion in one premium app. Built with Next.js 16.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#08080e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CrossBanner />
        </Providers>
      </body>
    </html>
  );
}
