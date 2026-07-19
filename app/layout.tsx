import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource/charis-sil/400.css";
import "@fontsource/charis-sil/400-italic.css";
import "@fontsource/charis-sil/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://winday.io"),
  title: {
    default: "Winday Data — Make Paid Media Management your unfair advantage",
    template: "%s · Winday Data",
  },
  description:
    "The cockpit for independent paid media, growth managers and media buyers. Connect every platform, run every client from one place, and never overspend a budget again.",
  keywords: [
    "paid media",
    "media buying",
    "growth marketing",
    "budget pacing",
    "LinkedIn Ads",
    "Google Ads",
    "Reddit Ads",
    "MCP",
    "marketing analytics",
  ],
  openGraph: {
    title: "Winday Data — Make Paid Media Management your unfair advantage",
    description:
      "The cockpit for independent paid media, growth managers and media buyers.",
    type: "website",
    siteName: "Winday Data",
  },
  twitter: {
    card: "summary_large_image",
    title: "Winday Data",
    description:
      "Make Paid Media Management your unfair advantage.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-page text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
