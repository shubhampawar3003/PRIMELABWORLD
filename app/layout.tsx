import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Labora | Scientific Equipment & Lab Supplies",
  description: "Discover precision laboratory instruments, glassware and scientific supplies."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}