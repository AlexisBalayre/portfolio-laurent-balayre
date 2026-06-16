import React from "react";
import Image from "next/image";
import { MarketEvolutionChart, TeamEvolutionChart, RevenueEvolutionChart, SolutionSection, InternationalPresenceSection } from "~~/components/AsinforComponents";
import { NextPage } from "next";
import { PageSeo } from "~~/components/PageSeo";

// Clients data
const clients = [
    { name: "Swatch Group", logo: "/assets/images/Swatch.png", description: "Global leader in watchmaking, key partner since international beginnings." },
    { name: "Sephora", logo: "/assets/images/Sephora-Logo.png", description: "Global beauty reference, marking the breakthrough in the sector in 2000." },
    { name: "Cultura", logo: "/assets/images/logo-cultura.jpeg", description: "Major player in culture, enriching the offering for specialized retail." },
    { name: "Yves Rocher", logo: "/assets/images/Logo-Yves-Rocher.jpg", description: "Pioneer of natural beauty, catalyst for international growth." },
    { name: "Photoservice", logo: "/assets/images/photoservice.jpg", description: "Innovator in photo printing, showcasing technological adaptability." },
    { name: "Estée Lauder", logo: "/assets/images/Estee-Lauder.png", description: "Premium cosmetics giant, symbol of expansion in the UK." },
    { name: "France Loisirs", logo: "/assets/images/logo_france_loisirs.jpg", description: "France Loisirs is a book club based in France with 1.5 million active members in 2017. The club is present throughout France via a network of 34 stores, as well as a website and mail-order services." },
    { name: "Norauto", logo: "/assets/images/norauto.png", description: "Leader in car maintenance, diversifying the portfolio in 2003." },
    { name: "L'Oréal", logo: "/assets/images/LOreal-Logo.png", description: "World's number one in cosmetics, strengthening the position in 2005." },
    { name: "Habitat", logo: "/assets/images/habitat.jpg", description: "Iconic home decor brand, expanding retail expertise." },
    { name: "Sia Home", logo: "/assets/images/sia.png", description: "Iconic home decor brand, expanding retail expertise." },
    { name: "Lenôtre", logo: "/assets/images/logo-lenotre.jpeg", description: "Icon of French gastronomy, demonstrating sector versatility." },
];

// Milestones data
const milestones = [
    { year: "1990-1993", title: "First Steps", event: "Creation of PREST INFOR and development of WinMag, the first management software for sports stores. An intense learning period, marked by self-financing and discovering the challenges of the startup world." },
    { year: "1994-1996", title: "Birth of ASINFOR", event: "Founding of AS INFOR and launch of winShop, the flagship solution. Transition from a technical role to leadership, with an international vision despite persistent challenges." },
    { year: "1997-1999", title: "International Expansion", event: "Strategic repositioning towards major international accounts. Key contracts with Swatch Group, Estée Lauder, and major deployment for Yves Rocher in 12 countries." },
    { year: "2000-2006", title: "Exponential Growth", event: "Acquisition of prestigious clients year after year, from Sephora to L'Oréal. AS INFOR becomes the essential retail partner across various sectors." },
    { year: "2007", title: "Strategic Sale", event: "Successful sale to CEGID, a leader in management solutions. This strategic alliance opens new growth and innovation opportunities." },
    { year: "2007-2008", title: "Integration and Legacy", event: "Integration of AS INFOR's teams into CEGID. Launch of the 'Cegid Retail' strategy, combining AS INFOR's expertise with CEGID's power to conquer new international markets." }
];

const metrics = [
    { value: "300", label: "Stores equipped in 1994" },
    { value: "3500", label: "Sales points in 2000" },
    { value: "9000", label: "Installations in 2007" },
    { value: "€7.6M", label: "Revenue in 2007" },
];

