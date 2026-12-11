import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Nunito } from "next/font/google";
import { Brilhos } from "@/components/Brilhos";
import { CeuMagico } from "@/components/CeuMagico";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const urlDoSite =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(urlDoSite),
  title: "Um convite pra você 💌",
  description: "Abre aí, é rapidinho ✨",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Um convite pra você 💌",
    description: "Abre aí, é rapidinho ✨",
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: "Convite 💌", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#120a2b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <CeuMagico />
        {children}
        <Brilhos />
      </body>
    </html>
  );
}
