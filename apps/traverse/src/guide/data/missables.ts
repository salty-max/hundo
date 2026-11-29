import type { Missable, SourceLink } from "@hundo/core/types";

/**
 * Entries that can be lost for good. An entry belongs here only when two independent sources agree on the exact condition. Nothing
 * the guide counts qualifies: the Rabbit Hole's Camping Set and World Terminus's Elixir can be lost, but they're consumables, named in
 * their rows with the warning. facts-to-verify.md has the candidates looked at and why each stays out.
 */
export const missables: Missable[] = [];

/** What the guide can honestly say while nothing is flagged. */
export const reassurance: { text: string; sources: SourceLink[] } = {
  text: "The game’s last door is a point of no return, and its last save point stands just before it: keep a save there before you go through.",
  sources: [
    ["The game’s final save point, at the end of the last world (KH Wiki)", "https://www.khwiki.com/End_of_the_World"],
    ["The door is the point of no return, and what you can still do before it (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"],
  ],
};
