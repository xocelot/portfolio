import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

const title = "Juan Villarreal | Technical Software Video Creator, DevRel & Web3 Growth";
const description = "DevRel and Web3 growth operator with a software engineering background. Technical videos and developer tutorials on agentic workflows, MCP servers, coding agents and AI developer tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-xocelot.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "en_US", siteName: "Juan Villarreal" },
  twitter: { card: "summary", title, description, creator: "@juancetor" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
