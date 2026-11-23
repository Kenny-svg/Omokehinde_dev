import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { Atmosphere } from "@/components/atmosphere";
import { Nav } from "@/components/nav";
import { ScrollTop } from "@/components/scroll-top";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
});

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Kehinde Fagbenro — Frontend Engineer",
  description:
    "Kehinde Fagbenro makes interfaces that behave, in React, TypeScript, and Vue, with a little on-chain work when the story needs a wallet.",
  authors: [{ name: "Kehinde Fagbenro" }],
  openGraph: {
    title: "Kehinde Fagbenro — Frontend Engineer",
    description:
      "Interfaces with a pulse. React, TypeScript, and Vue, plus a little on-chain work.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="web2"
      suppressHydrationWarning
      className={`${fraunces.variable} ${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("kenhub-theme");if(t==="web3")document.documentElement.dataset.theme="web3"}catch(e){}`,
          }}
        />
        <Atmosphere />
        <SmoothScroll>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Nav />
          {children}
          <ScrollTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
