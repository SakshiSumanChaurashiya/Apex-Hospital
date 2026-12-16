
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import LocationButton from "@/components/LocationButton";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Apex Hospital",
  description: "Compassionate Care. Better Health. Brighter Future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <WhatsAppButton />
        <LocationButton />
        <Footer />
      </body>
    </html>
  );
}
