import { Fragment } from "react";
import { MARQUEE } from "@/data/home";
import { Marquee } from "@/components/motion/Marquee";

/**
 * Two crossing ribbons of text, like strips of tape slapped across the
 * page: a cream band (serif disciplines) over a rose band (handwritten
 * verbs) running the other way.
 */
export function MarqueeBands() {
  return (
    <section aria-label="What I do" className="relative overflow-hidden bg-oxblood py-20 md:py-32">
      <div className="relative">
        <div aria-hidden className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[5deg] bg-rose py-2 md:py-3">
          <Marquee speed={38} reverse>
            {MARQUEE.secondary.map((word) => (
              <span key={word} className="px-6 font-script text-2xl text-cream md:text-3xl">
                {word} ✿
              </span>
            ))}
          </Marquee>
        </div>

        <div className="relative mx-[-5%] -rotate-3 bg-cream py-3 shadow-(--shadow-paper) md:py-5">
          <Marquee speed={45}>
            {MARQUEE.primary.map((word) => (
              <Fragment key={word}>
                <span className="text-display-sm px-6 italic text-bark md:px-10">{word}</span>
                <span aria-hidden className="text-2xl text-rose">✺</span>
              </Fragment>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
