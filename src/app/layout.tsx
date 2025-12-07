import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

export const metadata: Metadata = {
  title: "Souvik Karfa | Full Stack Developer Portfolio",
  description:
    "Portfolio website of Souvik Karfa - Full Stack Developer specializing in creating memorable web experiences, products, and brands.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "Portfolio",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Souvik Karfa" }],
  openGraph: {
    title: "Souvik Karfa | Full Stack Developer",
    description: "Creating memorable web experiences, products, and brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
