import { byChapter } from "@hundo/core/format";
import type { Banner, BoardItem, GuideConfig } from "@hundo/core/types";
import { brand } from "./brand";
import chapter1 from "./data/chapter-1";
import chapter2 from "./data/chapter-2";
import chapter3 from "./data/chapter-3";
import chapter4 from "./data/chapter-4";
import chapter5 from "./data/chapter-5";
import chapter6 from "./data/chapter-6";
import chapter7 from "./data/chapter-7";
import chapter8 from "./data/chapter-8";
import chapter9 from "./data/chapter-9";
import chapter10 from "./data/chapter-10";
import chapter11 from "./data/chapter-11";
import chapter12 from "./data/chapter-12";
import chapter13 from "./data/chapter-13";
import chapter14 from "./data/chapter-14";
import chapter15 from "./data/chapter-15";
import chapter16 from "./data/chapter-16";
import chapter17 from "./data/chapter-17";
import chapter18 from "./data/chapter-18";
import chapter19 from "./data/chapter-19";
import { missables, reassurance } from "./data/missables";
import { questlines } from "./data/questlines";

const banners = byChapter(import.meta.glob<Banner>("./banners/chapter-*.webp", { eager: true, query: "?banner", import: "default" }));

/**
 * What 100% is (the user's call, 29 Nov 2026): the game keeps no percentage, and its own record is Jiminy's Journal, so the bar counts
 * the Journal's eight sections, and its puppies, Trinities and reports item by item; the game's other fixed lists beside it (recipes,
 * magic, summons, postcards, Clock Tower doors, Gummi missions, blueprints, White Mushroom Arts); and the guide's own lists of what a
 * reader finds or finishes: the equipment found or earned, the bosses, abilities, Cups, side activities, the Hundred Acre Wood's
 * episodes and both secret movies. Bought gear, consumables and story steps are named in route and search rows and count nothing.
 * facts-to-verify.md names each game total's hosts.
 */
export const targets: BoardItem[] = [
  { tag: "journal", goal: 8, list: "game" },
  { tag: "puppy", goal: 99, list: "game" },
  { tag: "trinity", goal: 46, list: "game" },
  { tag: "report", goal: 13, list: "game" },
  { tag: "recipe", goal: 33, list: "game" },
  { tag: "spell", goal: 21, list: "game" },
  { tag: "summon", goal: 6, list: "game" },
  { tag: "postcard", goal: 10, list: "game" },
  { tag: "clock", goal: 12, list: "game" },
  { tag: "mission", goal: 30, list: "game" },
  { tag: "blueprint", goal: 48, list: "game" },
  { tag: "art", goal: 7, list: "game" },
  { tag: "equipment", goal: 47, list: "guide" },
  { tag: "boss", goal: 39, list: "guide" },
  { tag: "ability", goal: 15, list: "guide" },
  { tag: "cup", goal: 12, list: "guide" },
  { tag: "activity", goal: 22, list: "guide" },
  { tag: "quest", goal: 5, list: "guide" },
  { tag: "ending", goal: 2, list: "guide" },
];

