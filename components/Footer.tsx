import React from "react";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import { LinkedinLogo } from "~~/public/assets/svg/LinkedinLogo";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-canvas text-ink" id="contact">
      <div className="max-w-[1180px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-10">
          <div>
            <div className="font-display text-3xl font-semibold mb-3">Laurent Balayre</div>
            <p className="text-muted max-w-md leading-relaxed">
              Entrepreneur and investor. Three decades building and backing the companies
              shaping retail technology.
            </p>
            <div className="hairline mt-6" />
          </div>

          <nav className="flex flex-col gap-3">
            {[
              { href: "mailto:laurent@balayre.com", icon: EnvelopeIcon, text: "laurent@balayre.com", external: false },
              { href: "https://www.linkedin.com/in/laurentbalayre/", icon: LinkedinLogo, text: "LinkedIn", external: true },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex items-center text-ink/80 transition-colors duration-300 hover:text-gold-soft"
                aria-label={`${item.text} of Laurent Balayre`}
              >
                <item.icon className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:scale-110" />
                <span className="border-b border-transparent group-hover:border-gold-soft/60 pb-0.5">
                  {item.text}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/8 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm text-muted">
            © {currentYear} Laurent Balayre. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
            Entrepreneur · Investor · Since 1990
          </p>
        </div>
      </div>
    </footer>
  );
};
