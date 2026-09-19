import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const origin = siteUrl();

export const metadata: Metadata = {
  ...(origin
    ? { metadataBase: new URL(origin), alternates: { canonical: origin } }
    : {}),
  title: "Andrii Sulzhyk — Senior Frontend Engineer",
  description:
    "Software Engineer building production web applications with React, TypeScript, and Node.js across fintech, SaaS, and data visualization.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Andrii Sulzhyk — Senior Frontend Engineer",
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
              alt: "Andrii Sulzhyk — Senior Frontend Engineer",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: origin ? "summary_large_image" : "summary",
    title: "Andrii Sulzhyk — Senior Frontend Engineer",
    description: "Product engineering. React & TypeScript. Fintech & SaaS.",
    ...(origin ? { images: ["/og.png"] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
