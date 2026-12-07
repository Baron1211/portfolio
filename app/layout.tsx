import type { Metadata, Viewport } from "next";
import "@fontsource-variable/syne";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import { site } from "@/data/site";


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { title: "Jairo Viktor — Technology Entrepreneur & Lead Developer", description: site.intro, images: ["/images/portrait.jpg"] },
  title: "Jairo Viktor — Technology Entrepreneur & Lead Developer",
  description: "Jairo Viktor (Assian Victor Vinsaint) — technology entrepreneur, software engineer and creative technologist. I turn ideas into digital experiences, products and systems.",
};
export const viewport: Viewport = { themeColor: "#050507", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">
        <SmoothScroll>
          <Nav />
          <Cursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
