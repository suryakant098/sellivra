import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sellivra | India's Curated B2B Inside Sales Talent Network",
  description:
    "Connect with curated B2B inside sales opportunities across India. Sellivra helps sales professionals get discovered by fast-growing companies.",
  keywords: [
    "B2B inside sales jobs India",
    "SDR jobs India",
    "Remote inside sales jobs",
    "Sales talent network",
    "B2B sales hiring India",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
  {children}
  <Toaster richColors position="top-right" />
</body>
    </html>
  );
}