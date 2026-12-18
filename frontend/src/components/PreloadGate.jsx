'use client'

import { useEffect, useState } from "react";
import { usePreloader } from "@/components/PreloaderUse";
import PreloadScreen from "@/components/PreloadScreen";
import { PreloadContext } from "@/context/preloadContext";
import { useMobile } from "@/context/mobileContext";

const MIN_MS = 2500;  // loading screen lasts at least this long
const HOLD_MS = 450; // how long the final frame sits before the page reveals
const LOGO_MS = 1300; // logo pieces animate in for this long before the page appears

const BASE = "/assets/loading";
const FRAMES = ["Text2", "Text3", "Text4", "Text5", "Text6", "Text7", "Text8", "Text9"].map(
  (n) => `${BASE}/${n}.svg`
);

export default function PreloadGate({ children }) {
    const {isMobile} = useMobile()

    const ASSETS = {
    images: [!isMobile && "/assets/landingpage/HeroPageMe.svg", 
            !isMobile && "/assets/orion/OrionLogo.svg", "/assets/nexus/NexusLogo.svg",
            ...FRAMES,
            "/assets/landingpage/HeroPageText.svg",
            "/assets/landingpage/HeroPageText-Dark.svg",
            "/assets/landingpage/HeroPageMe.svg",
            "/assets/landingpage/HeroPageMe-Dark.svg",
            ],
    videos: [!isMobile && "/assets/landingpage/HeaderBG-Dark.webm", 
            !isMobile && "/assets/landingpage/HeaderBGTest.webm"]
    };

    const { progress: assetProgress, ready } = usePreloader(ASSETS, MIN_MS);    
    const [revealed, setRevealed] = useState(false);
    const [pageRevealed, setPageRevealed] = useState(false);
    const [removed, setRemoved] = useState(false);
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const t = performance.now() - start;
      setElapsed(t);
      if (t >= MIN_MS) clearInterval(id);
    }, 50);
    return () => clearInterval(id);
  }, []);
  const progress = ready ? 1 : Math.min(assetProgress, elapsed / MIN_MS, 0.99);

  // Hold on the final frame for a beat, then reveal the page.
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setRevealed(true), HOLD_MS);
    return () => clearTimeout(t);
  }, [ready]);

  // Then, once the logo has finished appearing, bring in the rest of the page.
  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => setPageRevealed(true), LOGO_MS);
    return () => clearTimeout(t);
  }, [revealed]);

  return (
    <PreloadContext.Provider value={{ revealed, pageRevealed }}>
      {children}
      {!removed && (
        <PreloadScreen
          progress={progress}
          finished={ready}
          hidden={revealed}
          onHidden={() => setRemoved(true)}
        />
      )}
    </PreloadContext.Provider>
  );
}