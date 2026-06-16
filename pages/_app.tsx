// pages/_app.tsx
import "~~/styles/globals.css";
import type { AppProps } from "next/app";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import { Header } from "~~/components/Header";
import { MetaHeader } from "~~/components/MetaHeader";
import { Footer } from "~~/components/Footer";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const PortfolioWebApp = ({ Component, pageProps }: AppProps) => {
  return (
    <div className={`${display.variable} ${body.variable} font-sans flex flex-col min-h-screen bg-canvas text-ink`}>
      <MetaHeader />
      <Header />
      <main className="relative flex flex-col flex-1">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioWebApp;
