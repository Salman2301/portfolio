// Small text helpers shared by the pages.

export interface TextPart {
  text: string;
  /** True for a run of digits (with its sign, commas and points), so it can be set as a reading. */
  figure: boolean;
}

/** Splits "+6600 Contributions" into the figure and the words around it; nothing is dropped. */
export function splitFigures(text: string): TextPart[] {
  return text
    .split(/(\+?\d[\d.,]*\d|\+?\d)/)
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, figure: /^\+?\d/.test(part) }));
}

/** Sets the apostrophe inside a word ("He's", "don't") as the typographic one; no word changes. */
export function curlApostrophes(text: string): string {
  return text.replace(/(\p{L})'(?=\p{L})/gu, "$1\u2019");
}
