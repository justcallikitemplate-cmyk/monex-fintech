import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Monex — Designed for the Future",
  description:
    "Monex isn’t just a bank—it’s a financial companion built for the digital age. Whether you’re saving, investing, or spending, Monex makes money work for you.",
  metadataBase: new URL("https://monex-app.vercel.app"),
  openGraph: {
    title: "Monex — Designed for the Future",
    description:
      "Monex isn’t just a bank—it’s a financial companion built for the digital age.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monex — Designed for the Future",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0B0E15",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-board)] text-[var(--text)] font-sans">
        {children}
      </body>
    </html>
  );
}
