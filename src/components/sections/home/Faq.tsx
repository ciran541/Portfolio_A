"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQS } from "@/data/faq";
import { FAQ_COPY } from "@/data/home";
import { EASE } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

function FaqRow({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const id = useId();

  return (
    <Reveal delay={index * 0.06} className="border-b border-dashed border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-center justify-between gap-6 py-7 text-left"
        >
          <span className="font-display text-xl text-cream transition-colors duration-300 group-hover:text-rose md:text-2xl">
            {question}
          </span>
          <span
            aria-hidden
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line font-script text-3xl leading-none text-rose transition-[rotate,background-color] duration-500 ease-out-expo",
              open ? "rotate-45 bg-rose/10" : "group-hover:bg-white/5",
            )}
          >
            +
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE.outExpo }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-8 leading-relaxed text-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

/** A short FAQ accordion — the questions people actually ask. */
export function Faq() {
  return (
    <Section id="faq" className="pt-8 md:pt-12">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeading eyebrow={FAQ_COPY.note} title={FAQ_COPY.title} />
        </div>
        <div className="md:col-span-7">
          {FAQS.map((item, i) => (
            <FaqRow key={item.question} index={i} {...item} />
          ))}
        </div>
      </div>
    </Section>
  );
}
