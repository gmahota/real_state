import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RealState — Find Your Perfect Property",
  description:
    "Discover premium properties for sale and rent. RealState connects buyers, renters and property owners with the best real estate opportunities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-zinc-100">{children}</body>
    </html>
  );
}
