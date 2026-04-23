import "./globals.css";
import type { Metadata } from "next";
import AIAgent from "@/components/AIAgent";

export const metadata: Metadata = {
  title: "Nervana AI",
  description: "MVP health dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <AIAgent />
      </body>
    </html>
  );
}
