import type { RawChapter } from "@hundo/core/types";

export default {
  id: 11,
  title: "Neverland and the Clock Tower",
  region: "Neverland",
  teaser: "Neverland",
  intro: "Search the ship, learn flight and start the twelve-hour Clock Tower collection. The tower’s later boss can temporarily block those rewards.",
  sources: [["KHGuides — Neverland", "https://www.khguides.com/kh/neverland/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KH Wiki — Secret", "https://www.khwiki.com/Another_side,_Another_story..."]],
  groups: [
    {
      title: "The cabins and deck",
      location: "Neverland",
      sources: [["KHGuides — Neverland", "https://www.khguides.com/kh/neverland/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["Kh Wiki — Secret", "https://www.khwiki.com/Another_side,_Another_story..."]],
      rows: [
        ["route-neverland-cabins", ["route"], "Climb through the ship to its green-marked ladder", "From the Hold, climb the opposite ladder, take the right door, drop through the floor opening and climb again. Continue through the ceiling hole to the save-room cabin. Put Donald and Goofy in the active party and use Green Trinity to lower the Captain’s Cabin ladder.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["boss-antisora", ["boss"], "Defeat AntiSora in the Captain’s Cabin", "Use short attacks between AntiSora’s combos. When duplicates appear, identify the real one through its health bar if Scan is equipped; striking it disperses the copies. Step back when it vanishes after a finisher so you can react to its return.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["route-neverland-deck", ["route"], "Open the floor compartment and reach the deck", "Inspect the floor panel near the deck door and drop into the holding room. Save, return through the corridor and ladder, then go outside. Clear the flying Heartless and collect the Cure upgrade before Captain Hook’s fight.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["boss-hook", ["boss"], "Defeat Captain Hook without chasing his every jump", "Fight from a position where you can dodge his sword strings and punish their recovery. Avoid attacking while his glowing hook is held ready for a counter. Keep the Battleship’s cannon fire in view and use flight to regain space when needed.", {"reference": "https://www.khguides.com/kh/neverland/"}],
      ],
    },
    {
      title: "The clock and new movement",
      location: "Neverland",
      sources: [["KHGuides — Neverland", "https://www.khguides.com/kh/neverland/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["Kh Wiki — Secret", "https://www.khwiki.com/Another_side,_Another_story..."]],
      rows: [
        ["route-clock-midnight", ["route"], "Strike the misplaced minute hand to midnight", "At London’s Clock Tower, lock onto the clock hand that is not at twelve and hit it until the face is corrected. The Keyhole scene awards Fairy Harp, Glide and Tinker Bell. Equip Glide before revisiting earlier worlds.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["route-clock-cycle", ["route"], "Collect the currently lit Clock Tower door", "Check the save timer and reduce its hour modulo twelve: 16 hours corresponds to the 4 o’clock reward. Inspect the door with the light above it. Each of the twelve rewards is once per save; missed time slots return on the next twelve-hour cycle. Record the individual doors in their checklist.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["route-clock-access", ["route"], "Plan future Clock Tower visits around the story", "Claim more doors as your normal play timer advances. After the first Hollow Bastion episode, Phantom blocks ordinary tower visits until defeated; it does not erase the unclaimed hour rewards. Take the balcony chest now and return to town to install the navigation piece before Hollow Bastion.", {"reference": "https://www.khguides.com/kh/neverland/"}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Neverland",
      rows: [
        ["search-neverland-ship-hold", ["search"], "Search Ship: Hold", "Paper-G ⯈: With Glide, reach the Hold’s upper beam on the ship’s left side.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-ship-hold-beam", ["puppy"], "Rescue three puppies in Ship: Hold", "Cross to the Hold’s upper beam on the ship’s right side.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["search-neverland-ship-galley", ["search"], "Search Ship: Galley", "Meteor-G: Search the Galley corner beside the cooker.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-neverland-ship-cabin", ["search"], "Search Ship: Cabin", "Protera Chain (a second copy): Open the Cabin chest against the wall beside the save point.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-captains-cabin", ["puppy"], "Rescue three puppies in Captain’s Cabin", "Inspect the Captain’s Cabin chest beside the bed and window.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["search-neverland-pirate-ship", ["search"], "Search Pirate Ship", "Orichalcum: Fly up the forward mast and inspect its crow’s nest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-neverland-clock-tower", ["search"], "Search Clock Tower", "Flare-G: Open the Clock Tower balcony’s corner chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Trinity marks — Neverland",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-green-ship-cabin", ["trinity", "green"], "Green Trinity in the ship’s Cabin", "Inside Neverland’s Cabin, use the central green mark to open the upper cabin route.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Permanent equipment — keyblades",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-fairy-harp", ["equipment", "keyblade"], "Earn Fairy Harp", "Finish Neverland’s Clock Tower Keyhole scene after Captain Hook and collect the keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — accessories",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["equip-ravens-claw", ["equipment", "accessory"], "Earn Raven’s Claw", "Defeat Anti-Sora inside Neverland’s Captain’s Cabin and collect the accessory.", {"reference": "https://www.khguides.com/kh/inventory/accessories/"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-cure-neverland", ["spell"], "Gain a level of Cure from Neverland", "Clear the forced pirate-deck Heartless encounter during Neverland’s story. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Summons",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/summons/"]],
      rows: [
        ["summon-tinker-bell", ["summon"], "Restore Tinker Bell", "Finish Neverland’s Clock Tower Keyhole scene.", {"reference": "https://www.khguides.com/kh/combat/summons/"}],
      ],
    },
    {
      title: "Movement upgrades",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/abilities/"]],
      rows: [
        ["ability-glide", ["ability", "movement"], "Learn Glide", "Seal Neverland’s Keyhole and equip the shared ability. It works in other worlds, unlike Neverland’s local flight.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
      ],
    },
    {
      title: "Ansem’s Reports",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/ansem-reports/"]],
      rows: [
        ["report-09", ["report"], "Collect Ansem’s Report 9", "Defeat Captain Hook and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
      ],
    },
    {
      title: "Clock Tower — twelve play-time doors",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/neverland/"]],
      rows: [
        ["clock-hour-01", ["clock"], "Open hour 1 — Orichalcum", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 1 after division by twelve. Find the illuminated door around the tower and inspect it for Orichalcum. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-02", ["clock"], "Open hour 2 — Power Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 2 after division by twelve. Find the illuminated door around the tower and inspect it for Power Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-03", ["clock"], "Open hour 3 — Mythril Shard", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 3 after division by twelve. Find the illuminated door around the tower and inspect it for Mythril Shard. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-04", ["clock"], "Open hour 4 — Power Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 4 after division by twelve. Find the illuminated door around the tower and inspect it for Power Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-05", ["clock"], "Open hour 5 — AP Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 5 after division by twelve. Find the illuminated door around the tower and inspect it for AP Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-06", ["clock"], "Open hour 6 — Mythril", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 6 after division by twelve. Find the illuminated door around the tower and inspect it for Mythril. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-07", ["clock"], "Open hour 7 — AP Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 7 after division by twelve. Find the illuminated door around the tower and inspect it for AP Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-08", ["clock"], "Open hour 8 — Defense Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 8 after division by twelve. Find the illuminated door around the tower and inspect it for Defense Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-09", ["clock"], "Open hour 9 — Orichalcum", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 9 after division by twelve. Find the illuminated door around the tower and inspect it for Orichalcum. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-10", ["clock"], "Open hour 10 — Defense Up", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 10 after division by twelve. Find the illuminated door around the tower and inspect it for Defense Up. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-11", ["clock"], "Open hour 11 — Mythril Shard", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder 11 after division by twelve. Find the illuminated door around the tower and inspect it for Mythril Shard. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
        ["clock-hour-12", ["clock"], "Open hour 12 — Megalixir", "After sealing Neverland, visit the Clock Tower when the displayed play-time hour has remainder zero after division by twelve (12, 24, 36 and so on). Find the illuminated door around the tower and inspect it for Megalixir. Each door pays once per save; if its hour has passed, wait for the next cycle. After Hollow Bastion’s first episode, defeat Phantom to restore access.", {"reference": "https://www.khguides.com/kh/neverland/"}],
      ],
    },
    {
      title: "Event ability grants",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/abilities/"]],
      rows: [
        ["ability-ars-arcanum", ["ability"], "Learn Ars Arcanum", "Defeat Captain Hook on Neverland’s Deck.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
      ],
    },
  ],
} satisfies RawChapter;
