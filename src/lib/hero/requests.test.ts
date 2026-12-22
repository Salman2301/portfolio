import { describe, expect, it } from "vitest";
import { TODAY } from "./history";
import { answer, ASK_MAX, CHIPS, findColour, NAME_MAX, pageAfter, type Change } from "./requests";

const change = (ask: string): Change => {
  const a = answer(ask);
  if (a.kind !== "change") throw new Error(`“${ask}” gave ${a.kind}`);
  return a.change;
};
const after = (...asks: string[]) => pageAfter(asks.map(change), asks.length);

describe("requests that change the page", () => {
  it("hires Salman, with an offer ready to send", () => {
    for (const ask of ["you’re hired", "You're hired!", "hire you", "I want to hire you", "here is an offer", "looking for a senior engineer"]) {
      expect(after(ask).who, ask).toBe("hired");
    }
    expect(after("you’re hired").primary.href).toMatch(/^mailto:admin@salman2301\.com\?subject=You%E2%80%99re%20hired&body=/);
  });

  it("puts a name in the headline", () => {
    expect(after("my name is priya").who).toBe("Priya");
    expect(after("hi, I'm Zoë from Berlin").who).toBe("Zoë");
    expect(after("call me Jean-Luc, please").who).toBe("Jean-Luc");
    expect(after("my name’s O’Neil").who).toBe("O’Neil");
    expect(after("i'm bored").who).toBe("bored");
    expect(after("my name is Priya").lead).toContain("my name on it");
  });

  it("keeps markup and link syntax out of a name", () => {
    expect(after(`my name is <b onclick="x">`).who).toBe("B onclickx");
    expect(after("my name is Ann&cc=evil").primary.href).not.toContain("&cc");
  });

  it("asks again for a name that is missing or does not fit", () => {
    expect(answer("my name is ")).toMatchObject({ kind: "say", title: "Who?" });
    expect(answer(`my name is ${"x".repeat(NAME_MAX + 1)}`)).toMatchObject({ kind: "say", title: "Too long." });
  });

  it("knows the looks", () => {
    expect(after("make it silly").look).toBe("silly");
    expect(after("draw it like a cartoon").look).toBe("silly");
    expect(after("make it 1999").look).toBe("1999");
    expect(after("comic sans please").look).toBe("1999");
    expect(after("make it silly", "back to normal").look).toBe("plain");
  });

  it("knows CSS colours, in one word, two words or hex", () => {
    expect(findColour("make it hot pink")).toEqual({ css: "hotpink", said: "hot pink" });
    expect(findColour("light blue")?.css).toBe("lightblue");
    expect(findColour("#FF00aa please")?.css).toBe("#ff00aa");
    expect(findColour("nothing here")).toBeNull();
    expect(after("make it pink").tint).toBe("pink");
  });

  it("knows light, dark, upside down, centered and sizes", () => {
    expect(after("light mode").light).toBe(true);
    expect(after("light mode", "dark mode").light).toBe(false);
    expect(after("turn it upside down").flipped).toBe(true);
    expect(after("flip it", "flip it").flipped).toBe(false);
    expect(after("this is not center").centered).toBe(true);
    expect(after("make the logo bigger", "bigger").size).toBe(2);
    expect(after(...Array(9).fill("bigger")).size).toBe(3);
    expect(after("smaller").size).toBe(-1);
  });

  it("stacks changes, and leaves out the ones past the count", () => {
    const changes = ["make it pink", "my name is Priya", "make it silly"].map(change);
    expect(pageAfter(changes, 3)).toMatchObject({ tint: "pink", who: "Priya", look: "silly" });
    expect(pageAfter(changes, 2)).toMatchObject({ tint: "pink", who: "Priya", look: "plain" });
    expect(pageAfter(changes, 0)).toEqual(TODAY);
  });

  it("never edits the page it is given", () => {
    const before = JSON.stringify(TODAY);
    after("you’re hired", "make it 1999", "upside down", "bigger");
    expect(JSON.stringify(TODAY)).toBe(before);
  });
});

describe("requests that do not", () => {
  it("undoes, resets and replays", () => {
    expect(answer("undo").kind).toBe("undo");
    expect(answer("go back").kind).toBe("undo");
    expect(answer("start over").kind).toBe("reset");
    expect(answer("play it again").kind).toBe("replay");
  });

  it("points at the pages of the site", () => {
    expect(answer("show me your resume")).toMatchObject({ link: { href: "/resume" } });
    expect(answer("projects")).toMatchObject({ link: { href: "/projects" } });
    expect(answer("read the blog")).toMatchObject({ link: { href: "/blog" } });
  });

  it("says so when it cannot, and offers to email the request", () => {
    const a = answer("add a \"cat\" & a dog");
    expect(a).toMatchObject({ kind: "say", title: "Not yet." });
    if (a.kind !== "say") throw new Error("unreachable");
    expect(decodeURIComponent(a.link!.href)).toContain("“add a \"cat\" & a dog”");
    expect(a.link!.href.split("?")[1].split("&")).toHaveLength(2);
  });

  it("answers an empty request and cuts a very long one", () => {
    expect(answer("   ")).toMatchObject({ kind: "say", title: "Your turn." });
    expect(change("make it pink " + "x".repeat(500)).ask).toHaveLength(ASK_MAX);
  });
});

describe("the buttons under the prompt", () => {
  it("all work, and the last one waits for a name", () => {
    for (const chip of CHIPS.slice(0, -1)) expect(answer(chip).kind, chip).toBe("change");
    expect(CHIPS.at(-1)).toMatch(/ $/);
    expect(answer(`${CHIPS.at(-1)}Priya`).kind).toBe("change");
  });
});
