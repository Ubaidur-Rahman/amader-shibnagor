import "./globals.css";
import { Toaster } from "react-hot-toast";

import { hind, inter } from "./fonts";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body
        className={`${hind.variable} ${inter.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
