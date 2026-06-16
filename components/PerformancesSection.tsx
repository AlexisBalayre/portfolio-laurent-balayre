import React from "react";
import Image from "next/image";
import { FaHandshake, FaRegCalendarAlt } from "react-icons/fa";

interface Success {
  name: string;
  year: number;
  logo: string;
  description: string;
  highlight: string;
  icon: React.ReactNode;
  acquirer?: {
    name: string;
    logo: string;
  };
}

const LogoChip = ({ src, alt }: { src: string; alt: string }) => (
  <span className="inline-flex items-center justify-center rounded-lg logo-tile ring-1 ring-black/5 p-2.5 h-14 w-20">
    <Image src={src} alt={alt} width={72} height={40} className="object-contain max-h-9 w-auto" />
  </span>
);

const PerformanceCard = ({ success }: { success: Success }) => {
  return (
    <div className="rounded-2xl border border-white/8 bg-surface p-6 flex flex-col h-full transition-all duration-300 hover:border-line hover:-translate-y-1 shadow-luxe-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-white">{success.name}</h3>
          <div className="flex items-center text-muted text-sm mt-1">
            <FaRegCalendarAlt className="mr-1.5" />
            <span>{success.year}</span>
          </div>
        </div>
        {success.icon}
      </div>
      <span className="self-start rounded-full border border-line bg-gold/10 text-gold-soft text-xs font-medium px-3 py-1 mb-4">
        {success.highlight}
      </span>
      <p className="text-sm text-ink/70 mb-5 flex-grow leading-relaxed">{success.description}</p>
      <div className="mt-auto">
        <div className="flex items-center gap-3">
          <LogoChip src={success.logo} alt={`${success.name} logo`} />
          {success.acquirer && (
            <>
              <FaHandshake className="text-success text-2xl shrink-0" />
              <LogoChip src={success.acquirer.logo} alt={`${success.acquirer.name} logo`} />
            </>
          )}
        </div>
        {success.acquirer && (
          <div className="mt-3 text-right">
            <span className="text-xs text-muted">Acquired by {success.acquirer.name}</span>
          </div>
        )}
      </div>
    </div>
  );
};

interface PerformancesSectionProps {
  successStories: Success[];
}

export const PerformancesSection: React.FC<PerformancesSectionProps> = ({ successStories }) => (
  <section className="mb-8">
    <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-white mb-10">
      Performance &amp; Exits
    </h2>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {successStories.map((success, index) => (
        <PerformanceCard key={index} success={success} />
      ))}
    </div>
  </section>
);
