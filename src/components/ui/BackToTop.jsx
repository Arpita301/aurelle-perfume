"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CSS = `
@keyframes bt-bob {
  0%, 100% { transform: translateY(2px); }
  50%      { transform: translateY(-3px); }
}
@keyframes bt-fly {
  0%   { transform: translateY(0);     opacity: 1; }
  45%  { transform: translateY(-160%); opacity: 0; }
  46%  { transform: translateY(160%);  opacity: 0; }
  100% { transform: translateY(0);     opacity: 1; }
}
@keyframes bt-pulse {
  0%   { transform: scale(1);   opacity: 0.5; }
  100% { transform: scale(1.6); opacity: 0; }
}

.bt-arrow { animation: bt-bob 2.2s ease-in-out infinite; }
.bt-btn:hover .bt-arrow,
.bt-btn:focus-visible .bt-arrow { animation: bt-fly 0.7s cubic-bezier(0.22, 1, 0.36, 1) infinite; }

.bt-pulse { animation: bt-pulse 2.6s ease-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .bt-arrow, .bt-pulse { animation: none !important; }
}
`;

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`bt-btn group fixed bottom-6 right-6 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-black/70 text-gold shadow-[0_0_24px_rgba(201,162,75,0.15)] backdrop-blur-md transition-all duration-500 hover:bg-gold hover:text-black hover:shadow-[0_0_32px_rgba(201,162,75,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft md:bottom-8 md:right-8 ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-8 opacity-0"
        }`}
      >
        {/* soft pulse behind the button */}
        <span
          aria-hidden="true"
          className="bt-pulse pointer-events-none absolute inset-0 rounded-full border border-gold/50"
        />

        {/* scroll progress ring */}
        <svg
          viewBox="0 0 52 52"
          className="absolute inset-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            className="stroke-gold/20"
            strokeWidth="1.5"
          />
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            className="stroke-gold group-hover:stroke-black"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.15s linear" }}
          />
        </svg>

        {/* arrow (clipped so the fly-up looks clean) */}
        <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
          <ArrowUp size={20} strokeWidth={1.6} className="bt-arrow" />
        </span>
      </button>
    </>
  );
}