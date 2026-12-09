import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

// Fraunces (SOFT axis) is the closest open font to the soft, flared serif of the logo.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-logo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://balisecretjungle.com"),
  title: {
    default: "Bali Secret Jungle | Private Jungle Retreat in Tabanan, Bali",
    template: "%s | Bali Secret Jungle",
  },
  description:
    "A private eco-retreat in Tabanan for slow living, nature, wellness and meaningful local experiences.",
  openGraph: {
    type: "website",
    siteName: "Bali Secret Jungle",
    images: [{ url: "/img/hero-1-1344.webp", width: 1344, height: 756 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1a0c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <div id="main" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <ScrollFx />
      </body>
    </html>
  );
}
