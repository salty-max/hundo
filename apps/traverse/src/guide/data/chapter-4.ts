import type { RawChapter } from "@hundo/core/types";

export default {
  id: 4,
  title: "Olympus Coliseum’s preliminaries",
  region: "Olympus Coliseum",
  teaser: "Olympus Coliseum",
  intro: "Meet Phil, try both barrel courses and enter the opening tournament. The later Cups get their own return visits.",
  sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
  groups: [
    {
      title: "Training and the entry pass",
      location: "Olympus Coliseum",
      sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["route-phil-training", ["route"], "Attempt the pedestal and finish Phil’s barrel training", "Speak to Phil in the lobby and try pushing the huge pedestal. Return to him for the training courses. Break every barrel within each course’s displayed time limit; use a struck barrel to knock out others where their positions allow it. Clear both courses to learn Thunder.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-coliseum-pass", ["route"], "Accept the entry pass and join the preliminaries", "When Phil still refuses entry, leave the lobby and meet Hades outside. Accept the pass, return to Phil and enter. Restock before beginning the series, since the preliminary rounds lead into several consecutive encounters.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-cloud-preliminary", ["route"], "Complete the preliminary match against Cloud", "Move aside for Cloud’s rushes and descending strikes, then attack during a recovery. Winning this preliminary meeting is optional; the tournament’s story continues after either result. His later Cup fights are separate encounters.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["boss-cerberus-first", ["boss"], "Defeat Cerberus and earn the Hero License", "Aim at an outside head and avoid standing between the jaws. When the ground erupts, keep moving across clear floor instead of committing to another combo. Use the backs of its attacks as openings, then return to Phil after the victory.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-cloud-after-cerberus", ["route"], "Speak to Cloud outside the lobby", "After Cerberus, find Cloud outside and finish the conversation to learn Sonic Blade. Open the reachable courtyard chests and both blue-mark rewards. Leave the giant pedestal until Trinity Push is learned from the Hercules Cup.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-jungle-next", ["route"], "Fly to Deep Jungle after checking the gate area", "Save, inspect the new equipment and fly the Gummi route to Deep Jungle. Later magic upgrades reveal additional courtyard chests, so the early visit does not require putting out every brazier yet.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Olympus Coliseum",
      rows: [
        ["search-olympus-coliseum-gates", ["search"], "Search Gates", "Mythril Shard: Facing the Coliseum lobby entrance, use the blue mark beneath the left statue and collect its Mythril Shard reward. Mega-Potion: Search behind the columns on the left of the lobby entrance.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-gates", ["puppy"], "Rescue three puppies in Gates", "Activate the blue mark under the right gate statue, then open its puppy chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Trinity marks — Olympus Coliseum",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-blue-coliseum-left-statue", ["trinity", "blue"], "Blue Trinity under the Coliseum’s left statue", "Facing the Coliseum lobby, activate the mark beneath the statue on the left.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-coliseum-right-statue", ["trinity", "blue"], "Blue Trinity under the Coliseum’s right statue", "Facing the Coliseum lobby, activate the mark beneath the statue on the right; open the puppy chest it reveals.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Permanent equipment — accessories",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["equip-inferno-band", ["equipment", "accessory"], "Earn Inferno Band", "Defeat Cerberus during the Coliseum story and collect the accessory.", {"reference": "https://www.khguides.com/kh/inventory/accessories/"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-thunder-training", ["spell"], "Gain a level of Thunder from Phil’s training", "Finish both Phil training courses. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Event ability grants",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/abilities/"]],
      rows: [
        ["ability-sonic-blade", ["ability"], "Learn Sonic Blade", "Finish the post-Cerberus conversation with Cloud outside the Coliseum lobby.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
      ],
    },
  ],
} satisfies RawChapter;
