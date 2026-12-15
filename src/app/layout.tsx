import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

const siteUrl = "https://husseinhanafy207.github.io/";

const siteTitle = `${site.name} | Purdue University | Machine Learning Research`;

const siteDescription =
  "Hussein Hamouda is a senior Computer Engineering student at Purdue University and Egypt University of Informatics (EUI) and an undergraduate researcher interested in machine learning, LLMs, diffusion models, and reinforcement learning.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: `%s · ${site.name}`,
  },

  description: siteDescription,

  applicationName: site.name,

  authors: [
    {
      name: site.name,
      url: siteUrl,
    },
  ],

  creator: site.name,

  alternates: {
    canonical: siteUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: site.name,
    locale: "en_US",
    images: [
      {
        url: site.photo,
        alt: site.name,
      },
    ],
  },

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: [site.photo],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,

  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}#person`,
    name: site.name,
    url: siteUrl,
    image: new URL(site.photo, siteUrl).href,
    description: siteDescription,
    jobTitle: "Undergraduate Researcher",

    affiliation: [
      {
        "@type": "Organization",
        name: "Purdue University",
        url: "https://www.purdue.edu/",
      },
      {
        "@type": "Organization",
        name: "Egypt University of Informatics",
        url: "https://eui.edu.eg/",
      },
    ],

    sameAs: [
      site.github,
      site.linkedin,
      site.scholar,
      site.x,
    ],

    knowsAbout: [
      "Computer Engineering",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Large Language Models",
      "Diffusion Models",
      "Generative AI",
      "Reinforcement Learning",
      "Efficient AI Systems",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
