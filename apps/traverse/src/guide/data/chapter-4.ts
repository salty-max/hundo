import type { RawChapter } from "@hundo/core/types";

export default {
  id: 4,
  title: "Olympus Coliseum’s preliminaries",
  region: "Olympus Coliseum",
  teaser: "Olympus Coliseum",
  intro: "Meet Phil, clear his barrel training and fight through the preliminaries to Cerberus. The Cups come later, on return visits.",
  sources: [
    ["The first visit, step by step (KHGuides)", "https://www.khguides.com/kh/olympus-coliseum/"],
    ["The first visit, its rewards and its treasure (KH Wiki)", "https://www.khwiki.com/Game:Olympus_Coliseum"],
    ["The first visit and the barrel courses’ limits (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/olympus-coliseum"],
    ["The Gates’ chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The two blue Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Thunder (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Sonic Blade (KHGuides)", "https://www.khguides.com/kh/combat/abilities/"],
    ["The Inferno Band (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
  ],
  groups: [
    {
      title: "Phil’s training and the preliminaries",
      location: "Olympus Coliseum",
      rows: [
        ["route-phil-training", ["route"], "Speak to Phil and try the pedestal", "From the Gates, go into the lobby and speak to Phil. Try to push the huge pedestal along the lobby’s wall: it won’t move yet. Phil sets you his barrel training instead.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["spell-thunder-training", ["spell"], "Clear Phil’s two barrel courses for Thunder", "Break every barrel before time runs out: 20 in 30 seconds, then 25 in 60. A barrel you strike can knock over the ones near it. Clearing both teaches you Thunder.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/olympus-coliseum"}],
        ["route-coliseum-pass", ["route"], "Take Hades’ pass and enter the games", "Phil still won’t let you in. Outside, Hades hands you an entry pass: take it back to Phil and enter. Heal and save first, since the preliminaries run several fights in a row.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-cloud-preliminary", ["route"], "Fight Cloud in the preliminaries", "Step aside from his rushes and leaping strikes, and attack as he recovers. Win or lose, the story goes on.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["boss-cerberus-first", ["boss"], "Defeat Cerberus", "Aim at an outer head and keep out from between the jaws. When the ground erupts, keep moving over clear floor rather than starting another combo. Afterwards Phil gives you the Hero License.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["equip-inferno-band", ["equipment", "accessory"], "Earn the Inferno Band from Cerberus", "Beating Cerberus earns the Inferno Band, an accessory.", {"reference": "https://www.khwiki.com/Game:Olympus_Coliseum"}],
      ],
    },
    {
      title: "The Gates after Cerberus",
      location: "Olympus Coliseum",
      rows: [
        ["ability-sonic-blade", ["ability"], "Learn Sonic Blade from Cloud", "Leave the lobby: Cloud waits at the Gates and teaches you Sonic Blade. The huge pedestal in the lobby waits for a later visit.", {"reference": "https://www.khwiki.com/Game:Olympus_Coliseum"}],
        ["trinity-blue-coliseum-left-statue", ["trinity", "blue"], "Blue Trinity by the left statue", "Facing the lobby doors, the gladiator statue on the left has a blue mark in front of it. Trinity Jump with Donald and Goofy to reach a chest with a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-coliseum-right-statue", ["trinity", "blue"], "Blue Trinity by the right statue", "The statue on the right has the other blue mark. Its Trinity Jump reaches a puppy chest.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-gates", ["puppy"], "Rescue three puppies by the right statue", "Open the chest the right statue’s Trinity Jump reaches: three puppies.", {"reference": "https://www.khwiki.com/Game:Olympus_Coliseum", "quantity": 3}],
        ["search-olympus-coliseum-gates", ["search"], "Search the Gates", "Behind the columns left of the lobby doors, a chest holds a Mega-Potion. Two more chests appear along the walls on a later visit, once stronger Blizzard magic can put out every brazier.", {"reference": "https://www.khwiki.com/Game:Olympus_Coliseum"}],
        ["route-jungle-next", ["route"], "Leave for Deep Jungle", "Save, then take the Gummi Ship on to Deep Jungle.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/olympus-coliseum"}],
      ],
    },
  ],
} satisfies RawChapter;
