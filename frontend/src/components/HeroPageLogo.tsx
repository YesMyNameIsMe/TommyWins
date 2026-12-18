import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/themeContext";
import { usePreload } from "@/context/preloadContext";

const BASE_W = 525;
const BASE_H = 389;

// The text block is 398x276.
const TEXT_W = 398;
const TEXT_H = 276;

function HeroPageLogo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const { theme } = useTheme();
  const { revealed } = usePreload();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.min(1, Math.max(0.75, w / BASE_W)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);


  return (
    <div
      ref={wrapperRef}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: BASE_W,
        minWidth: 0,
        height: BASE_H * scale,
      }}
    >
      <div
        className="absolute items-center justify-center"
        style={{
          top: 0,
          left: "50%",
          width: BASE_W,
          height: BASE_H,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* The text: always visible. The loading screen lines up with this
            element (by id), so it never moves or fades with the page. */}
        <img
          id="hero-text-anchor"
          src={theme == "dark" ? "/assets/landingpage/HeroPageText-Dark.svg" : "/assets/landingpage/HeroPageText.svg"}
          alt=""
          width={TEXT_W}
          height={TEXT_H}
          style={{ position: "absolute", left: 75, top: 110, width: TEXT_W, height: TEXT_H }}
          className="z-1"
        />

        {/* Face (behind the text) */}
        <motion.img
          src={theme == "dark" ? "/assets/landingpage/HeroPageMe-Dark.svg" : "/assets/landingpage/HeroPageMe.svg"}
          style={{ position: "absolute", left: 76.9, top: -12 }}
          className="z-0"
          initial={{opacity: 0, y: 155 }}
          animate={revealed ? {opacity: 1, y: 0 } : {opacity: 0, y: 155 }}
          transition={{ duration: 1.5, type: "spring", delay: 0.5 }}
        />

        {/* Icon 1: the sparkle SVG */}
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="108"
          height="128"
          viewBox="0 0 108 128"
          fill="none"
          style={{ position: "absolute", top: 158, left: 30 }}
          className="z-1"
          initial={{opacity: 0}}
          animate={revealed ? {opacity: 1} : {opacity: 0}}
          transition={{ duration: 1.5, type: "spring", delay: 0.5 }}
        >
          <motion.path
            className={"pointer-events-none will-change-transform"}
            d="M74.7361 -5.98882e-05L51.734 56.8324L8.2967e-05 51.2284L48.3263 68.76L38.2636 127.66L60.6591 72.2835L107.89 82.0525L64.0668 60.3559L74.7361 -5.98882e-05Z"
            fill="white"
            style={{ transformOrigin: "54px 64px" }}
            initial={{ rotate: -524.055, scaleX: 0, scaleY: 0 }}
            animate={{
              rotate: [-524.055, -164.055, -164.055],
              scaleX: [0, 1, 1, 0, 0],
              scaleY: [0, -1, -1, 0, 0],
            }}
            transition={{
              rotate: { duration: 5, times: [0, 0.5899, 1], ease: ["easeInOut", "linear"], repeat: Infinity },
              scaleX: { duration: 5, times: [0, 0.2732, 0.3167, 0.5899, 1], ease: ["easeOut", "linear", "easeOut", "linear"], repeat: Infinity },
              scaleY: { duration: 5, times: [0, 0.2732, 0.3167, 0.5899, 1], ease: ["easeOut", "linear", "easeOut", "linear"], repeat: Infinity },
            }}
          />
        </motion.svg>

        {/* Pill: outer = enter animation, inner = infinite bob */}
        <motion.div
          className="z-100"
          style={{ position: "absolute", top: 205, left: 224 }}
          initial={{ y: 60, opacity: 0 }}
          animate={revealed ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
          transition={{ duration: 1.5, type: "spring", delay: 0.7 }}
        >
          <motion.div
            className={`${theme == "dark" ? "bg-black" : "bg-darkestBlue"} flex px-5 py-2`}
            style={{ borderRadius: "30px", rotate: -14.8 }}
            animate={{ y: [0, -15, 0] }}
            transition={{
              y: { duration: 5, times: [0, 0.5, 1], ease: "easeInOut", repeat: Infinity },
            }}
          >
            <span className="text-white flex w-full bitCount text-2xl">A DESIGN PORTFOLIO!</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroPageLogo;