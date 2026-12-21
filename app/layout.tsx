import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import { LeadFormProvider } from "@/components/LeadFormProvider";
import JsonLd from "@/components/JsonLd";
import { localBusinessSchema } from "@/lib/schema";
import { FIRM, SITE_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${FIRM.name} | ${FIRM.tagline} in Orland Park, IL`,
    template: `%s | ${FIRM.name}`,
  },
  description:
    "Chicagoland Real Estate Law Offices provides trusted real estate legal representation for buyers, sellers, landlords, and investors across Orland Park and the Chicago suburbs.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: FIRM.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <JsonLd data={localBusinessSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-charcoal-900 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <LeadFormProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 pb-16 focus:outline-none lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
        </LeadFormProvider>
      </body>
    </html>
  );
}
