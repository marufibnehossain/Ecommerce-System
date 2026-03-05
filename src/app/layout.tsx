import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { Lato } from "next/font/google";
import localFont from "next/font/local";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import StoreShell from "@/components/StoreShell";

/** Primary typeface: Neue Montreal for all text (body + headings). */
const neueMontreal = localFont({
  src: [
    { path: "./fonts/NeueMontreal-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/NeueMontreal-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/NeueMontreal-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/NeueMontreal-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

/** Lato: use font-lato where needed later. */
const latoFont = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — Online Store`,
  description: siteConfig.tagline,
  icons: {
    icon: siteConfig.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neueMontreal.variable} ${latoFont.variable}`}>
      <body className="min-h-screen flex flex-col">
        <NextTopLoader color="#CFFF40" height={3} showSpinner={false} />
        <SessionProvider>
          <StoreShell>{children}</StoreShell>
        </SessionProvider>
      </body>
    </html>
  );
}
