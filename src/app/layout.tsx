import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Michael Ridley | Stand-Up Comedian & Podcaster",
    template: "%s | Michael Ridley",
  },
  description:
    "Austin-based stand-up comedian Michael Ridley, aka The Frogman. Get tour dates, listen to Radio Ridley Radio podcast, and more.",
  keywords: [
    "Michael Ridley",
    "The Frogman",
    "Austin comedian",
    "stand-up comedy",
    "Radio Ridley Radio",
    "Banana Phone podcast",
  ],
  authors: [{ name: "Michael Ridley" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Michael Ridley Comedy",
    title: "Michael Ridley | Stand-Up Comedian & Podcaster",
    description:
      "Austin-based stand-up comedian Michael Ridley, aka The Frogman. Get tour dates, listen to Radio Ridley Radio podcast, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Ridley | Stand-Up Comedian & Podcaster",
    description:
      "Austin-based stand-up comedian Michael Ridley, aka The Frogman.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${bebasNeue.variable} font-sans antialiased`}
      >
        <Header />
        <div className="pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
