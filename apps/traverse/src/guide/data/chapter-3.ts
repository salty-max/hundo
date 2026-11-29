import type { RawChapter } from "@hundo/core/types";

export default {
  id: 3,
  title: "Wonderland’s evidence and hidden passages",
  region: "Wonderland",
  teaser: "Wonderland",
  intro: "Shrink into the Bizarre Room, find all four pieces of evidence before the trial, then come back through the room upside down to reach Trickmaster.",
  sources: [
    ["The first visit, step by step (KHGuides)", "https://www.khguides.com/kh/wonderland/"],
    ["The first visit, its Final Mix treasure and the Rabbit Hole’s rewards (KH Wiki)", "https://www.khwiki.com/Game:Wonderland"],
    ["The first visit (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/wonderland"],
    ["Wonderland’s chests and the Rabbit Hole (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The two blue Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Blizzard (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Ifrit’s Horn (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
  ],
  groups: [
    {
      title: "The Bizarre Room and the evidence",
      location: "Wonderland",
      rows: [
        ["route-wonderland-small", ["route"], "Shrink into the Bizarre Room", "You land in the Rabbit Hole; follow the White Rabbit on into the Bizarre Room. Push the bed against the wall while you’re still big, then drink the shrinking potion and go through the passage it opened. Once the Queen calls the trial, go to the Lotus Forest from her courtyard.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["route-evidence-footprints", ["route"], "Find the Footprints", "One piece of evidence is enough for the trial, but find all four first, in case some can’t be found once it’s over. The Footprints are in the pink box in the alcove behind the large red flower, at ground level in the Lotus Forest.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["route-evidence-antennae", ["route"], "Find the Antennae", "Give the forest’s yellow flower a Potion to grow big, and stand on the stump to raise the flattened pads. Then, at the forest’s far end, climb the mushrooms to the raised lily pad and its pink box.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["route-evidence-stench", ["route"], "Find the Stench", "From the Footprints’ alcove, climb the mushrooms into the hollow tree: it comes out on the Bizarre Room’s stove, where the next pink box waits.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["route-evidence-claw-marks", ["route"], "Find the Claw Marks", "Raise the forest’s pads, shrink again with the tree’s fruit, and take the high exit into the Bizarre Room. From the faucet, jump across to the shelf beside it for the last pink box.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["spell-blizzard-wonderland", ["spell"], "Learn Blizzard with the Claw Marks", "Finding the Claw Marks teaches you Blizzard. If you skip them, beating Trickmaster teaches it instead.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/wonderland"}],
        ["route-rabbit-first-window", ["route"], "Clear the Rabbit Hole before the trial", "Before you present any evidence, go back to the Rabbit Hole you arrived through: beat three waves of Heartless near the save point for a chest with a Camping Set. The trial changes that reward for good, to a Mega-Potion and later a Megalixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "The trial",
      location: "Wonderland",
      rows: [
        ["boss-card-tower", ["boss"], "Bring down the card tower", "In the Queen’s Castle, choose one of the boxes at the podium, and the trial begins. Break the cranks and then the tower holding Alice’s cage, and hit any cage Donald or Goofy is locked in to free them. The cards get back up, so fighting them alone never ends it.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/wonderland"}],
      ],
    },
    {
      title: "The Lotus Forest and the hedges",
      location: "Wonderland",
      rows: [
        ["search-lotus-forest-flowers", ["search"], "Trade with the red flowers", "The Lotus Forest’s red flowers trade one restoring item for another.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/wonderland"}],
        ["trinity-blue-lotus-forest-boulder", ["trinity", "blue"], "Blue Trinity behind the boulder", "Grow big with the yellow flower and push the boulder beside it into the water, then climb the raised pads to the hidden alcove and its blue mark.", {"reference": "https://www.khwiki.com/Game:Wonderland"}],
        ["trinity-blue-lotus-forest-alcove", ["trinity", "blue"], "Blue Trinity by the yellow mushrooms", "In the alcove by the yellow mushrooms, across from the way to the Queen’s Castle, another blue mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-lotus-forest-lily-pads", ["puppy"], "Rescue three puppies on a lily pad", "Climb the mushrooms to a lily pad near the middle of the forest: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["puppies-queens-castle", ["puppy"], "Rescue three puppies on the castle’s hedge", "Go back to the Queen’s Castle from the Lotus Forest, onto the tall right-hand hedge across from the save point: three puppies.", {"reference": "https://www.khwiki.com/Game:Wonderland", "quantity": 3}],
        ["search-wonderland-bizarre-room-sideways", ["search"], "Search the Bizarre Room on its side", "When you come into the Bizarre Room on its side, light the first torch and take what the lion’s mouth gives up: a Defense Up.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "The upside-down room and Trickmaster",
      location: "Wonderland",
      rows: [
        ["route-wonderland-lanterns", ["route"], "Light the upside-down room’s lanterns", "From the Lotus Forest, go to the Tea Party Garden and into the cottage: it leads back into the Bizarre Room, upside down. Climb to the lanterns and light both, then open the latch on the wall, which lets you out over the Queen’s Castle’s left hedge. Drop into the courtyard, go back into the Bizarre Room the usual way, climb the table and speak to the Cheshire Cat.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["search-wonderland-queens-castle", ["search"], "Search the Queen’s Castle’s hedges", "The left hedge you came out over holds a chest with a Thundara-G. Another, on the front right hedge across from the way in from the Lotus Forest, holds a Meteor-G.", {"reference": "https://www.khwiki.com/Game:Wonderland"}],
        ["boss-trickmaster", ["boss"], "Defeat Trickmaster", "Jump from the table to reach its upper body. When it staggers, attack its lowered body or take the health it drops, and use the furniture for cover when its batons catch fire. Beating it opens the Keyhole.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
        ["equip-ifrits-horn", ["equipment", "accessory"], "Earn Ifrit’s Horn from Trickmaster", "Beating Trickmaster earns Ifrit’s Horn, an accessory.", {"reference": "https://www.khwiki.com/Game:Wonderland"}],
        ["search-wonderland-tea-party-garden", ["search"], "Search the cottage balcony", "Move the Bizarre Room’s bear and clock to open the way onto the cottage’s balcony: a chest with a Dark Matter.", {"reference": "https://www.khwiki.com/Game:Wonderland"}],
        ["search-tea-party-chairs", ["search"], "Try the tea party’s chairs", "Read the sign in the Tea Party Garden, then sit in the chairs: they bring prizes and fights.", {"reference": "https://www.khguides.com/kh/wonderland/"}],
      ],
    },
  ],
} satisfies RawChapter;
