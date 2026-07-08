import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { BackToTop } from "@/components/ui/BackToTop";
import { owner, siteUrl } from "@/data/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muskan Zehra | AI Engineer & Software Developer",
    template: "%s | Muskan Zehra",
  },
  description:
    "Muskan Zehra is an AI Engineer and Software Developer in Karachi focused on AI applications, computer vision, automation, chatbots, FastAPI, and full-stack software development.",
  keywords: ["Muskan Zehra", "AI Engineer", "Software Developer", "Computer Vision", "FastAPI", "React", "Next.js", "AI Chatbot Developer", "Karachi"],
  authors: [{ name: owner.name }],
  creator: owner.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muskan Zehra | AI Engineer & Software Developer",
    description: "AI applications, computer vision, automation, chatbots, FastAPI, and full-stack software development.",
    url: siteUrl,
    siteName: "Muskan Zehra Portfolio",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Muskan Zehra portfolio preview" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muskan Zehra | AI Engineer & Software Developer",
    description: "AI applications, computer vision, automation, chatbots, FastAPI, and full-stack software development.",
    images: ["/twitter-image"],
  },
  icons: { icon: "/favicon.ico" },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: owner.name,
    jobTitle: owner.title,
    email: owner.email,
    url: siteUrl,
    sameAs: [owner.github, owner.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "Pakistan" },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Muskan Zehra Portfolio",
    url: siteUrl,
    about: personJsonLd,
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      </body>
    </html>
  );
}
