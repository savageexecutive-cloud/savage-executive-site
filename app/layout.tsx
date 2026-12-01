import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/constants";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Savage Executive | Wisdom for the weight you carry",
    template: "%s | Savage Executive",
  },
  description: SITE.description,
  metadataBase: new URL("https://savageexecutive.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Savage Executive",
    images: [
      {
        url: "/api/og?title=Savage%20Executive&subtitle=Wisdom%20for%20the%20weight%20you%20carry.",
        width: 1200,
        height: 630,
        alt: "Savage Executive, Steve Smith",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@SavageExec",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-primary text-bone font-body">
        <GoogleAnalytics gaId={SITE.ga4Id} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Savage Executive",
            url: SITE.url,
            logo: `${SITE.url}/images/logo.png`,
            description: SITE.description,
            founder: {
              "@type": "Person",
              name: "Steve Smith",
              jobTitle: "COO and Executive Pastor",
              url: `${SITE.url}/about`,
            },
            sameAs: [
              "https://x.com/SavageExec",
              "https://www.linkedin.com/in/savageexecutive/",
            ],
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
