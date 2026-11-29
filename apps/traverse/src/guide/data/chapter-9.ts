import type { RawChapter } from "@hundo/core/types";

export default {
  id: 9,
  title: "Atlantica’s currents, clams and Keyhole",
  region: "Atlantica",
  teaser: "Atlantica",
  intro: "Learn underwater movement, reach the shipwreck and explore every colored clam. Equip healing and useful magic before challenging Ursula.",
  sources: [["KHGuides — Atlantica", "https://www.khguides.com/kh/atlantica/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
  groups: [
    {
      title: "The palace and shipwreck",
      location: "Atlantica",
      sources: [["KHGuides — Atlantica", "https://www.khguides.com/kh/atlantica/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["route-atlantica-swim", ["route"], "Complete the swimming lesson and reach Triton", "Catch Flounder during the movement tutorial, then clear the enemies. Follow the trident markings through Undersea Valley, Calm Depths and Undersea Gorge to Triton’s Palace. Visit Ariel’s Grotto afterwards and search its shelves for the Torn Page.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["route-atlantica-dolphin", ["route"], "Move the dolphin to Undersea Valley and ride the current", "Clear enemies in Undersea Gorge, grab the dolphin there briefly, then dismount. Return to Undersea Valley through Undersea Cave into Calm Depths. Cast Fire on the purple urchin against the wall to open the Undersea Valley return hole, or ride the large central stream and grab it again. It carries you through the strong stream to the Sunken Ship passage.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["route-crystal-trident", ["route"], "Take the Crystal Trident from the ship cabin", "Enter the wreck through its deck or broken side. Open the large back-window chest, then leave the cabin. Return through the current shortcut to Ariel’s Grotto and use the trident symbol; follow the palace story scenes before heading back to the wreck.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["boss-shark", ["boss"], "Defeat the shark at the Sunken Ship", "Fight beside its flank instead of directly in front of its jaws, and move away from the tail when it turns. The shark must be cleared when present to interact with the route into Ursula’s caves. Open the seabed chests and the wellspring shortcut while this area is clear.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
      ],
    },
    {
      title: "The two sea-witch encounters",
      location: "Atlantica",
      sources: [["KHGuides — Atlantica", "https://www.khguides.com/kh/atlantica/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["route-ursula-cave", ["route"], "Open the wreck’s wall panel and save at Cavern Nook", "At the Sunken Ship, inspect the white panel behind the smaller wreck so Sebastian opens the passage. At the cave fork, take the right branch to Cavern Nook’s save shell, then return and use the left branch for Ursula. Bring Ethers for the cauldron fight.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["boss-ursula-first", ["boss"], "Stun Ursula through her cauldron", "After Ursula adds her first potion, cast offensive magic into the cauldron until it erupts and stuns her. The cauldron’s color describes its attack, not a required matching element. Attack Ursula during the stun, then retreat and repeat. Clear the encounter to learn Mermaid Kick.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["boss-ursula-giant", ["boss"], "Use Mermaid Kick to reach and defeat Giant Ursula", "Equip Mermaid Kick and swim against Calm Depths’ strong current to the new opening. Keep moving between short attacks on Ursula’s face to avoid tracking lightning. Retreat from her large charged attack, then return to Ariel’s Grotto after the win to seal the Keyhole and collect Crabclaw.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["route-atlantica-clams", ["route"], "Search the quiet sea before leaving", "Use Fire on the red clam, Blizzard on the blue clam and Thunder on the yellow one; strike ordinary clams to open them. Clear the grotto and shipwreck treasure lists. The white Trinity in the Palace belongs to the later return with Donald and Goofy.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Atlantica",
      rows: [
        ["search-atlantica-undersea-valley", ["search"], "Search Undersea Valley", "Mythril Shard: Fire the red clam beside the Tranquil Grotto approach. Mega-Ether: Hit the clam hidden in the wall’s little cave. Mega-Potion: Hit the low platform clam beneath the red one. Mythril: Search the covered wall alcove near the lower clam. Elixir: Open the pillar clam beside the tall water current. Cottage: Check the platform clam against the opposite wall.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-cave", ["search"], "Search Undersea Cave", "Cottage: Open the clam recessed halfway up Undersea Cave’s wall.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-gorge", ["search"], "Search Undersea Gorge", "Mythril Shard: Blizzard the blue clam in the low corner beside Undersea Cave. Mega-Ether: Open the clam on Undersea Gorge’s central platform. Orichalcum: Use the Sunken Ship’s water-current shortcut to reach the large wooden chest near Ariel’s entrance.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-garden", ["search"], "Search Undersea Garden", "Mega-Potion: Open the Undersea Garden clam against its far wall.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-ariels-grotto", ["search"], "Search Ariel’s Grotto", "Mega-Potion: Inside Ariel’s collection room, check the floor chest beside the tall clock. Cottage: Swim up to the shelf beneath the books and open its chest. Torn Page: Search the shelf shared by the picture and vases for the Torn Page chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-tritons-palace", ["search"], "Search Triton’s Palace", "Mega-Ether: Open the Palace floor clam near the cluster of three pillars. Cottage: Open the low clam directly below the Undersea Gorge passage. Elixir: Check the seabed between the giant shell and throne-room doorway. Mythril Shard: Thunder the yellow pillar clam near Triton’s throne-room entrance.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-sunken-ship", ["search"], "Search Sunken Ship", "Mythril Shard: Search behind the smaller shipwreck on the seabed. Elixir: Swim into the overturned wreck for its floor chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-sunken-ship-below-deck", ["search"], "Search Sunken Ship: Below Deck", "Crystal Trident: Open the large chest by the broken window at the back of the cabin. Mythril Shard: Inspect the cabin corner beside the stairs, opposite its broken window. Mythril: Swim into the floor opening beneath those stairs and hit the clam.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-cavern-nook", ["search"], "Search Cavern Nook", "Mega-Ether: Open the small clam beside Cavern Nook’s save-point shell.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-ursulas-lair", ["search"], "Search Ursula’s Lair", "Mythril: Fire the purple urchin beside the wall clam twice to expose the hidden chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Permanent equipment — keyblades",
      location: "Atlantica",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-crabclaw", ["equipment", "keyblade"], "Earn Crabclaw", "Return to Ariel’s Grotto and finish Atlantica’s Keyhole scene after the giant Ursula encounter.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Atlantica",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-thunder-ursula", ["spell"], "Gain a level of Thunder from Ursula", "Defeat Giant Ursula in Atlantica. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Movement upgrades",
      location: "Atlantica",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/abilities/"]],
      rows: [
        ["ability-mermaid-kick", ["ability", "movement"], "Learn Mermaid Kick", "Defeat Ursula’s cauldron-room form, then equip the shared ability to swim against the strong current.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
      ],
    },
    {
      title: "Ansem’s Reports",
      location: "Atlantica",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/ansem-reports/"]],
      rows: [
        ["report-03", ["report"], "Collect Ansem’s Report 3", "Defeat Giant Ursula and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
      ],
    },
  ],
} satisfies RawChapter;
