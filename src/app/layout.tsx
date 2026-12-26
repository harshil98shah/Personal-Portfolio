import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import ScrollButtons from "@/components/ui/ScrollingUpButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshil-98-shah.netlify.app"),
  title: {
    default: "Harshil Shah | Senior Frontend Developer",
    template: "%s",
  },
  description:
    "Harshil Shah is a Senior Frontend Developer specializing in Angular, TypeScript, React, responsive design, and enterprise web applications.",
  keywords: [
    "Harshil Shah",
    "Senior Frontend Developer",
    "Angular Developer",
    "TypeScript Developer",
    "React Developer",
    "Frontend Developer Hyderabad",
  ],
  authors: [{ name: "Harshil Shah", url: "https://harshil-98-shah.netlify.app" }],
  creator: "Harshil Shah",
  publisher: "Harshil Shah",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Harshil Shah Portfolio",
    title: "Harshil Shah | Senior Frontend Developer",
    description:
      "Senior Frontend Developer portfolio featuring Angular, TypeScript, enterprise applications, skills, experience, and projects.",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Harshil Shah - Senior Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshil Shah | Senior Frontend Developer",
    description:
      "Senior Frontend Developer specializing in Angular, TypeScript, React, and enterprise web applications.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en">
        <body>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Harshil Shah",
                jobTitle: "Senior Frontend Developer",
                url: "https://harshil-98-shah.netlify.app",
                image: "https://harshil-98-shah.netlify.app/profile.jpg",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Hyderabad",
                  addressCountry: "IN",
                },
                email: "mailto:harshil98shah@gmail.com",
                sameAs: [
                  "https://linkedin.com/in/harshil-98-shah",
                  "https://github.com/shahharshil123",
                ],
                worksFor: {
                  "@type": "Organization",
                  name: "Evoke Technologies",
                  url: "https://www.evoketechnologies.com",
                },
              }),
            }}
          />
          <Header />
          <ScrollButtons />
          {children}
          <Footer />
          <SpeedInsights />
          <Analytics />
        </body>
      </html>
    </>
  );
}
