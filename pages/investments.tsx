import React from "react";
import Image from "next/image";
import { FaTrophy, FaChartLine, FaHandshake } from "react-icons/fa";
import { PerformancesSection } from "~~/components/PerformancesSection";
import { PageSeo } from "~~/components/PageSeo";

const InvestmentsPage = () => {
    const investments = [
        { name: "AS INFOR", year: 1994, logo: "/assets/images/asinfor-logo.png", description: "Software editor for retail management." },
        { name: "SQUARE CLOCK", year: 2009, logo: "/assets/images/square-clock.jpg", description: "Time management solution for companies." },
        { name: "Navidis", year: 2009, logo: "/assets/images/navidis.jpeg", description: "Territory management solution." },
        { name: "Carré de boeuf", year: 2009, logo: "/assets/images/carre-de-boeuf.jpeg", description: "Online meat e-commerce." },
        { name: "Idées À Faire", year: 2009, logo: "/assets/images/IAF.jpg", description: "DIY magazine." },
        { name: "SaasValue", year: 2010, logo: "/assets/images/saasvalue.jpg", description: "Performance improvement solution." },
        { name: "Contentsquare", year: 2011, logo: "/assets/images/CS.png", description: "Digital experience analytics platform." },
        { name: "CodinGame", year: 2011, logo: "/assets/images/codingame.png", description: "Platform for coding challenges and tech recruitment." },
        { name: "Cozy.io", year: 2011, logo: "/assets/images/cozy.png", description: "Secure personal cloud storage solution." },
        { name: "Urban-Cab", year: 2012, logo: "/assets/images/urban-cab.jpg", description: "Eco-friendly last-mile delivery solution." },
        { name: "Roofstreet", year: 2012, logo: "/assets/images/roofstreet.png", description: "Urban mobility behavior analysis solution." },
        { name: "Elevo", year: 2012, logo: "/assets/images/elevo.png", description: "Performance and talent management platform." },
        { name: "Qemotion", year: 2013, logo: "/assets/images/qemotion.png", description: "Emotion analysis from customer reviews." },
        { name: "AddWorking", year: 2014, logo: "/assets/images/addworking.png", description: "Subcontractor and freelancer management solution." },
        { name: "Lady Cookie", year: 2014, logo: "/assets/images/ladycookies.jpg", description: "High-end artisanal cookie brand." },
        { name: "Augmented Magic", year: 2014, logo: "/assets/images/augmented-magic.png", description: "Digital Magic Show Experience." },
        { name: "Tigerlily", year: 2014, logo: "/assets/images/tigerlily.png", description: "Social marketing solution for multi-site businesses." },
        { name: "Confiant", year: 2015, logo: "/assets/images/confiant.png", description: "Ad security solution to protect against malvertising." },
        { name: "Wittyfit", year: 2016, logo: "/assets/images/wittyfit.png", description: "Platform to improve employee well-being." },
        { name: "Canobio", year: 2016, logo: "/assets/images/canobio.png", description: "Eco-friendly swimwear brand." },
        { name: "Splio", year: 2016, logo: "/assets/images/splio.png", description: "Customer relationship marketing platform." },
        { name: "Joli'moi", year: 2018, logo: "/assets/images/jolimoi.png", description: "Personalized cosmetics platform." },
        { name: "Bizz4", year: 2019, logo: "/assets/images/b4.png", description: "Startup combining digital and retail expertise to create a retail solution that merges the power of the web and emotional in-store experiences." },
        { name: "ViiBE", year: 2021, logo: "/assets/images/Viibe.png", description: "Video support solution for companies." },
        { name: "Gapiane", year: 2023, logo: "/assets/images/Gapianne.png", description: "Partner for women's intimate well-being." },
    ];

    const successStories = [
        {
            name: "AS INFOR",
            year: 2007,
            logo: "/assets/images/asinfor-logo.png",
            description: "Software editor for retail management, acquired by Cegid.",
            highlight: "Successful exit",
            icon: <FaHandshake className="text-success text-2xl" />,
            acquirer: { name: "Cegid", logo: "/assets/images/cegid.png" }
        },
        {
            name: "SQUARE CLOCK",
            year: 2009,
            logo: "/assets/images/square-clock.jpg",
            description: "Time management solution for companies.",
            highlight: "Successful exit",
            icon: <FaHandshake className="text-success text-2xl" />,
            acquirer: { name: "Dassault Systèmes", logo: "/assets/images/Dassault-Systeme.png" }
        },
        {
            name: "SaasValue",
            year: 2012,
            logo: "/assets/images/saasvalue.jpg",
            description: "SaaS performance analytics.",
            highlight: "Successful exit",
            icon: <FaHandshake className="text-success text-2xl" />,
            acquirer: { name: "Forwork", logo: "/assets/images/ForWork.png" }
        },
        {
            name: "Lady Cookie",
            year: 2014,
            logo: "/assets/images/ladycookies.jpg",
            description: "High-end artisanal cookie brand.",
            highlight: "Successful exit",
            icon: <FaChartLine className="text-gold-soft text-2xl" />,
            acquirer: { name: "La Fabrique Cookies", logo: "/assets/images/La Fabrique Cookie.png" }
        },
        {
            name: "Joli'moi",
            year: 2018,
            logo: "/assets/images/jolimoi.png",
            description: "Personalized cosmetics platform.",
            highlight: "Successful exit",
            icon: <FaHandshake className="text-success text-2xl" />,
            acquirer: { name: "Groupe Rocher", logo: "/assets/images/Groupe-Rocher.png" }
        },
        {
            name: "ContentSquare",
            year: 2023,
            logo: "/assets/images/CS.png",
            description: "Digital experience analytics platform.",
            highlight: "$600M Series F in 2023",
            icon: <FaTrophy className="text-gold text-2xl" />,
        },
    ];

    const metrics = [
        { value: "34", label: "Years of experience" },
        { value: "25+", label: "Companies supported" },
        { value: "5", label: "Successful exits" },
        { value: "1", label: "Unicorn (Contentsquare)" },
    ];

    return (
        <div className="pt-28 md:pt-32 pb-24 w-full bg-canvas text-ink">
            <PageSeo
                title="Investments | Laurent Balayre"
                description="34 years of innovation and investment: explore Laurent Balayre's portfolio of 25+ companies, from AS INFOR to Contentsquare, including five successful exits."
                path="/investments"
            />
            <div className="max-w-[1180px] mx-auto px-6 pt-8">
                {/* Title */}
                <div className="text-center mb-16 animate-rise d1">
                    <p className="text-xs uppercase tracking-[0.34em] text-gold mb-5">Portfolio</p>
                    <h1 className="font-display font-semibold text-5xl md:text-6xl text-white mb-5">
                        34 years of innovation<br />and investment
                    </h1>
                    <p className="text-lg max-w-3xl mx-auto text-ink/70 leading-relaxed">
                        From 1990 to the present day, Laurent Balayre has shaped the technological and
                        entrepreneurial landscape through his investments and the companies he has built.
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

                {/* Grid */}
                <div className="mb-20">
                    <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-white mb-10">
                        Investment Portfolio
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
                        {investments.map((investment, index) => (
                            <div
                                key={index}
                                className="group relative aspect-square rounded-xl overflow-hidden logo-tile ring-1 ring-black/5 shadow-luxe-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-luxe hover:ring-2 hover:ring-gold/50 cursor-pointer"
                            >
                                <div className="absolute inset-0 flex items-center justify-center p-5">
                                    <Image
                                        src={investment.logo}
                                        alt={`${investment.name} logo`}
                                        width={120}
                                        height={120}
                                        style={{ objectFit: "contain" }}
                                        className="max-h-full w-auto transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <span className="absolute top-2 right-2.5 text-[0.62rem] font-medium text-black/35">{investment.year}</span>
                                <div className="absolute inset-0 bg-canvas/95 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="font-display font-semibold text-gold-soft mb-1">{investment.name}</h3>
                                    <p className="text-xs text-muted mb-2">{investment.year}</p>
                                    <p className="text-sm text-center text-ink/80 leading-snug">{investment.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Success stories */}
                <PerformancesSection successStories={successStories} />
            </div>
        </div>
    );
};

export default InvestmentsPage;
