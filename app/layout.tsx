import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Press_Start_2P, Space_Grotesk } from "next/font/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-display-face", subsets: ["latin"], display: "swap" });
const body = Inter({ variable: "--font-body-face", subsets: ["latin"], display: "swap" });
// The game screen: an arcade pixel face, and a wide Archivo for the wordmark.
const pixel = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
  display: "block",
});
const wide = Archivo({ variable: "--font-wide", subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: "Under", template: "%s · Under" },
  description: "A daily guessing game. Get as close as you can without going over.",
  applicationName: "Under",
  appleWebApp: { capable: true, title: "Under", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  openGraph: {
    title: "Under",
    description: "A daily guessing game. Get as close as you can without going over.",
    siteName: "Under",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#10131a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${pixel.variable} ${wide.variable} antialiased`}
    >
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
