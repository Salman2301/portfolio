// The Crab Inside You: shop facts and the free sneak peek.
// The sneak peek is copied word for word from the final PDF (book pages 3 to 5):
// the Introduction and the opening of chapter 1, "The Crab story", up to section 1.1.

export const BOOK = {
  slug: "the-crab-inside-you",
  title: "The Crab Inside You",
  subtitle: "Why you end up where you started, again",
  author: "Salman",
  price: "$4.99",
  priceValue: "4.99",
  currency: "USD",
  pages: 247,
  formats: ["PDF", "EPUB"],
  buyUrl: "https://salman2301.gumroad.com/l/the-crab-inside-you",
  cover: "/asset/book/cover-800.jpg",
  coverSmall: "/asset/book/cover-400.jpg",
  banner: "/asset/book/banner-1600.jpg",
  ogImage: "/asset/og/book.jpg",
  blurb:
    "A crab in an open bucket could climb out at any moment, yet the others pull it back every time. This book is about the crab inside you: the habits, fears and stories that keep pulling you back to where you started, and how to finally climb out.",
  pitch: "Find the crabs pulling you back, and finally climb out of the bucket.",
  contents: [
    "Introduction",
    "1. The Crab story",
    "2. Stories of other crabs",
    "3. Identify your crab",
    "4. List all the crabs",
    "5. Tackle your crabs",
    "6. Be grateful for the crabs you already have",
    "Closing: climb again",
    "Appendix: a blank crab card, a 7-day crab reset worksheet and where to get help",
  ],
} as const;

export interface PeekSection {
  heading: string;
  paragraphs: string[];
}

export const SNEAK_PEEK: PeekSection[] = [
  {
    heading: "Introduction",
    paragraphs: [
      "Do you end up where you started… again?",
      "This is a book about how and why it keeps happening to you.",
      "And maybe you’ll find something new this time, and try again.",
      "So, let’s get started.",
    ],
  },
  {
    heading: "1. The Crab story",
    paragraphs: [
      "The title of this book, The Crab Inside You, comes from a well-known story. If you haven’t heard it, here it is: the story of the crabs in a bucket.",
      "The story goes like this…",
      "A fisherman is collecting crabs. When he finds crabs crawling on the beach sand or in the shallow water, he picks them up with his bare hands and drops them into an open bucket.",
      "But why doesn’t the fisherman bother to put a lid on the bucket? The answer lies in the crabs themselves.",
      "The crabs are alive and could escape at any moment, yet something holds them back. When one brave crab starts to climb up the side of the bucket to break free, something strange happens. The other crabs notice, and as if by instinct, they reach out and grab the climber’s leg. Together they pull it back down, and it tumbles to the bottom of the bucket, right back where it started. Every crab wants to be free, but every escape attempt ends the same way, so they all stay in the bucket.",
      "And the cycle repeats, again and again. That is why the fisherman doesn’t need a lid. He knows that no matter how many times the crabs try, they will pull each other back. The crabs keep themselves trapped.",
      "Just like that, there is a Crab inside you that keeps pulling you back to where you were.",
      "Back to where you started. Maybe you don’t realise it. Maybe you do, but you can’t help yourself. Well, this book is about that, and it will help you identify and overcome your Crabs.",
      "And not every crab is bad. This book also looks at the crabs that help you succeed. So, let’s get into it.",
    ],
  },
];

/** The blurb's first sentence is the story; the rest is what the book does with it. */
export function splitBlurb(blurb: string): { story: string; promise: string } {
  const end = blurb.indexOf(". ");
  if (end === -1) return { story: blurb, promise: "" };
  return { story: blurb.slice(0, end + 1), promise: blurb.slice(end + 1).trim() };
}

/** "1. The Crab story" becomes its number and its title; an unnumbered part keeps its whole line. */
export function chapterEntry(line: string): { number: string; title: string } {
  const numbered = /^(\d+)\.\s+(.*)$/.exec(line);
  return numbered ? { number: numbered[1], title: numbered[2] } : { number: "", title: line };
}

export function wordCount(sections: PeekSection[]): number {
  return sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}
