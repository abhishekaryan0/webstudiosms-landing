import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "WebstudioSMS | Bulk SMS, OTP & SMS Gateway API Provider in Nepal",
  description:
    "Reliable Bulk SMS, OTP, HTTP API, and SMPP v3.4 messaging platform in Nepal with direct NTC & Ncell connectivity for apps, e-commerce, banks, schools, and software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-slate-800 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
