import { Tajawal, IBM_Plex_Sans_Arabic } from "next/font/google";

export const tajawal = Tajawal({
    subsets: ["arabic", "latin"],
    weight: ["400", "500", "700", "800"],
    variable: "--font-tajawal",
    display: "swap",
});

export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
    subsets: ["arabic", "latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-ibm-plex-arabic",
    display: "swap",
});
