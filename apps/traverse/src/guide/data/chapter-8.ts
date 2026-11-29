import type { RawChapter } from "@hundo/core/types";

export default {
  id: 8,
  title: "Monstro’s chambers and High Jump",
  region: "Monstro",
  teaser: "A detour",
  intro: "Follow Pinocchio through Monstro’s chambers, come back to the Mouth with High Jump, then climb out through the Stomach and visit Geppetto’s new house.",
  sources: [
    ["The visit, step by step (KHGuides)", "https://www.khguides.com/kh/monstro/"],
    ["The visit and its Final Mix treasure (KH Wiki)", "https://www.khwiki.com/Game:Monstro"],
    ["The visit, every chamber’s chests (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/monstro"],
    ["Geppetto’s house and the last postcard (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-2"],
    ["Monstro’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The 99 puppies (KH Wiki)", "https://www.khwiki.com/99_Puppies"],
    ["The Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Postcards, by the order you mail them (KH Wiki)", "https://www.khwiki.com/Postcard"],
    ["Stop (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Dumbo (KHGuides)", "https://www.khguides.com/kh/combat/summons/"],
    ["Cheer (KHGuides)", "https://www.khguides.com/kh/combat/abilities/"],
  ],
  groups: [
    {
      title: "Through the chambers",
      location: "Monstro",
      rows: [
        ["route-geppetto-monstro", ["route"], "Find Geppetto in the Mouth", "Inside Monstro’s Mouth, reach Geppetto’s ship and talk with Geppetto, then go after Pinocchio through the passage left of the ship into Chamber 1.", {"reference": "https://www.khguides.com/kh/monstro/"}],
        ["route-monstro-chambers", ["route"], "Follow the chambers to Chamber 4", "The way runs Chamber 1, 2, 3, back into 2 by its other entrance, then 5, 6, 5 again and 4. Barrels let you reach most of the high platforms, so take each chamber’s chests as you pass. Save before the Bowels.", {"reference": "https://www.khguides.com/kh/monstro/"}],
        ["search-monstro-chamber-2", ["search"], "Search Chamber 2", "On the floor by the way to Chamber 3, a chest holds a Cottage; coming in through Chamber 3’s upper doorway, the little platform with the barrel holds a Megalixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-monstro-chamber-3", ["search"], "Search Chamber 3", "On the floor by the boarded passage, a Mega-Ether; on the upper shelf under the green platform, an Osmose-G; and on the blue-green platform above that shelf, a Flare-G. If you can’t reach the last one yet, it waits for High Jump.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-chamber-3", ["puppy"], "Rescue three puppies in Chamber 3", "Climb from the barrel to the platforms above the doorway to Chamber 2: three puppies.", {"reference": "https://www.khwiki.com/99_Puppies", "quantity": 3}],
        ["search-monstro-chamber-5", ["search"], "Search Chamber 5", "Two chests on the floor across from the way to Chamber 6 hold a Thundaga-G and a Mega-Ether; on the blue-green platform across from Chamber 4, a Mythril.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-chamber-5", ["puppy"], "Rescue three puppies in Chamber 5", "Climb onto the barrel on the high ledge across from Chamber 4: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["search-monstro-chamber-6", ["search"], "Search Chamber 6", "On the blue-green platform facing the way in from Chamber 5, a Torn Page; on the upper blue-green platform across from it, a Megalixir; and on the high ledge across from the other entrance from Chamber 1, a Mythril.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-chamber-6", ["puppy"], "Rescue three puppies in Chamber 6", "On Chamber 6’s lower floor, across from the way to Chamber 5: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["trinity-blue-chamber-5", ["trinity", "blue"], "Blue Trinity in Chamber 5", "Back in Chamber 5 from Chamber 6, its blue mark is on the ground by that doorway.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["boss-parasite-first", ["boss"], "Defeat Parasite Cage in the Bowels", "Hit its face and belly after its arms swing past, in short combos in the air, and step clear of the arms.", {"reference": "https://www.khguides.com/kh/monstro/"}],
        ["ability-goofy-cheer", ["ability"], "Goofy learns Cheer", "Beating Parasite Cage in the Bowels teaches Goofy Cheer.", {"reference": "https://www.khwiki.com/Game:Monstro"}],
      ],
    },
    {
      title: "The Mouth with High Jump",
      location: "Monstro",
      rows: [
        ["ability-high-jump", ["ability", "movement"], "Open Geppetto’s chest for High Jump", "After the Bowels fight the water in the Mouth drops: go back to Geppetto’s ship and open the new chest beside him: High Jump. Equip it in the abilities menu. If the Flare-G on Chamber 3’s high platform was out of reach, go back for it now.", {"reference": "https://www.khguides.com/kh/monstro/"}],
        ["trinity-green-geppettos-ship", ["trinity", "green"], "Green Trinity on Geppetto’s ship", "High Jump to the top of Geppetto’s ship and use the green mark there: it lets you climb to the mast, where a Mythril Shard waits.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-monstro-mouth", ["trinity", "blue"], "Blue Trinity in the Mouth", "With the water down, a blue mark waits on a wooden platform near the front of the Mouth.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-monstro-mouth", ["search"], "Search the Mouth", "High Jump onto the wooden platform across from the ship for a Scan-G, and up to the highest platform by Monstro’s teeth for the Watergleam, a summon gem. The upper platform along the wall by Geppetto’s ship holds a Cottage.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-mouth", ["puppy"], "Rescue three puppies in the Mouth", "High Jump onto the high platform along the wall across from Geppetto’s ship: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "The Throat and the Stomach",
      location: "Monstro",
      rows: [
        ["trinity-blue-throat", ["trinity", "blue"], "Blue Trinity in the Throat", "The way on is the Throat, above Chamber 1: drop to its lowest floor, where the blue mark is in the middle.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["boss-parasite-second", ["boss"], "Defeat Parasite Cage in the Stomach", "It sucks up acid and spits it at you: keep moving, and attack its face and belly after its arms pass.", {"reference": "https://www.khguides.com/kh/monstro/"}],
        ["spell-stop-cage", ["spell"], "Learn Stop from Parasite Cage", "Beating Parasite Cage in the Stomach teaches Stop, and you leave Monstro.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Geppetto’s house",
      location: "Traverse Town",
      rows: [
        ["route-geppetto-house", ["route"], "Visit Geppetto’s house", "Back in Traverse Town, Geppetto and Pinocchio have moved into the new house in the First District’s north-east corner. Talk to them both.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["search-traverse-town-geppettos-house", ["search"], "Search Geppetto’s house", "The pot on the shelf in the far corner holds a postcard.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-2"}],
        ["equip-wishing-star", ["equipment", "keyblade"], "Find the Wishing Star in Geppetto’s house", "The green box against the back wall holds the Wishing Star, a Keyblade.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["summon-dumbo", ["summon"], "Restore Dumbo", "Bring the Watergleam to the Fairy Godmother in Merlin’s house: she restores Dumbo as a summon.", {"reference": "https://www.khguides.com/kh/combat/summons/"}],
        ["postcard-mail-10", ["postcard"], "Mail a tenth postcard", "Post your last card in the red mailbox behind the Accessory Shop: the tenth card mailed earns a Defense Up.", {"reference": "https://www.khwiki.com/Postcard"}],
      ],
    },
  ],
} satisfies RawChapter;
