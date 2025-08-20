import type { Metadata } from "next";
import "./globals.css";
import Background from "@/components/Background";
import { Inter, Poppins, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quote",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-poppins"
})
export const metadata: Metadata = {
  title: "Steam Burn",
  icons: {
    icon: "/steamroasted.ico"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} ${playfair.variable} antialiased`}
      >
        <Background/>
        {children}
      </body>
    </html>
  );
}
