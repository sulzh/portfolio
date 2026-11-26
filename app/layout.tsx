import type { Metadata } from "next";
import Script from "next/script";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const origin = siteUrl();

export const metadata: Metadata = {
  ...(origin
    ? { metadataBase: new URL(origin), alternates: { canonical: origin } }
    : {}),
  title: "Andrii Sulzhyk | Software Engineer",
  description:
    "Software Engineer building production web applications with React, TypeScript, and Node.js across fintech, SaaS, and data visualization.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Andrii Sulzhyk | Software Engineer",
    description: "Product engineering. React & TypeScript. Fintech & SaaS.",
    type: "website",
    ...(origin
      ? {
          url: origin,
          images: [
            {
              url: "/og.png",
              width: 1672,
              height: 941,
              alt: "Andrii Sulzhyk | Software Engineer",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: origin ? "summary_large_image" : "summary",
    title: "Andrii Sulzhyk | Software Engineer",
    description: "Product engineering. React & TypeScript. Fintech & SaaS.",
    ...(origin ? { images: ["/og.png"] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K4JW4WSV"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
