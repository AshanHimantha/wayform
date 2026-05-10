import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wayform Studio — Design that finds its Way.",
  description:
    "A design collective driven by strategic intent. Wayform Studio crafts UI/UX and visual systems that feel inevitable.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
