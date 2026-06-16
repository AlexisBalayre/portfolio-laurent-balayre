import React from "react";
import Head from "next/head";

const SITE_URL = "https://laurent.balayre.com";
const DEFAULT_IMAGE = `${SITE_URL}/preview.png`;

interface PageSeoProps {
  title: string;
  description: string;
  /** Path beginning with "/", used for canonical and og:url */
  path: string;
  image?: string;
}

/**
 * Per-page SEO meta: title, description, canonical, Open Graph and Twitter tags.
 * Site-wide defaults live in <MetaHeader />; this overrides per page.
 */
export const PageSeo: React.FC<PageSeoProps> = ({ title, description, path, image }) => {
  const url = `${SITE_URL}${path}`;
  const img = image ?? DEFAULT_IMAGE;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} key="description" />
      <link rel="canonical" href={url} key="canonical" />

      <meta property="og:type" content="website" key="og:type" />
      <meta property="og:site_name" content="Laurent Balayre" key="og:site_name" />
      <meta property="og:title" content={title} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:url" content={url} key="og:url" />
      <meta property="og:image" content={img} key="og:image" />

      <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      <meta name="twitter:title" content={title} key="twitter:title" />
      <meta name="twitter:description" content={description} key="twitter:description" />
      <meta name="twitter:image" content={img} key="twitter:image" />
    </Head>
  );
};
