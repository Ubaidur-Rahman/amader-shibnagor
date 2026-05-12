import { Hind_Siliguri, Inter } from "next/font/google";

export const hind = Hind_Siliguri({
  subsets: ["bengali"],
  variable: "--font-hind",
  weight: ["400", "500", "600", "700"],
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
