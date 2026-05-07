"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "MLRIT gave me more than a degree — the labs, hackathons, and mentorship shaped how I think about engineering today.",
    name: "Ananya Reddy",
    role: "CSE '23 · Software Engineer at Microsoft",
  },
  {
    quote:
      "The placement support and industry exposure here are unmatched. I cracked my dream role months before graduation.",
    name: "Rahul Verma",
    role: "ECE '24 · Analyst at Goldman Sachs",
  },
  {
    quote:
      "From robotics club to research papers, MLRIT pushes you to build, not just learn. I left with a portfolio, not just marks.",
    name: "Priya Sharma",
    role: "Mechanical '22 · Founder, Stelo Robotics",
  },
  {
    quote:
      "What stood out was the faculty — always reachable, always invested. They turned my curiosity into a career.",
    name: "Karthik Iyer",
    role: "AIML '23 · Data Scientist at Swiggy",
  },
];

const ROTATE_MS = 5000;
const FADE_MS = 700;

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % TESTIMONIALS.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Student testimonials"
      aria-live="polite"
      className="relative w-full"
      style={{ minHeight: "10.5rem" }}
    >
      {TESTIMONIALS.map((t, i) => (
        <article
          key={i}
          aria-hidden={i !== active}
          className="absolute inset-0 rounded-2xl border border-[color:var(--border-strong)] bg-[color:var(--surface)] px-5 py-4 flex flex-col justify-between"
          style={{
            opacity: i === active ? 1 : 0,
            transition: `opacity ${FADE_MS}ms ease-in-out`,
            pointerEvents: i === active ? "auto" : "none",
          }}
        >
          <QuoteIcon />
          <p className="mt-1 text-[14px] leading-relaxed text-[color:var(--foreground)]">
            “{t.quote}”
          </p>
          <div className="mt-3 flex flex-col leading-tight">
            <span className="text-[13px] font-semibold text-[color:var(--foreground)]">
              {t.name}
            </span>
            <span className="text-[12px] text-[color:var(--foreground-muted)]">
              {t.role}
            </span>
          </div>
        </article>
      ))}

      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5"
        aria-hidden
      >
        {TESTIMONIALS.map((_, i) => (
          <span
            key={i}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === active ? "1rem" : "0.375rem",
              backgroundColor:
                i === active
                  ? "var(--accent)"
                  : "var(--border-strong)",
            }}
          />
        ))}
      </div>
    </section>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="text-[color:var(--accent)]"
    >
      <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A1.67 1.67 0 0 1 7.17 9.5V6zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83H15.5a1.67 1.67 0 0 1 1.67-1.67V6z" />
    </svg>
  );
}
