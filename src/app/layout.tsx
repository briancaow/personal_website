import "./globals.css";
import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import Nav from "./components/nav";

const inter = Inter({ subsets: ["latin"] });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

const description =
  "Software engineer at Amazon, building in AI safety. Working on evals, deception detection, and multi-agent collusion monitoring.";

export const metadata: Metadata = {
  metadataBase: new URL("https://briancao.me"),
  title: "Brian Cao",
  description,
  openGraph: {
    title: "Brian Cao",
    description,
    url: "/",
    siteName: "Brian Cao",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Brian Cao",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${serif.variable}`}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
