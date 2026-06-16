import React from "react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import TimelineDark from "~~/components/TimelineDark";
import experiences from "~~/public/assets/data/experiences.json";
import { NextPage } from "next/types";

const stats = [
  { value: "34", label: "Years" },
  { value: "25+", label: "Companies backed" },
  { value: "5", label: "Exits" },
  { value: "1", label: "Unicorn" },
];

const Home: NextPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-canvas text-ink">
      <div className="flex-grow">
        {/* Hero */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28" id="aboutMe" aria-label="About Laurent Balayre">
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
              <div>
                <p className="animate-rise d1 text-xs uppercase tracking-[0.34em] text-gold mb-6">
                  Entrepreneur · Investor · Since 1990
                </p>
                <h1 className="animate-rise d2 font-display font-semibold text-5xl md:text-7xl leading-[0.95] tracking-tight text-white">
                  Laurent
                  <br />
                  <span className="italic text-gold-soft font-medium">Balayre</span>
                </h1>
                <p className="animate-rise d2 font-display italic text-xl md:text-2xl text-muted mt-5">
                  A man of action in Tech &amp; Digital.
                </p>
                <hr className="hairline animate-rise d3 my-8" />
                <p className="animate-rise d3 text-base md:text-lg leading-relaxed text-ink/80 max-w-2xl">
                  A graduate of ESME Sudria, Laurent launched his career in 1990 by founding his first
                  start-up, Prest Infor, and developing WinMag, the first client-server store management
                  software on Microsoft Windows 3.0. In 1994 he founded AS INFOR, publisher of WinShop,
                  installed in over 6,000 stores across 30 countries and translated into 12 languages.
                  For 13 years he grew the company at 25% annually, until its sale to Cegid in 2007. He
                  continued with Hightee in 2008 before becoming a key investor in the startup ecosystem,
                  notably as Contentsquare&apos;s first investor, and later financing SquareClock (sold to
                  Dassault Systèmes) and SaasValue (sold to Forwork). In 2018 he launched Bizz4, creator
                  of Bizz4Retail.
                </p>
                <a
                  href="https://www.linkedin.com/in/laurentbalayre/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-rise d4 group inline-flex items-center gap-3 mt-9 px-7 py-3.5 rounded-full border border-gold text-gold-soft text-sm tracking-wide transition-all duration-300 hover:bg-gold hover:text-canvas"
                >
                  <FaLinkedin className="text-base" />
                  Follow on LinkedIn
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>

              <div className="animate-rise d3 relative justify-self-center lg:justify-self-end">
                <div className="relative w-[260px] h-[330px] md:w-[300px] md:h-[380px] rounded-t-[200px] rounded-b-2xl overflow-hidden border border-line bg-gradient-to-b from-surface to-canvas shadow-luxe">
                  <Image
                    src="/assets/images/profile_picture_bis.jpeg"
                    alt="Portrait of Laurent Balayre, entrepreneur and investor"
                    fill
                    sizes="(max-width: 768px) 260px, 300px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-5 -left-5 bg-surface border border-line rounded-xl px-5 py-3.5 shadow-luxe-sm">
                  <p className="font-display text-sm leading-tight">
                    First investor in
                    <br />
                    <span className="text-gold-soft font-semibold">Contentsquare 🦄</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="animate-rise d5 border-y border-line" aria-label="Key figures">
          <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-9 px-4 text-center ${i < stats.length - 1 ? "md:border-r border-white/5" : ""}`}
              >
                <div className="font-display text-4xl md:text-5xl text-white leading-none">
                  {s.value}
                </div>
                <div className="text-[0.7rem] uppercase tracking-[0.16em] text-muted mt-3">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Career timeline */}
        <section className="py-20 md:py-28" id="experiences" aria-label="Career path">
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.34em] text-gold mb-4">Three decades</p>
              <h2 className="font-display font-semibold text-4xl md:text-5xl text-white">Career Path</h2>
            </div>
            <TimelineDark items={experiences} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
