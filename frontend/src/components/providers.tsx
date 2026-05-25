"use client";

import { ThemeProvider } from "next-themes";
import { CartProvider } from "@/components/cart-store";
import { WishlistProvider } from "@/components/wishlist-store";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>{children}</CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
