import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo ({
    subsets: ["arabic", "latin"],
    variable: "--font-cairo",
    display: "swap",
});

export const metadata: Metadata = {
    title: "أكاديمية غراس العلم",
    description: " برنامج علمي برؤية منهجية شاملة يهدف إلى صناعة طالب العلم بأسلوب عصري ميسر",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="ar"
            dir="rtl"
            className={`${cairo.variable} h-full antialiasing`}
        >
        <body className={`min-h-full flex flex-col bg-surface-page ${cairo.className}`}>{children}</body>
        </html>
    );
}
