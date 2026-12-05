import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { FavoritesProvider } from "@/context/FavoritesContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
});

export const metadata = {
  title: "AURELLE | Luxury Perfume",
  description: "Rare essences. Quiet luxury. Discover the AURELLE collection.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} ${pinyon.variable}`}
    >
      <body>
        <FavoritesProvider>
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
        </FavoritesProvider>
      </body>
    </html>
  );
}