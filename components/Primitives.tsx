"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function isPlaceholderValue(value: string): boolean {
  return /\[.+\]/.test(value);
}

export function PlaceholderText({ value }: { value: string }) {
  if (!isPlaceholderValue(value)) {
    return <>{value}</>;
  }

  return (
    <span className="rounded bg-yellow-300 px-2 py-1 font-semibold text-zinc-900">
      {value}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${
            light ? "text-amber-200" : "text-[#C9973A]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-heading text-3xl font-semibold leading-tight md:text-4xl ${
          light ? "text-[#FAF6F0]" : "text-[#1A1A1A]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-amber-50/90" : "text-[#6B6B6B]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function GoldDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-4 h-px w-28 bg-gradient-to-r from-transparent via-[#C9973A] to-transparent"
    />
  );
}