const ASINFORContent: NextPage = () => {
    return (
        <div className="pt-28 md:pt-32 pb-24 w-full bg-canvas text-ink">
            <PageSeo
                title="AS INFOR: A Retail Tech Success Story | Laurent Balayre"
                description="From 1994 to 2007, AS INFOR and its winShop suite equipped 6,000+ stores across 30 countries before its sale to Cegid. The story of Laurent Balayre's flagship company."
                path="/asinfor"
            />
            <div className="max-w-[1180px] mx-auto px-6 pt-8">
                {/* Title with logo */}
                <div className="text-center mb-16 animate-rise d1">
                    <div className="flex justify-center items-center mb-8">
                        <span className="inline-flex items-center justify-center rounded-2xl logo-tile ring-1 ring-black/5 shadow-luxe-sm px-8 py-5">
                            <Image src="/assets/images/asinfor-logo.png" alt="AS INFOR logo" width={180} height={90} className="object-contain" />
                        </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.34em] text-gold mb-5">1994 to 2007</p>
                    <h1 className="font-display font-semibold text-5xl md:text-6xl text-white mb-5">
                        A Retail Tech Success Story
                    </h1>
                    <p className="text-lg max-w-3xl mx-auto text-ink/70 leading-relaxed">
                        From 1994 to 2007, AS INFOR played a key role in advancing the retail industry with
                        innovative software solutions. This journey, initiated by Laurent Balayre, concluded
                        with its integration into the CEGID group.
                    </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 border-y border-line mb-20 animate-rise d2">
                    {metrics.map((m, i) => (
                        <div key={i} className={`py-9 px-4 text-center ${i < metrics.length - 1 ? "md:border-r border-white/5" : ""}`}>
                            <div className="font-display text-4xl md:text-5xl text-white leading-none">{m.value}</div>
                            <div className="text-[0.7rem] uppercase tracking-[0.16em] text-muted mt-3">{m.label}</div>
                        </div>
                    ))}
                </div>

                {/* Clients */}
                <div className="mb-20">
                    <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-white mb-10">Our Clients</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
                        {clients.map((client, index) => (
                            <div
                                key={index}
                                className="group relative aspect-square rounded-xl overflow-hidden logo-tile ring-1 ring-black/5 shadow-luxe-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-luxe hover:ring-2 hover:ring-gold/50 cursor-pointer"
                            >
                                <div className="absolute inset-0 flex items-center justify-center p-5">
                                    <Image
                                        src={client.logo}
                                        alt={`${client.name} logo`}
                                        width={120}
                                        height={120}
                                        style={{ objectFit: "contain" }}
                                        className="max-h-full w-auto transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-canvas/95 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="font-display font-semibold text-gold-soft mb-2">{client.name}</h3>
                                    <p className="text-sm text-center text-ink/80 leading-snug">{client.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Solution */}
                <SolutionSection />

                {/* History */}
                <section className="mb-20">
                    <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-white mb-10">The Journey of ASINFOR</h2>
                    <div className="space-y-4">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="rounded-2xl border border-white/8 bg-surface p-6 transition-colors duration-300 hover:border-line">
                                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                                    <h3 className="font-display text-xl text-gold-soft">{milestone.year}</h3>
                                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{milestone.title}</span>
                                </div>
                                <p className="text-ink/70 leading-relaxed">{milestone.event}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* International presence */}
                <InternationalPresenceSection />

                {/* Growth */}
                <section className="mb-8">
                    <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-white mb-10">Company Growth</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-white/8 bg-surface p-6">
                            <h3 className="font-display text-xl text-gold-soft mb-4">Market Presence</h3>
                            <MarketEvolutionChart />
                        </div>
                        <div className="rounded-2xl border border-white/8 bg-surface p-6">
                            <h3 className="font-display text-xl text-gold-soft mb-4">Team Evolution</h3>
                            <TeamEvolutionChart />
                        </div>
                        <div className="rounded-2xl border border-white/8 bg-surface p-6 md:col-span-2">
                            <h3 className="font-display text-xl text-gold-soft mb-4">Revenue Growth</h3>
                            <RevenueEvolutionChart />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ASINFORContent;
