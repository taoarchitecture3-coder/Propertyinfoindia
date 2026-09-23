import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SessionProvider from "@/components/SessionProvider";

const archivo = Archivo({ 
  subsets: ["latin"], 
  weight: ["400", "600", "800"],
  variable: "--font-archivo" 
});

export const metadata: Metadata = {
  title: "PropertyInfoIndia - Smart Property Tools & Guides",
  description: "Comprehensive property information platform for India. Calculators, guides, legal templates, and city-specific data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} font-sans bg-background text-foreground`}>
        <SessionProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}
