import "./globals.css";
import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import Nav from "./components/nav";

const inter = Inter({ subsets: ["latin"] });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

const description =
  "Software engineer at Amazon, building in AI safety. Learning the technical side of AI safety, starting with evals and deception detection.";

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
