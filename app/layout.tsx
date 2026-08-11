import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Design & Supply — Custom Closets for Your Space",
    template: "%s | Design & Supply",
  },
  description:
    "Walk-in closets, fitted wardrobes, dressing rooms and reach-in systems precision-built and installed in Addis Ababa. Book your free consultation.",
  keywords: [
    "custom closets",
    "walk-in wardrobe",
    "fitted wardrobe",
    "dressing room",
    "closet design",
    "Addis Ababa",
    "built-in closet",
    "reach-in closet",
  ],
  authors: [{ name: "Design & Supply" }],
  creator: "Design & Supply",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://designandsupply.com",
    title: "Design & Supply — Custom Closets for Your Space",
    description: "Precision-built walk-in closets, wardrobes and dressing rooms in Addis Ababa.",
    siteName: "Design & Supply",
  },
  twitter: {
    card: "summary_large_image",
    title: "Design & Supply — Custom Closets for Your Space",
    description: "Precision-built walk-in closets, wardrobes and dressing rooms in Addis Ababa.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfairDisplay.variable} ${dmSans.variable} font-body bg-brand-cream text-brand-espresso antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18384264067"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18384264067');
          `}
        </Script>
      </body>
    </html>
  );
}
