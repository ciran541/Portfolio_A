/**
 * Copy in src/data marks emphasis with asterisks: "Selected *work*",
 * "Let's make it *divine.*" — spans may cover several words.
 * This splits a string into words, flagging the emphasised ones, so
 * animated components can render them word-by-word.
 */
export interface EmphasisWord {
  text: string;
  em: boolean;
}

export function parseEmphasis(input: string): EmphasisWord[] {
  let inEm = false;
  return input.split(" ").map((raw) => {
    let text = raw;
    const opens = text.startsWith("*");
    if (opens) text = text.slice(1);
    const closes = text.endsWith("*");
    if (closes) text = text.slice(0, -1);
    const em = inEm || opens;
    if (opens) inEm = true;
    if (closes) inEm = false;
    return { text, em };
  });
}

/** The plain string, asterisks removed — for aria-labels and metadata. */
export const stripEmphasis = (input: string) => input.replaceAll("*", "");
