import { describe, expect, it } from "vitest";
import { curlApostrophes, splitFigures } from "./format";

describe("splitFigures", () => {
  const figures = (text: string) => splitFigures(text).filter((p) => p.figure).map((p) => p.text);

  it("finds the figure in a profile reading", () => {
    expect(splitFigures("523 Honor")).toEqual([
      { text: "523", figure: true },
      { text: " Honor", figure: false },
    ]);
    expect(figures("+6600 Contributions")).toEqual(["+6600"]);
    expect(figures("Level 1 seller")).toEqual(["1"]);
    expect(figures("Level 11")).toEqual(["11"]);
  });

  it("keeps commas and points inside a figure, but not a full stop after it", () => {
    expect(figures("1,000 lines")).toEqual(["1,000"]);
    expect(figures("rated 4.9.")).toEqual(["4.9"]);
  });

  it("never drops or changes a character", () => {
    for (const text of ["523 Honor", "+1340 Blitz Rank", "Level 1 seller", "no figures here", "", "7"]) {
      expect(splitFigures(text).map((p) => p.text).join("")).toBe(text);
    }
  });

  it("returns one plain part when there is no figure", () => {
    expect(splitFigures("Open source")).toEqual([{ text: "Open source", figure: false }]);
    expect(splitFigures("")).toEqual([]);
  });
});

describe("curlApostrophes", () => {
  it("curls the apostrophe inside a word and nothing else", () => {
    expect(curlApostrophes("He's not only proficient, he's kind.")).toBe("He\u2019s not only proficient, he\u2019s kind.");
    expect(curlApostrophes("didn\u2019t")).toBe("didn\u2019t");
    expect(curlApostrophes("a 'quoted' word and 5' tall")).toBe("a 'quoted' word and 5' tall");
  });

  it("keeps every word and the length of the text", () => {
    const text = "He's always approachable. It's what stands out.";
    expect(curlApostrophes(text).length).toBe(text.length);
    expect(curlApostrophes(text).replace(/\u2019/g, "'")).toBe(text);
  });
});