const config: GuideConfig = {
  brand,
  layout: "article",
  chapters: [
    chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9, chapter10,
    chapter11, chapter12, chapter13, chapter14, chapter15, chapter16, chapter17, chapter18, chapter19,
  ],
  sources: [
    ["The walkthrough, world by world (KHGuides)", "https://www.khguides.com/kh/traverse-town/"],
    ["Every treasure, by world and room (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["Jiminy’s Journal, section by section (KHGuides)", "https://www.khguides.com/kh/inventory/journal/"],
    ["Jiminy’s Journal (KH Wiki)", "https://www.khwiki.com/Jiminy%27s_Journal"],
    ["The 99 puppies (KH Wiki)", "https://www.khwiki.com/99_Puppies"],
    ["Every Trinity (KH Wiki)", "https://www.khwiki.com/Trinity"],
    ["Every Final Mix recipe (KH Wiki)", "https://www.khwiki.com/Synthesis"],
    ["Every item, recipe and Gummi reward (Steam)", "https://steamcommunity.com/sharedfiles/filedetails/?id=3622774986"],
    ["The secret movies’ conditions (KHGuides)", "https://www.khguides.com/kh/side-quests/secret-ending/"],
  ],
  categories: {
    route: ["Route steps", "Route", "compass"],
    search: ["Searches", "Search", "chest"],
    journal: ["Jiminy’s Journal", "Journal section", "book", "violet"],
    puppy: ["Puppies", "Puppies", "heart", "rose"],
    trinity: ["Trinities", "Trinity", "tri", "sky"],
    report: ["Ansem’s Reports", "Ansem’s Report", "scroll", "violet"],
    recipe: ["Synthesis recipes", "Recipe", "flask", "clay"],
    spell: ["Magic", "Magic", "star", "sky"],
    summon: ["Summons", "Summon", "gem", "mint"],
    postcard: ["Postcards", "Postcard", "stamp", "amber"],
    clock: ["Clock Tower doors", "Clock Tower door", "clock", "amber"],
    mission: ["Gummi missions", "Gummi mission", "flag", "sky"],
    blueprint: ["Blueprints", "Blueprint", "grid", "sky"],
    art: ["White Mushroom Arts", "Art", "leaf", "mint"],
    equipment: ["Equipment", "Equipment", "gear", "violet"],
    boss: ["Bosses", "Boss", "sword", "rose"],
    ability: ["Abilities", "Ability", "unlock", "mint"],
    cup: ["Cups", "Cup", "ribbon", "amber"],
    activity: ["Side activities", "Activity", "dice", "clay"],
    quest: ["Hundred Acre Wood episodes", "Episode", "home", "mint"],
    ending: ["Secret movies", "Secret movie", "play", "rose"],
    keyblade: ["Keyblades", "Keyblade", "sword"],
    staff: ["Staves", "Staff", "star"],
    shield: ["Shields", "Shield", "shell"],
    accessory: ["Accessories", "Accessory", "gem"],
    movement: ["Movement", "Movement", "arrow"],
    blue: ["Blue Trinities", "Blue Trinity", "tri"],
    red: ["Red Trinities", "Red Trinity", "tri"],
    green: ["Green Trinities", "Green Trinity", "tri"],
    yellow: ["Yellow Trinities", "Yellow Trinity", "tri"],
    white: ["White Trinities", "White Trinity", "tri"],
  },
  chips: {
    checklist: [
      ["puppy", "Puppies"],
      ["trinity", "Trinities"],
      ["report", "Reports"],
      ["equipment", "Equipment"],
      ["recipe", "Recipes"],
      ["boss", "Bosses"],
      ["mission", "Gummi"],
    ],
  },
  quantity: "puppy",
  missables,
  questlines,
  reassurance,
  banners,
  completion: { board: targets, directions: ["route", "search"] },
  state: {},
  text: {
    checklistIntro: "Search by puppy, Trinity, report, equipment or place. Checks are shared with the walkthrough.",
    searchPlaceholder: "Search treasures, Trinities or places",
    dashboardIntro: "100% is Jiminy’s Journal complete, the game’s other fixed lists from recipes to Gummi missions, and the guide’s lists of equipment, bosses, abilities, Cups, side activities and both secret movies.",
    boardTitle: "Completion targets",
    boardNote:
      "Every target counts, each item once, so 100% is exactly when What’s left is empty. The game keeps no percentage: its record is Jiminy’s Journal, whose eight sections count here, with its 99 puppies, 46 Trinities and 13 reports counted one by one. The game’s other fixed lists are shown as the game’s: 33 recipes, 21 levels of magic, 6 summons, 10 postcards, 12 Clock Tower doors, 30 Gummi missions, 48 blueprints and 7 White Mushroom Arts. The equipment found or earned, the bosses, abilities, Cups, side activities, the Hundred Acre Wood’s episodes and the two secret movies are the guide’s own lists.",
    nextUpDone: "Everything revealed is checked. Reveal the next chapter or check the totals on the Progress page.",
    backupBlurb: "Export a copy of your checks and spoiler settings.",
  },
};

export default config;
