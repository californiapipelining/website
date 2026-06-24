import type { Metadata } from "next";
import { Open_Sans, Lora, Poppins } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const openSans = Open_Sans({ subsets: ["latin"], variable: '--font-open-sans' });
const lora = Lora({ subsets: ["latin"], variable: '--font-lora' });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], variable: '--font-poppins' });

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
      <body className={`${openSans.variable} ${lora.variable} ${poppins.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
