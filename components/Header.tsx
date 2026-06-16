import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bars3Icon,
  UserIcon,
  ChartBarIcon,
  BuildingStorefrontIcon,
  EnvelopeIcon as EnvelopeIconOutline,
} from "@heroicons/react/24/outline";
import { EnvelopeIcon } from "@heroicons/react/24/solid";
import { useOutsideClick } from "~~/hooks";
import { useRouter } from "next/router";
import { LinkedinLogo } from "~~/public/assets/svg/LinkedinLogo";

interface HeaderMenuLink {
  label: string;
  section: string;
  icon?: React.ReactNode;
  href?: string;
}

export const menuLinks: HeaderMenuLink[] = [
  {
    label: "Biography",
    section: "home",
    icon: <UserIcon className="h-4 w-4" />,
    href: "/",
  },
  {
    label: "Investments",
    section: "investments",
    icon: <ChartBarIcon className="h-4 w-4" />,
    href: "/investments",
  },
  {
    label: "AS INFOR",
    section: "asinfor",
    icon: <BuildingStorefrontIcon className="h-4 w-4" />,
    href: "/asinfor",
  },
  {
    label: "Contact",
    section: "contact",
    icon: <EnvelopeIconOutline className="h-4 w-4" />,
  },
];

export const HeaderMenuLinks = () => {
  const router = useRouter();
  const [activePath, setActivePath] = useState<string>("/");

  useEffect(() => {
    setActivePath(router.pathname);
  }, [router.pathname]);

  const hrefForActive: Record<string, string> = {
    home: "/",
    investments: "/investments",
    asinfor: "/asinfor",
  };

  return (
    <>
      {menuLinks.map(({ label, section, icon, href }) => {
        const isActive = hrefForActive[section] === activePath;
        const content = (
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-full transition-colors duration-300 ${
              isActive
                ? "text-gold-soft"
                : "text-ink/70 hover:text-gold-soft"
            }`}
          >
            {icon}
            <span className="tracking-wide">{label}</span>
          </span>
        );

        return (
          <li key={section}>
            {href ? (
              <Link href={href} passHref>
                {content}
              </Link>
            ) : (
              <span
                className="cursor-pointer"
                onClick={() => {
                  document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {content}
              </span>
            )}
          </li>
        );
      })}
    </>
  );
};

export const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const burgerMenuRef = useRef<HTMLDivElement>(null);
  useOutsideClick(
    burgerMenuRef,
    useCallback(() => setIsDrawerOpen(false), []),
  );

  return (
    <header className="fixed top-0 inset-x-0 z-30 border-b border-white/5 bg-canvas/80 backdrop-blur-md">
      <div className="navbar min-h-0 flex-shrink-0 justify-between px-2 sm:px-4 max-w-[1180px] mx-auto">
        <div className="navbar-start w-auto">
          {/* Mobile burger */}
          <div className="lg:hidden dropdown" ref={burgerMenuRef}>
            <label
              tabIndex={0}
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-sm text-ink hover:text-gold-soft"
              onClick={() => setIsDrawerOpen(prev => !prev)}
            >
              <Bars3Icon className="h-5 w-5" />
            </label>
            {isDrawerOpen && (
              <ul
                tabIndex={0}
                className="menu menu-compact dropdown-content mt-3 p-2 rounded-box w-56 bg-surface border border-white/10 shadow-luxe"
                onClick={() => setIsDrawerOpen(false)}
              >
                <HeaderMenuLinks />
              </ul>
            )}
          </div>

          {/* Brand */}
          <Link
            href="/"
            passHref
            aria-label="Laurent Balayre, home"
            className="group flex items-center gap-3 ml-2 mr-6 shrink-0"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 bg-gradient-to-b from-surface to-canvas transition-all duration-300 group-hover:border-gold group-hover:shadow-[0_0_16px_rgba(201,162,75,0.35)]">
              <span className="font-display text-sm font-semibold leading-none tracking-tight text-gold-soft">LB</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.02rem] font-semibold tracking-wide text-ink transition-colors duration-300 group-hover:text-white">
                Laurent Balayre
              </span>
              <span className="mt-1 text-[0.58rem] uppercase tracking-[0.3em] text-muted transition-colors duration-300 group-hover:text-gold-soft/80">
                Entrepreneur · Investor
              </span>
            </span>
          </Link>

          <ul className="hidden lg:flex lg:flex-nowrap items-center gap-1">
            <HeaderMenuLinks />
          </ul>
        </div>

        <div className="flex items-center gap-5 pr-2 sm:pr-4">
          <a
            href="mailto:laurent@balayre.com"
            className="text-muted transition-colors hover:text-gold-soft"
            aria-label="Email Laurent Balayre"
          >
            <EnvelopeIcon className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/laurentbalayre/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-gold-soft"
            aria-label="Laurent Balayre on LinkedIn"
          >
            <LinkedinLogo className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
};
