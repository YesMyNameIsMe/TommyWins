import type { Metadata } from "next";
import { Open_Sans, Titan_One, Varela_Round, Bitcount_Prop_Single, Racing_Sans_One, DM_Sans, Titillium_Web, M_PLUS_1 } from "next/font/google";
import { Inter } from "next/font/google";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DetectMobile from "@/components/DetectMobile";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MobileProvider } from "@/context/mobileContext";
import { ScreenProvider } from "@/context/screenContext";
// @ts-ignore: side-effect import of globals.css is handled by Next.js
import "./globals.css";
import { ThemeProvider } from "@/context/themeContext";
import ThemeToggle from "@/components/ThemeToggle";
import PreloadGate from "@/components/PreloadGate";

const titanOne = Titan_One({
  weight: '400',
  variable: '--font-titanOne',
  subsets: ["latin"],
});

const titilliumWeb = Titillium_Web({
  weight: '400',
  variable: '--font-titilliumWeb',
  subsets: ["latin"],
});

const racingSans = Racing_Sans_One({
  weight: '400',
  variable: '--font-racingSansOne',
  subsets: ["latin"],
})

const bitCountPropSingle = Bitcount_Prop_Single({
  weight: '400',
  variable: '--font-bitcountPropSingle',
  subsets: ["latin"],
  adjustFontFallback: false, // Disables the override warnings
});

const dmSans = DM_Sans({
  weight: '400',
  variable: '--font-dmSans',
  subsets: ["latin"],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

const openSans = Open_Sans({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
})

const varelaRound = Varela_Round({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
})

const mplus1 = M_PLUS_1({
  weight: ['400'],
  variable: '--font-mplus1',
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Tommy Wins - UI/UX Designer",
  description: "Tommy Nguyen's Portfolio Site",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`bg-darkestBlue`}>
      <body className={`${titanOne.variable} ${inter.className} ${bitCountPropSingle.variable}  ${mplus1.variable}
                        ${racingSans.variable} ${dmSans.variable} ${titilliumWeb.variable} bg-darkestBlue`}>
        <ThemeProvider>
        <MobileProvider>
        <ScreenProvider>
        <PreloadGate>
          <DetectMobile />
          <NavBar />
          <ThemeToggle />
          {children}
          <Analytics />
          <SpeedInsights />
          <Footer />
        </PreloadGate>
        </ScreenProvider>
        </MobileProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
