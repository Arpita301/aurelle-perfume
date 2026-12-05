"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedText({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 80,
  by = "word", // "word" | "char"
  once = true,
}) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          if (once) io.disconnect();
        } else if (!once) {
          setShow(false);
        }
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const parts = by === "char" ? Array.from(text) : text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {parts.map((part, i) => {
        const d = delay + i * stagger;
        return (
          <span key={i} aria-hidden="true">
            <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
              <span
                className={`inline-block will-change-transform ${wordClassName}`}
                style={{
                  transform: show ? "translateY(0)" : "translateY(110%)",
                  opacity: show ? 1 : 0,
                  transition: `transform 900ms cubic-bezier(0.22,1,0.36,1) ${d}ms, opacity 700ms ease ${d}ms`,
                }}
              >
                {part === " " ? "\u00A0" : part}
              </span>
            </span>
            {by === "word" && i < parts.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}