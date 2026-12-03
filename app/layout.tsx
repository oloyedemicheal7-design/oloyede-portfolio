import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { UIProvider } from "@/components/providers/ui-provider";
import { Intro } from "@/components/site/intro";
import { Cursor } from "@/components/site/cursor";
import { Nav } from "@/components/site/nav";
import { CommandMenu } from "@/components/site/command-menu";
import { RecruiterMode } from "@/components/site/recruiter-mode";
import { Assistant } from "@/components/site/assistant";
import { Footer } from "@/components/site/footer";
import { HashScroll } from "@/components/site/hash-scroll";
import { profile } from "@/lib/data";

const instrumentSerif = localFont({
  src: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oloyede-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Oloyede Micheal — Product Designer & AI Product Engineer",
    template: "%s · Oloyede Micheal",
  },
  description:
    "Oloyede Micheal is a Product Designer and AI Product Engineer turning complex problems into simple, meaningful digital products across fintech, enterprise software and AI.",
  keywords: [
    "Oloyede Micheal",
    "Product Designer",
    "AI Product Engineer",
    "Fintech Design",
    "Product Engineering",
    "Design Systems",
    "Enterprise UX",
    "Lagos Nigeria designer",
    "AI products",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Oloyede Micheal",
    title: "Oloyede Micheal — Product Designer & AI Product Engineer",
    description:
      "I design what matters. I build what works. Product design, fintech, enterprise software and AI-powered products.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Oloyede Micheal — Product Designer and AI Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@yourdesignpro1",
    title: "Oloyede Micheal — Product Designer & AI Product Engineer",
    description:
      "I design what matters. I build what works. Product design, fintech, enterprise software and AI-powered products.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
  category: "design",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

const themeScript = `(function(){try{var t=localStorage.getItem('om-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d)){document.documentElement.classList.add('dark')}if(sessionStorage.getItem('om-intro')){document.documentElement.classList.add('intro-seen')}else{document.documentElement.classList.add('om-first');sessionStorage.setItem('om-intro','1')}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Oloyede Micheal",
      alternateName: "Oloyede Micheal Oluwasegun",
      jobTitle: "Product Designer & AI Product Engineer",
      description:
        "Product Designer and AI Product Engineer with 6+ years of experience across fintech, enterprise software, product management and AI-powered applications.",
      url: siteUrl,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "NG",
      },
      sameAs: [profile.linkedin, profile.x, profile.portfolio],
      knowsAbout: [
        "Product Design",
        "Design Systems",
        "Fintech",
        "Enterprise SaaS",
        "AI Product Engineering",
        "Product Management",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Oloyede Micheal — Portfolio",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>
            <UIProvider>
              <Intro />
              <Cursor />
              <Nav />
              <CommandMenu />
              <RecruiterMode />
              <Assistant />
              <HashScroll />
              <main id="main">{children}</main>
              <Footer />
            </UIProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
