import React from "react";
import Head from "next/head";

const SITE_URL = "https://laurent.balayre.com";
const IMAGE = `${SITE_URL}/preview.png`;
const TITLE = "Laurent Balayre: Entrepreneur and Investor";
const DESCRIPTION =
  "Laurent Balayre is an entrepreneur and investor with 34 years in tech: founder of AS INFOR (sold to Cegid) and Contentsquare's first investor, with 25+ companies backed and 5 exits.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#laurent`,
      name: "Laurent Balayre",
      url: SITE_URL,
      image: IMAGE,
      jobTitle: "Entrepreneur & Investor",
      description: DESCRIPTION,
      alumniOf: { "@type": "CollegeOrUniversity", name: "ESME Sudria" },
      knowsAbout: [
        "Retail technology",
        "SaaS",
        "Startup investment",
        "Software publishing",
        "Entrepreneurship",
      ],
      sameAs: ["https://www.linkedin.com/in/laurentbalayre/"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#asinfor`,
      name: "AS INFOR",
      description:
        "Publisher of the winShop retail management suite, deployed in 6,000+ stores across 30 countries. Founded in 1994, sold to Cegid in 2007.",
      foundingDate: "1994",
      founder: { "@id": `${SITE_URL}/#laurent` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#balayreco`,
      name: "Balayre & Co",
      description:
        "Investment holding specialising in the acquisition, development and financing of innovative companies in technology, SaaS, hospitality and press.",
      founder: { "@id": `${SITE_URL}/#laurent` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      about: { "@id": `${SITE_URL}/#laurent` },
    },
  ],
};

export const MetaHeader = () => {
  return (
    <Head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} key="description" />
      <meta name="author" content="Laurent Balayre" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={SITE_URL} key="canonical" />

      <meta
        name="keywords"
        content="Laurent Balayre, Entrepreneur, Investor, Tech, Startup, Innovation, AS INFOR, Contentsquare, SaaS, Retail, Venture Capital"
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" key="og:type" />
      <meta property="og:site_name" content="Laurent Balayre" key="og:site_name" />
      <meta property="og:title" content={TITLE} key="og:title" />
      <meta property="og:description" content={DESCRIPTION} key="og:description" />
      <meta property="og:url" content={SITE_URL} key="og:url" />
      <meta property="og:image" content={IMAGE} key="og:image" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      <meta name="twitter:title" content={TITLE} key="twitter:title" />
      <meta name="twitter:description" content={DESCRIPTION} key="twitter:description" />
      <meta name="twitter:image" content={IMAGE} key="twitter:image" />

      {/* Structured data for search engines and LLM agents */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
};
