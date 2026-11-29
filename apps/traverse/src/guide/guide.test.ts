import { allRows, chapters, rowsByTag } from "@hundo/core/guide";
import { STORAGE_KEY, validateState } from "@hundo/core/progress-state";
import { THEME_KEY } from "@hundo/core/store/theme";
import { AWAKE_KEY } from "@hundo/core/store/awake";
import { PLACE_KEY } from "@hundo/core/store/place";
import { SYNC_KEY } from "@hundo/core/sync/local";
import { PERSIST_KEY } from "@hundo/core/persistence";
import { COUNTS_KEY } from "@hundo/core/counts";
import { BUILD_ASKED_KEY, BUILD_KEY } from "@hundo/core/store/build";
import { SUMMARY_COOKIE } from "@hundo/core/summary";
import { flatten } from "@hundo/core/sync/fields";
import { brand } from "./brand";
import { targets } from "./config";

const [a] = allRows.map((row) => row.id);

// The game's fixed lists, each total on two hosts (facts-to-verify.md names them). The puppies are counted by the chest, three to one.
const GAME = { journal: 8, trinity: 46, report: 13, recipe: 33, spell: 21, summon: 6, postcard: 10, clock: 12, mission: 30, blueprint: 48, art: 7 };

describe("Kingdom Hearts Final Mix completion", () => {
  it("cites sources for every chapter, and gives every row directions", () => {
    for (const chapter of chapters) expect(chapter.sources.length, chapter.title).toBeGreaterThan(0);
    for (const row of allRows) expect(row.text.trim(), row.id).not.toBe("");
  });

  it("counts the game's own lists at their totals", () => {
    for (const [tag, total] of Object.entries(GAME)) {
      expect(targets.find((target) => target.tag === tag)?.goal, tag).toBe(total);
      expect(rowsByTag(tag), tag).toHaveLength(total);
    }
  });

  it("counts 99 puppies in 33 chests of three", () => {
    expect(targets.find((target) => target.tag === "puppy")?.goal).toBe(99);
    const chests = rowsByTag("puppy");
    expect(chests).toHaveLength(33);
    for (const chest of chests) expect(chest.quantity, chest.id).toBe(3);
  });

  it("counts both secret movies, the first before the deep dive", () => {
    const movies = rowsByTag("ending").map((row) => row.id);
    expect(movies).toEqual(["ending-another-side", "ending-deep-dive"]);
  });

  it("keeps the guide's id, which backups and the sync API name it by", () => {
    expect(brand.id).toBe("kingdom-hearts-final-mix");
  });
});

describe("storage", () => {
  // Readers' progress, theme and sync ledger live under these keys on this domain: new keys start every reader from nothing.
  it("keeps its storage keys", () => {
    expect(STORAGE_KEY).toBe("hundo-traverse.v1");
    expect(THEME_KEY).toBe("hundo-traverse.theme");
    expect(AWAKE_KEY).toBe("hundo-traverse.awake");
    expect(PLACE_KEY).toBe("hundo-traverse.place");
    expect(SYNC_KEY).toBe("hundo-traverse.sync");
    expect(PERSIST_KEY).toBe("hundo-traverse.persist");
    expect(COUNTS_KEY).toBe("hundo-traverse.counts");
    expect(BUILD_KEY).toBe("hundo-traverse.build");
    expect(BUILD_ASKED_KEY).toBe("hundo-traverse.build-asked");
    // and the cookie hundo.quest reads this guide's progress from (core's summary.ts), set on every hundo.quest host
    expect(SUMMARY_COOKIE).toBe("hundo_p_kingdom-hearts-final-mix");
  });
});

describe("Traverse Town sync", () => {
  it("has no state of its own to sync beyond the shared fields", () => {
    expect(Object.keys(flatten(validateState({ version: 3, guide: "kingdom-hearts-final-mix", checks: { [a]: true }, ceiling: 2, chapter: 2, spoilers: true }))).sort()).toEqual([`c:${a}`, "ceiling", "chapter", "spoilers"].sort());
  });
});
