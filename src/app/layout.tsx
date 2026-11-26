import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExpatComm",
  description: "Trusted local knowledge and services for life abroad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
