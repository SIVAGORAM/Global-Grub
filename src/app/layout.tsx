import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SplashScreen from "@/components/SplashScreen";
import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";
import ScrollToTop from "@/components/ScrollToTop";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Globe Grub | Premium Multicuisine Buffet Restaurant in Hyderabad",
  description:
    "Experience a global gastronomical journey at The Globe Grub. Hyderabad's premium multicuisine buffet restaurant featuring international cuisines, live cooking stations, and exquisite desserts in Jubilee Hills.",
  keywords: [
    "buffet restaurant hyderabad",
    "multicuisine buffet",
    "jubilee hills restaurant",
    "premium dining hyderabad",
    "the globe grub",
    "best buffet hyderabad",
  ],
  openGraph: {
    title: "The Globe Grub | Premium Multicuisine Buffet Restaurant",
    description:
      "Discover flavors from around the world at Hyderabad's most premium buffet destination.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <SplashScreen />
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <BackToTop />
      </body>
    </html>
  );
}
