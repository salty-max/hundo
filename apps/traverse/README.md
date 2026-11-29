# Traverse Town Hundo

A spoiler-aware, unofficial 100% route through *Kingdom Hearts Final Mix* as it ships in *Kingdom Hearts HD 1.5+2.5 ReMIX*: a complete Jiminy’s Journal, with its 99 puppies, 46 Trinities and 13 reports; every Final Mix recipe, level of magic, summon, postcard, Clock Tower door, Gummi mission and blueprint; and the guide’s own lists of equipment, bosses, abilities, Cups, side activities and both secret movies. Nineteen chapters on one save, from Destiny Islands to the deep dive movie.

## Work on it

This folder is one app in the [hundo](../../README.md) monorepo; the app itself is `packages/core`. Install once at the repository root with `pnpm install`, then run these from here:

```bash
pnpm dev        # http://localhost:5173
pnpm build      # typecheck + production build into dist/
pnpm preview    # serve the production build
pnpm test       # this guide's tests plus core's shared suites, run against this guide
pnpm lint
pnpm icons      # regenerate public/icons and public/favicon.ico from scripts/icon-master.webp and scripts/favicon.svg
```

`src/guide` is what makes this guide Kingdom Hearts: `brand.ts` (names, storage keys, fonts, corner style), `config.ts` (article layout, categories, completion targets), the chapter data in `src/guide/data` (one module per chapter), the banners and `theme.css`, which sets only the palette.

## Deploy

The Vercel project `hundo-traverse` builds this folder as its Root Directory and serves [traverse.hundo.quest](https://traverse.hundo.quest). `vercel.json` here sets the install, build, ignore command, rewrites, CSP and cache rules; [docs/deploying.md](../../docs/deploying.md) explains them.

## Use the guide

- **Guide** walks the worlds chapter by chapter as one article, from the Dive to the Heart to End of the World, then the return visits: the collection sweep, the Coliseum’s Cups and optional opponents, synthesis, and the Gummi routes with the finished Journal. Later chapters stay hidden until you reveal them.
- **Checklist** searches and filters every row; a check is shared with the walkthrough.
- **Progress** counts Jiminy’s Journal, the game’s own record: its eight sections, with its puppies, Trinities and reports one by one. Beside it are the game’s other fixed lists (33 recipes, 21 levels of magic, 6 summons, 10 postcards, 12 Clock Tower doors, 30 Gummi missions, 48 blueprints and 7 White Mushroom Arts) and the guide’s own lists: the equipment found or earned, the bosses, abilities, Cups, side activities, the Hundred Acre Wood’s episodes and the two secret movies. The game keeps no percentage of its own. Route steps, searches and bought gear never count.
- Nothing the guide counts is flagged as missable, so each chapter shows a one-line note instead: the game’s last door is a point of no return, so keep a save before it ([docs/facts-to-verify.md](docs/facts-to-verify.md) says what was looked at and how far its sources go).

## Content and accuracy

The route comes from a research draft written from KHGuides’ Final Mix walkthrough and collection pages, with KH Wiki’s Final Mix tables and a Steam all-items guide as its second sources. Its row texts are being rewritten chapter by chapter from those pages, each row checked against the page it cites; until a chapter is, its text is the draft’s. Nothing was replayed in the game. [docs/facts-to-verify.md](docs/facts-to-verify.md) lists what is still unconfirmed.

## Credits

Rufina and Rubik are bundled with their SIL OFL licenses in `public/fonts`. The nineteen chapter banners and the key app icon are original AI-generated illustrations from the research draft, exported through the shared Hundo pipelines; the icon was recoloured to the guide’s palette. The browser favicon is a simplified drawing of the same key. The icon prompt is in [the artwork notes](../../docs/icon-art.md#traverse-town). *Kingdom Hearts* belongs to Square Enix and Disney; this is an unofficial fan guide.
