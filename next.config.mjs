/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== "production";

// Content-Security-Policy.
// Fonts are self-hosted via next/font, and remote images are proxied through
// Next's image optimizer (served same-origin), so external font/img sources
// are intentionally NOT whitelisted. 'unsafe-inline'/'unsafe-eval' on scripts
// are required by the Pages Router hydration bootstrap (eval only in dev).
const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
].join("; ");

const travelCsp = csp
    .replace("style-src 'self'", "style-src 'self' https://fonts.googleapis.com")
    .replace("font-src 'self'", "font-src 'self' https://fonts.gstatic.com");

const securityHeaders = [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    typescript: {
        ignoreBuildErrors: false,
    },
    eslint: {
        ignoreDuringBuilds: false,
    },
    webpack: config => {
        config.resolve.fallback = { fs: false, net: false, tls: false };
        return config;
    },
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'repository-images.githubusercontent.com' },
            { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
            { protocol: 'https', hostname: 'raw.githubusercontent.com' },
            { protocol: 'https', hostname: 'user-images.githubusercontent.com' },
            { protocol: 'https', hostname: 'opengraph.githubassets.com' },
            { protocol: 'https', hostname: 'balayre.com' },
            { protocol: 'https', hostname: 'laurent.balayre.com' },
        ],
    },
    // The travel journal is its own Vercel project, a single self-contained page.
    async rewrites() {
        return [
            {
                source: "/travel",
                destination: "https://carnets-de-route.vercel.app/",
            },
            // The journal links its roadbooks relatively, so from /travel they land here.
            {
                source: "/roadbooks/:path*",
                destination: "https://carnets-de-route.vercel.app/roadbooks/:path*",
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: securityHeaders,
            },
            // The journal loads Google Fonts. A later rule wins for the same header.
            {
                source: "/travel",
                headers: [{ key: "Content-Security-Policy", value: travelCsp }],
            },
        ];
    },
};

export default nextConfig;
