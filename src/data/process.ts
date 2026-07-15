import type { ProcessStep } from "@/types";

/* The design process narrative — rendered by the Process section. */

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "Every project starts with questions, not pixels. Stakeholder interviews, user research and competitive analysis define the real problem worth solving.",
  },
  {
    index: "02",
    title: "Define",
    description:
      "Findings become direction: principles, user flows and information architecture that give every later decision something to answer to.",
  },
  {
    index: "03",
    title: "Design",
    description:
      "Structure first, surface second. Wireframes evolve into interface systems — tokens, components and motion that scale beyond one screen.",
  },
  {
    index: "04",
    title: "Deliver",
    description:
      "Prototypes are tested, refined and handed off with the documentation engineers actually want. Then we measure what shipped.",
  },
];
