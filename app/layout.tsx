
import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import { ThemeProvider } from "@/app/context/ThemeContext";
import ThemeToggle from "@/app/components/ThemeToggle/ThemeToggle";

const openSans = Open_Sans({ subsets: ["latin"], variable: '--font-secondary' });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: '--font-primary' });

export const metadata: Metadata = {
  title: "California Pipelining - Cured-In-Place Pipelining Services",
  description: "Expert CIPP solutions for trenchless pipe repair.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${poppins.variable}`}>
        <ThemeProvider>
          <Navbar />
          <main style={{ paddingTop: 'var(--navbar-height)' }}>{children}</main>
          <Footer />
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
