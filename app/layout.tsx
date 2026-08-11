import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://andrii-sulzhyk-portfolio.a-sulzhyk.chatgpt.site"),
  title: "Andrii Sulzhyk — Senior Frontend Engineer",
  description: "Senior Frontend Engineer building clear, reliable interfaces for complex products in fintech, healthcare, and e-commerce.",
  openGraph: {
    title: "Andrii Sulzhyk — Senior Frontend Engineer",
    description: "Complexity, made clear.",
    type: "website",
    images: [{ url: "/og.png", width: 1672, height: 941, alt: "Andrii Sulzhyk — Senior Frontend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrii Sulzhyk — Senior Frontend Engineer",
    description: "Complexity, made clear.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}
