import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNIQUE-SIM Motorsports",
  description: "Premium iRacing team onepager for UNIQUE-SIM Motorsports.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
