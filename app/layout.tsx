import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import { Atmosphere } from "@/components/atmosphere";
import { profile, siteUrl } from "@/lib/content";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  givenName: profile.given,
  familyName: profile.family,
  jobTitle: profile.role,
  description: profile.summary,
  url: siteUrl,
  email: profile.email,
  telephone: profile.phone,
  sameAs: [profile.linkedin, profile.github],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kehinde Fagbenro — Frontend Engineer",
  description:
    "Kehinde Fagbenro makes interfaces that behave, in React, TypeScript, and Vue, with a little on-chain work when the story needs a wallet.",
  authors: [{ name: "Kehinde Fagbenro", url: siteUrl }],
  verification: {
    google: "6Ggb9CbOkvy5m1RTBvVvp6fw-E48_rVveU6Gd3O3w8M",
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kehinde Fagbenro — Frontend Engineer",
    description:
      "Interfaces with a pulse. React, TypeScript, and Vue, plus a little on-chain work.",
    url: siteUrl,
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Kehinde Fagbenro — Frontend Engineer",
    description:
      "Interfaces with a pulse. React, TypeScript, and Vue, plus a little on-chain work.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Atmosphere />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
