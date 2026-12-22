// What a visitor can ask the hero to change. Plain rules, no model: a request either becomes a commit on top of
// Salman's, a small answer, or an honest "not yet" with a way to email it.
import { SITE } from "../site";
import { TODAY, type HeroPage, type Slot } from "./history";

/** A request that changed the page: one commit by the visitor. */
export interface Change {
  /** What they typed: the commit's subject. */
  ask: string;
  reply: string;
  changed: Slot[];
  apply: (page: HeroPage) => HeroPage;
}

export interface Link {
  label: string;
  href: string;
}

export type Answer =
  | { kind: "change"; change: Change }
  | { kind: "undo" }
  | { kind: "reset" }
  | { kind: "replay" }
  | { kind: "say"; title: string; text: string; link?: Link };

/** The longest headline that still reads as one line. */
export const NAME_MAX = 16;
export const ASK_MAX = 120;

/** Shown under the prompt; the last one is left for the visitor to finish. */
export const CHIPS = ["you’re hired", "make it silly", "make it 1999", "make it pink", "my name is "];

export function mailto(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const COLOURS = new Set(
  ("aliceblue antiquewhite aqua aquamarine azure beige bisque blanchedalmond blue blueviolet brown burlywood cadetblue " +
    "chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen " +
    "darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue " +
    "darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen " +
    "fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory " +
    "khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgray lightgreen lightgrey " +
    "lightpink lightsalmon lightseagreen lightskyblue lightyellow lime limegreen linen magenta maroon mediumblue " +
    "mediumorchid mediumpurple mediumseagreen mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream " +
    "mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen " +
    "paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown " +
    "royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray snow " +
    "springgreen steelblue tan teal thistle tomato turquoise violet wheat yellow yellowgreen").split(" "),
);

/** The first colour in a request: a hex code, or a CSS name in one word or two (“hot pink”). */
export function findColour(text: string): { css: string; said: string } | null {
  const hex = /#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/i.exec(text)?.[0];
  if (hex) return { css: hex.toLowerCase(), said: hex };
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  for (let i = 0; i < words.length; i++) {
    const pair = words[i] + (words[i + 1] ?? "");
    if (words[i + 1] && COLOURS.has(pair)) return { css: pair, said: `${words[i]} ${words[i + 1]}` };
    if (COLOURS.has(words[i])) return { css: words[i], said: words[i] };
  }
  return null;
}

/** What follows “my name is”, cut at the first thing that is not a name. */
function nameFrom(text: string): string | null {
  const said = /(?:\bmy name(?:'s| is)|\bcall me|\bname:|\bi am|\bi'?m)\s+(.+)$/i.exec(text)?.[1];
  if (!said) return null;
  return said
    .split(/[,.!?;:]|\s(?:and|but|so|please|from|on it)\b/i)[0]
    .replace(/[^\p{L}\p{M}\p{N} '’-]/gu, "")
    .replace(/'/g, "’")
    .trim();
}

const capital = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1);

/** Every rule, first match wins. */
export function answer(asked: string): Answer {
  const ask = asked.replace(/\s+/g, " ").trim().slice(0, ASK_MAX);
  const text = ask.replace(/[‘’`]/g, "'").toLowerCase();
  const commit = (reply: string, changed: Slot[], apply: Change["apply"]): Answer => ({
    kind: "change",
    change: { ask, reply, changed, apply },
  });
  const say = (title: string, text: string, link?: Link): Answer => ({ kind: "say", title, text, link });

  if (!ask) return say("Your turn.", "Type a change, or press one of the buttons below.");
  if (/^(undo|revert|go back|ctrl[ +]?z|git revert)\b|^back$/.test(text)) return { kind: "undo" };
  if (/^(reset|start over|clear|git reset)\b/.test(text)) return { kind: "reset" };
  if (/^(replay|rewind|play( it)? again)\b|^again$/.test(text)) return { kind: "replay" };

  if (/\bhir(e|ed|ing)\b|\b(job|offer)\b|\blooking for an? .*\b(engineer|developer|dev)\b/.test(text)) {
    return commit("Off the market, in this tab at least.", ["head", "lead", "open", "primary", "second"], (page) => ({
      ...page,
      who: "hired",
      hired: true,
      lead: "That was quick. Send the offer and this commit gets merged.",
      open: "No longer open to a senior engineer role",
      primary: {
        label: "Send the offer",
        href: mailto("You’re hired", "Hi Salman,\n\nI hired you on your homepage. Now let’s make it official.\n\n"),
      },
      second: TODAY.second,
    }));
  }

  const name = nameFrom(ask.replace(/[‘’`]/g, "'"));
  if (name !== null) {
    if (!name) return say("Who?", "Type “my name is” and then your name.");
    if (name.length > NAME_MAX) return say("Too long.", `The headline holds ${NAME_MAX} letters. A first name does it.`);
    const isName = /\b(name|call me)\b/.test(text);
    const who = isName ? capital(name) : name;
    const same = who.toLowerCase() === SITE.name.toLowerCase();
    return commit(same ? "Two of us, then." : isName ? `Nice to meet you, ${who}.` : "If you say so.", ["head", "lead", "open", "primary"], (page) => ({
      ...page,
      who,
      hired: false,
      lead: "I only came to look at Salman’s page. Now it has my name on it.",
      open: "Open to hiring a senior engineer, full-time or contract",
      primary: { label: "Say hi to Salman", href: mailto(`Hi from ${who}`, `Hi Salman,\n\n${who} here. I put my name on your homepage.\n\n`) },
      second: TODAY.second,
    }));
  }
  if (/\bmy name\b/.test(text)) return say("Who?", "Type “my name is” and then your name.");

  if (/\b(1999|1998|90'?s|nineties|geocities|myspace|retro|old ?school|netscape|comic sans|web 1|windows 9[58])\b/.test(text)) {
    return commit("Best viewed in Netscape Navigator, 800 × 600.", [], (page) => ({ ...page, look: "1999" }));
  }
  if (/\b(silly|funny|cute|cartoon|illustrat\w*|draw\w*|doodle\w*|sketch\w*|crayon\w*|googly|eyes|kids?|childish)\b/.test(text)) {
    return commit("Silly and illustrated. They can see your pointer.", [], (page) => ({ ...page, look: "silly" }));
  }
  if (/\b(normal|plain|boring|serious|professional)\b/.test(text)) {
    return commit("Back to business.", [], (page) => ({ ...page, look: "plain", tint: null, light: false, flipped: false, centered: false, size: 0 }));
  }

  const colour = findColour(text);
  if (colour) {
    return commit(`${capital(colour.said)} it is, all the way down the page.`, [], (page) => ({ ...page, look: "plain", light: false, tint: colour.css }));
  }
  if (/\b(light|white|bright|day)\b/.test(text)) {
    return commit("Lights on, all the way down the page.", [], (page) => ({ ...page, look: "plain", light: true, tint: null }));
  }
  if (/\b(dark|black|night)\b/.test(text)) {
    return commit("Lights off.", [], (page) => ({ ...page, look: "plain", light: false, tint: null }));
  }

  if (/\b(upside|flip\w*|rotate|turn (it )?(over|around)|australia)\b/.test(text)) {
    return commit("Ask again to turn it back.", [], (page) => ({ ...page, flipped: !page.flipped }));
  }
  if (/\b(cent(er|re)(ed|d)?|middle)\b/.test(text)) {
    return commit("Centered. Salman asked for that once, too.", [], (page) => ({ ...page, centered: true }));
  }
  if (/\b(big(ger)?|larger?|huge|enormous)\b/.test(text)) {
    return commit("Bigger. Somebody always asks.", [], (page) => ({ ...page, size: Math.min(page.size + 1, 3) }));
  }
  if (/\b(small(er)?|tiny|little)\b/.test(text)) {
    return commit("Smaller. Nobody ever asks for that.", [], (page) => ({ ...page, size: Math.max(page.size - 1, -3) }));
  }

  if (/\b(resume|résumé|cv)\b/.test(text)) return say("Right here.", "The resume, on one page.", { label: "Open the resume", href: "/resume" });
  if (/\b(contact|e-?mail|message|talk|call|reach)\b/.test(text)) {
    return say("Say hello.", SITE.email, { label: "Write an email", href: mailto("Hello", "Hi Salman,\n\n") });
  }
  if (/\b(projects?|work|portfolio|apps?|vibeboard|orange inbox|mcp)\b/.test(text)) {
    return say("Right here.", "What is being built now, and what came before.", { label: "See the projects", href: "/projects" });
  }
  if (/\b(blog|posts?|writing|articles?)\b/.test(text)) return say("Right here.", "Notes from building.", { label: "Read the blog", href: "/blog" });
  if (/\b(book|crab)\b/.test(text)) return say("Right here.", "The Crab Inside You.", { label: "Read the sneak peek", href: "/book" });
  if (/\b(help|what can|how does|how do|commands?|who are you|what is this|what are you|hello|hey|hi)\b/.test(text)) {
    return say("A page you can edit.", "Try a colour, a name, light, upside down, bigger, centered, or undo.");
  }

  return say("Not yet.", "That isn’t one of the dozen changes I know.", {
    label: "Ask Salman for it",
    href: mailto("A change for your homepage", `Hi Salman,\n\nI asked your homepage for this and it couldn’t do it:\n\n“${ask}”\n\n`),
  });
}

/** The page after the visitor's first `count` changes. */
export function pageAfter(changes: Change[], count: number): HeroPage {
  return changes.slice(0, count).reduce((page, change) => change.apply(page), TODAY);
}
