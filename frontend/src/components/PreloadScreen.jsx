'use client'
import { useEffect, useState } from "react";
import { useTheme } from "@/context/themeContext";
import { motion } from "motion/react";

const BASE = "/assets/loading";
const FRAMES = ["Text2", "Text3", "Text4", "Text5", "Text6", "Text7", "Text8", "Text9"].map(
  (n) => `${BASE}/${n}.svg`
);

// id of the <img> in HeroPageLogo that the loader lines itself up with
const ANCHOR_ID = "hero-text-anchor";

// Follows the hero text on the page so the loader's frames sit exactly where
// the real text will be. Polls per animation frame because the logo scales
// via CSS transform (ResizeObserver wouldn't see that).
function useAnchorRect() {
  const [state, setState] = useState({ checked: false, rect: null });

  useEffect(() => {
    let raf;
    const tick = () => {
      const el = document.getElementById(ANCHOR_ID);
      const r = el ? el.getBoundingClientRect() : null;
      setState((prev) => {
        const next = r && r.width
          ? {
              left: r.left,
              top: r.top,
              width: r.width,
              height: r.height,
              visible:
                r.left >= 0 &&
                r.top >= 0 &&
                r.right <= window.innerWidth &&
                r.bottom <= window.innerHeight,
            }
          : null;
        const p = prev.rect;
        const same =
          (!p && !next) ||
          (p && next &&
            Math.abs(p.left - next.left) < 0.5 &&
            Math.abs(p.top - next.top) < 0.5 &&
            Math.abs(p.width - next.width) < 0.5 &&
            p.visible === next.visible);
        return prev.checked && same ? prev : { checked: true, rect: next };
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  return state;
}

export default function PreloadScreen({ progress, hidden, finished: done, onHidden }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const html = document.documentElement.style;
    const body = document.body.style;
    const previousHtmlOverflow = html.overflow;
    const previousBodyOverflow = body.overflow;

    html.overflow = "hidden";
    body.overflow = "hidden";

    return () => {
      html.overflow = previousHtmlOverflow;
      body.overflow = previousBodyOverflow;
    };
  }, []);

  const { checked, rect } = useAnchorRect();
  const finished = done || hidden; // keep flipping until the gate says we're done

  const {theme} = useTheme();

  // Same file the hero uses, so the last frame is pixel-identical to the page.
  const FINAL_FRAME = theme == 'dark' ? "/assets/landingpage/HeroPageText-Dark.svg" : "/assets/landingpage/HeroPageText.svg";
  const ALL = [...FRAMES, FINAL_FRAME];
  const FINAL_INDEX = ALL.length - 1;
  const FRAME_MS = 150;
  const FADE = "0.5s ease";

  useEffect(() => {
    if (finished) {
      setFrame(FINAL_INDEX);
      return;
    }
    const id = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => clearInterval(id);
  }, [finished]);

  const visibleRect = rect?.visible ? rect : null;

  // Align with the hero text only when it fits in the viewport.
  const box = visibleRect
    ? { left: visibleRect.left, top: visibleRect.top, width: visibleRect.width, height: visibleRect.height }
    : {
        left: "50%",
        top: "50%",
        width: "clamp(200px, 30vw, 398px)",
        aspectRatio: "398 / 276",
        transform: "translate(-50%, -50%)",
      };

  const barLeft = visibleRect ? visibleRect.left + visibleRect.width / 2 : "50%";
  const barTop = visibleRect ? `${visibleRect.top + visibleRect.height + 24}px` : "calc(50% + 170px)";

  return (
    <motion.div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        color: "#fff",
        pointerEvents: hidden ? "none" : "auto",
      }}
    >
      {/* Background fades out and reveals the page */}
      <div
        onTransitionEnd={(e) => {
          if (hidden && e.target === e.currentTarget) onHidden?.();
        }}
        style={{
          position: "absolute",
          inset: 0,
          background: "#1F252B",
          opacity: hidden ? 0 : 1,
          transition: `opacity ${FADE}`,
        }}
      />

      {/* Frames: all stacked so there's no decode flicker.
          Hidden until the anchor has been measured to avoid a jump. */}
      <motion.div
        style={{
          position: "absolute",
          ...box,
          visibility: checked ? "visible" : "hidden",
          opacity: hidden ? 0 : 1,
          transition: `opacity ${FADE}`,
        }}
      >
        {ALL.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: i === frame ? 1 : 0,
            }}
          />
        ))}
      </motion.div>

      {/* Progress */}
      <div
        style={{
          position: "absolute",
          left: barLeft,
          top: `min(${barTop}, calc(100% - 70px))`,
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          visibility: checked ? "visible" : "hidden",
          opacity: hidden ? 0 : 1,
          transition: "opacity 0.2s ease",
        }}
      >
        <div className="bg-[#00122c]" style={{ width: 200, height: 4, borderRadius: 2 }}>
          <div
            style={{
              width: `${Math.round(progress * 100)}%`,
              height: "100%",
              background: "#fff",
              borderRadius: 2,
              transition: "width 0.2s ease",
            }}
          />
        </div>
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </motion.div>
  );
}