import type { Metadata, Viewport } from "next";
import { Archivo, DM_Mono, Fraunces, Sacramento } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

const sacramento = Sacramento({
  subsets: ["latin"],
  variable: "--font-signature",
  display: "swap",
  weight: "400",
});

const ogImage = `${site.url}og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Eren Uçan",
    "front-end developer",
    "junior front-end",
    "Eskişehir",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "portfolyo",
    "KozaNOVA",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: `${site.name} — Portfolyo`,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#f1ede2",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}#person`,
      name: site.name,
      givenName: site.firstName,
      familyName: site.lastName,
      jobTitle: site.role,
      description: site.description,
      email: `mailto:${site.email}`,
      url: site.url,
      image: `${site.url}images/eren-ucan.webp`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Eskişehir",
        addressCountry: "TR",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: site.university,
      },
      knowsLanguage: ["Turkish", "English"],
      knowsAbout: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Front-end development",
        "Accessibility",
        "SEO",
      ],
      sameAs: [site.github, site.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      url: site.url,
      name: `${site.name} — Portfolyo`,
      description: site.description,
      inLanguage: "tr-TR",
      publisher: { "@id": `${site.url}#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${archivo.variable} ${dmMono.variable} ${sacramento.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
