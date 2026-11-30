import type { Metadata } from "next";
import { Barlow, Noto_Nastaliq_Urdu, Oswald } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["500", "600"],
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Amir Construction Group | Construction & Finishing in Gilgit",
  description:
    "Amir Construction Group (ACG) in Jutial, Gilgit. Construction, contracting, engineering, real estate, plumbing, electrical, painting, ceilings and renovation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${oswald.variable} ${urdu.variable}`}>
      <body>{children}</body>
    </html>
  );
}
