import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import { CheckCircle, Globe, Users, ChartBar, Zap, Flag, MessageSquare } from "lucide-react";

// Shared dark chart theme
const GOLD = "#c9a24b";
const GOLD_SOFT = "#e7c87e";
const INFO = "#8fb8de";
const axisTick = { fill: "#9a958c", fontSize: 12 };
const gridStroke = "rgba(255,255,255,0.08)";
const tooltipStyle = {
    backgroundColor: "#15171c",
    border: "1px solid rgba(201,162,75,0.22)",
    borderRadius: "10px",
    color: "#ece7df",
};
const legendStyle = { color: "#9a958c", fontSize: 13 };

// Market evolution
const marketData = [
    { year: "1997", stores: 1000, licenses: 1500 },
    { year: "2000", stores: 2000, licenses: 4000 },
    { year: "2003", stores: 3500, licenses: 8000 },
    { year: "2006", stores: 6000, licenses: 14000 },
];

export const MarketEvolutionChart = () => (
    <ResponsiveContainer width="100%" height={360}>
        <BarChart data={marketData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="year" tick={axisTick} stroke={gridStroke} />
            <YAxis tick={axisTick} stroke={gridStroke} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(201,162,75,0.06)" }} />
            <Legend wrapperStyle={legendStyle} />
            <Bar dataKey="stores" fill={GOLD} name="Stores" radius={[4, 4, 0, 0]} />
            <Bar dataKey="licenses" fill={INFO} name="Licenses" radius={[4, 4, 0, 0]} />
        </BarChart>
    </ResponsiveContainer>
);

// Team evolution
const teamData = [
    { year: 1995, employees: 3 },
    { year: 1997, employees: 6 },
    { year: 1999, employees: 17 },
    { year: 2001, employees: 25 },
    { year: 2003, employees: 29 },
    { year: 2005, employees: 48 },
    { year: 2006, employees: 55 },
    { year: 2007, employees: 65 },
    { year: 2008, employees: 365 },
];

export const TeamEvolutionChart = () => (
    <ResponsiveContainer width="100%" height={360}>
        <LineChart data={teamData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="year" tick={axisTick} stroke={gridStroke} />
            <YAxis tick={axisTick} stroke={gridStroke} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: GOLD, strokeWidth: 1 }} />
            <Legend wrapperStyle={legendStyle} />
            <Line type="monotone" dataKey="employees" stroke={GOLD_SOFT} strokeWidth={2} name="Employees" dot={{ fill: GOLD, r: 3 }} activeDot={{ r: 5 }} />
        </LineChart>
    </ResponsiveContainer>
);

// Revenue evolution
const revenueData = [
    { year: 2000, revenue: 1000 },
    { year: 2001, revenue: 1500 },
    { year: 2002, revenue: 2200 },
    { year: 2003, revenue: 3000 },
    { year: 2004, revenue: 4000 },
    { year: 2005, revenue: 5500 },
    { year: 2006, revenue: 6800 },
    { year: 2007, revenue: 7600 },
];

export const RevenueEvolutionChart = () => (
    <ResponsiveContainer width="100%" height={360}>
        <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="year" tick={axisTick} stroke={gridStroke} />
            <YAxis tick={axisTick} stroke={gridStroke} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(201,162,75,0.06)" }} />
            <Legend wrapperStyle={legendStyle} />
            <Bar dataKey="revenue" fill={GOLD} name="Revenue (€K)" radius={[4, 4, 0, 0]} />
        </BarChart>
    </ResponsiveContainer>
);

export const SolutionSection = () => (
    <section className="mb-20">
        <h2 className="font-display font-semibold text-3xl md:text-4xl mb-10 text-center text-white">
            winShop: The Heart of Our Innovation
        </h2>
        <div className="rounded-2xl border border-white/8 bg-surface overflow-hidden">
            <div className="p-6 md:p-8">
                <p className="text-lg text-ink/80 mb-8">
                    winShop redefined the retail experience with an all-in-one software suite:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                        { icon: <CheckCircle className="text-gold w-5 h-5" />, text: "Real-time sales and inventory management" },
                        { icon: <Users className="text-gold w-5 h-5" />, text: "Customer analysis for targeted marketing" },
                        { icon: <Zap className="text-gold w-5 h-5" />, text: "Loyalty tools and dynamic promotions" },
                        { icon: <ChartBar className="text-gold w-5 h-5" />, text: "Advanced reporting for informed decisions" },
                    ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                            <span className="shrink-0">{item.icon}</span>
                            <span className="text-ink/80">{item.text}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-8 p-5 rounded-xl border border-line bg-gold/5">
                    <p className="text-gold-soft font-medium">
                        From fashion to automotive, winShop adapted to all retail sectors with an intuitive
                        and scalable interface.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

interface StatCardProps {
    icon: React.ReactNode;
    value: string | number;
    label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, label }) => (
    <div className="rounded-2xl border border-white/8 bg-surface p-8 flex flex-col items-center justify-center text-center">
        {icon}
        <p className="font-display text-4xl font-semibold text-white mt-3">{value}</p>
        <p className="text-muted mt-1">{label}</p>
    </div>
);

export const InternationalPresenceSection = () => (
    <section className="mb-20">
        <h2 className="font-display font-semibold text-3xl md:text-4xl mb-10 text-center text-white">Our Global Footprint</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StatCard icon={<Globe className="text-gold w-10 h-10" />} value="30" label="Countries" />
            <StatCard icon={<Flag className="text-gold w-10 h-10" />} value="40%" label="Installations outside France" />
            <StatCard icon={<MessageSquare className="text-gold w-10 h-10" />} value="12" label="Supported languages" />
        </div>
    </section>
);
