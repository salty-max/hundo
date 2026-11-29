import type { Brand } from "@hundo/core/types";

/** Names, colours, storage and fonts. Also read by the build for the manifest and the page head. */
export const brand = {
  id: "kingdom-hearts-final-mix",
  name: "Traverse Town Hundo",
  shortName: "Traverse Town",
  title: "Traverse Town Hundo · Kingdom Hearts Final Mix 100% checklist",
  description: "A spoiler-aware 100% route through Kingdom Hearts Final Mix: every puppy, Trinity, report, recipe and Gummi mission, and a complete Jiminy’s Journal.",
  storagePrefix: "hundo-traverse",
  backupFile: "traverse-town-hundo-progress.json",
  mark: "Traverse Town",
  game: "Kingdom Hearts Final Mix",
  publisher: "Square Enix",
  corners: "normal",
  home: "https://traverse.hundo.quest",
  fonts: {
    display: { family: "Rufina", file: "rufina.woff2", weight: "700", fallback: "Georgia,serif" },
    sans: { family: "Rubik", file: "rubik.woff2", weight: "300 900", fallback: "system-ui,sans-serif" },
  },
} satisfies Brand;
