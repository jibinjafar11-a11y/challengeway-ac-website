import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Challenge Way AC | Annual Maintenance & AC Services",
  description:
    "Challenge Way Air Conditioning & Refrigeration Maintenance LLC provides AC annual maintenance contracts, repair, installation, and HVAC services in Abu Dhabi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
