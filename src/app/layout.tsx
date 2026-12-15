import type { Metadata } from "next";
import { tajawal, ibmPlexSansArabic } from "./fonts";
import "./globals.css";
import { ThemeScript } from "@/src/features/theme";
import { ACADEMY_IDENTITY, ACADEMY_TAGLINE } from "@/src/lib/academy";

export const metadata: Metadata = {
    title: "أكاديمية غراس العلم",
    description: `${ACADEMY_IDENTITY} — ${ACADEMY_TAGLINE}.`,
};

// The dark class is applied synchronously before first paint by <ThemeScript />
// (reads the gheras_theme localStorage / prefers-color-scheme). Keeping the root
// layout free of cookies() lets every route render statically.
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="ar" dir="rtl" suppressHydrationWarning>
            <head>
                <ThemeScript />
            </head>
            <body className={`${tajawal.variable} ${ibmPlexSansArabic.variable} md-typescale-body-large min-h-full flex flex-col bg-surface-page text-ink font-sans transition-colors duration-300 antialiased`}>
                {children}
            </body>
        </html>
    );
}
