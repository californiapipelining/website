import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar"; // Corrected import path
import Footer from "./components/Footer";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "SD Piping - Cured-In-Place Pipelining Services",
  description: "Expert CIPP solutions for trenchless pipe repair.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        <main style={{ paddingTop: '80px', paddingBottom: '80px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
