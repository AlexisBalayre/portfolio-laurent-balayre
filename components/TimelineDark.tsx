// components/TimelineDark.tsx
import React from "react";
import Image from "next/image";

interface TimelineDarkProps {
  items: {
    logo: string;
    title: string;
    period: string;
    description: string;
  }[];
}

const TimelineDark: React.FC<TimelineDarkProps> = ({ items }) => {
  return (
    <ol className="relative mx-auto max-w-3xl border-l border-line pl-0">
      {items.map((item, index) => (
        <li key={index} className="relative pl-8 md:pl-12 pb-10 last:pb-0">
          {/* Node on the rail */}
          <span
            aria-hidden
            className="absolute -left-[8px] top-7 h-4 w-4 rounded-full border-2 border-gold bg-canvas shadow-[0_0_12px_rgba(201,162,75,0.55)]"
          />
          <div className="group rounded-2xl border border-white/8 bg-surface p-6 shadow-luxe-sm transition-colors duration-300 hover:border-line">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl logo-tile ring-1 ring-black/5 p-2.5">
                <Image
                  src={"/assets/images/" + item.logo}
                  alt={`${item.title.split(" - ")[0]} logo`}
                  className="object-contain max-h-full w-auto"
                  width={48}
                  height={48}
                />
              </span>
              <div>
                <h3
                  className="font-display text-lg md:text-xl font-semibold leading-snug text-white"
                  dangerouslySetInnerHTML={{ __html: item.title }}
                />
                <span className="text-xs uppercase tracking-[0.14em] text-gold">{item.period}</span>
              </div>
            </div>
            <p
              className="mt-4 text-[0.95rem] leading-relaxed text-ink/70"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
};

export default TimelineDark;
