import type { RawChapter } from "@hundo/core/types";

export default {
  id: 9,
  title: "Atlantica’s currents, clams and Keyhole",
  region: "Atlantica",
  teaser: "Atlantica",
  intro: "Learn to swim, open the sea’s clams on the way to Triton’s Palace, take the Crystal Trident from the Sunken Ship, then follow Ursula to her lair.",
  sources: [
    ["The visit, step by step (KHGuides)", "https://www.khguides.com/kh/atlantica/"],
    ["The visit, its treasure by area and clam, and its rewards (KH Wiki)", "https://www.khwiki.com/Game:Atlantica"],
    ["The visit, every clam and chest (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/atlantica"],
    ["Atlantica’s chests and clams (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["Thundara (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Mermaid Kick (KHGuides)", "https://www.khguides.com/kh/combat/abilities/"],
    ["The Crabclaw (KHGuides)", "https://www.khguides.com/kh/inventory/weapons/"],
    ["Ansem’s Report 3 (KHGuides)", "https://www.khguides.com/kh/collectibles/ansem-reports/"],
  ],
  groups: [
    {
      title: "The open sea and Triton’s Palace",
      location: "Atlantica",
      rows: [
        ["route-atlantica-swim", ["route"], "Learn to swim and reach Triton’s Palace", "In Atlantica, catch Flounder in the swimming lesson, then beat the Heartless that follow. The trident markings lead through the Undersea Valley, the Calm Depths, the Undersea Cave and the Undersea Gorge to Triton’s Palace. Ariel’s Grotto opens off the Undersea Gorge.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/atlantica"}],
        ["route-atlantica-clams", ["route"], "Open the sea’s clams", "Most of Atlantica’s treasure is in clams: Fire opens the red ones, Blizzard the blue and Thunder the yellow, and the plain ones open to a strike. Open them as you pass.", {"reference": "https://www.khwiki.com/Game:Atlantica"}],
        ["search-atlantica-undersea-valley", ["search"], "Search the Undersea Valley", "Six clams: the red one by the way to the Tranquil Grotto holds a Mythril Shard, the one in the wall’s little cave a Mega-Ether, the low one on the platform under the red clam a Mega-Potion, the one in the covered alcove nearby a Mythril, the one on the pillar by the tall current an Elixir, and the one on the platform against the far wall a Cottage.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-cave", ["search"], "Search the Undersea Cave", "The clam set halfway up the wall holds a Cottage.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-gorge", ["search"], "Search the Undersea Gorge", "Blizzard the blue clam in the low corner by the Undersea Cave for a Mythril Shard; the clam on the central platform holds a Mega-Ether.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-undersea-garden", ["search"], "Search the Undersea Garden", "The clam against the far wall holds a Mega-Potion.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-tritons-palace", ["search"], "Search Triton’s Palace", "Four clams: by the cluster of three pillars a Mega-Ether, low down under the way to the Undersea Gorge a Cottage, on the seabed between the giant shell and the throne room’s door an Elixir, and a yellow one on a pillar by the throne room, opened with Thunder, a Mythril Shard. A white mark here is for much later in the journey.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Ariel’s Grotto and the Sunken Ship",
      location: "Atlantica",
      rows: [
        ["search-atlantica-ariels-grotto", ["search"], "Search Ariel’s Grotto", "In Ariel’s Grotto, the chest on the floor by the tall clock holds a Mega-Potion, the one on the shelf under the books a Cottage, and the one on the shelf with the picture and the vases a Torn Page.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-atlantica-dolphin", ["route"], "Ride the dolphin to the Sunken Ship", "In the Undersea Gorge by Ariel’s Grotto, clear the Heartless and grab the dolphin, then let go: it moves to the Undersea Valley. Go back through the Undersea Cave to the Calm Depths, then into the Valley, either by casting Fire on the purple urchin against the wall to open a hole or by riding the big current. Grab the dolphin again: it carries you up the current to the passage to the Sunken Ship. Don’t linger in the dark passage, or it pushes you back.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["search-atlantica-sunken-ship", ["search"], "Search around the Sunken Ship", "Behind the smaller wreck on the seabed, a chest holds a Mythril Shard; inside the overturned wreck, another holds an Elixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-atlantica-sunken-ship-below-deck", ["search"], "Search the ship’s cabin", "Search the cabin before you open the big chest, since taking the trident brings a shark through the window: the corner by the stairs, across from the broken window, holds a Mythril Shard, and the clam down through the opening under those stairs a Mythril.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-crystal-trident", ["route"], "Take the Crystal Trident", "Go into the Sunken Ship itself through its deck or its broken side. In the cabin, the large chest by the broken back window holds the Crystal Trident.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["boss-shark", ["boss"], "Defeat the shark", "Taking the trident brings a shark through the window: leave the ship and fight it outside. Stay beside its flank rather than in front of its jaws, and move off when its tail swings round.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["route-atlantica-wellspring", ["route"], "Ride the wellspring up to the Grotto", "Through the hole on the seabed below the ship, a cave holds a wellspring: strike it to start its current and ride it up, and on the way it knocks loose a chest by Ariel’s Grotto with an Orichalcum. Then use the Crystal Trident on the trident symbol in the grotto and follow the story to the palace.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/atlantica"}],
      ],
    },
    {
      title: "Ursula",
      location: "Atlantica",
      rows: [
        ["route-ursula-cave", ["route"], "Open the way to Ursula’s lair", "Back at the Sunken Ship, examine the white panel behind the smaller wreck so Sebastian opens the passage. Where the cave forks, go right to the Cavern Nook’s save shell first, then left toward Ursula. Bring Ethers.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["search-atlantica-cavern-nook", ["search"], "Search the Cavern Nook", "The small clam beside the save shell holds a Mega-Ether.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["boss-ursula-first", ["boss"], "Defeat Ursula at her cauldron", "Once Ursula pours in her first potion, cast magic into the cauldron until it boils over and stuns her, then attack her and back off. The cauldron’s colour shows its attack; any spell works.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["ability-mermaid-kick", ["ability", "movement"], "Learn Mermaid Kick", "Beating Ursula here teaches Mermaid Kick. Equip it: it lets you swim against strong currents.", {"reference": "https://www.khwiki.com/Game:Atlantica"}],
        ["search-atlantica-ursulas-lair", ["search"], "Search Ursula’s lair", "Leave Ursula’s lair and come back in: now cast Fire twice on the purple urchin in the lair to blow it apart, and take the Mythril from the chest that appears.", {"reference": "https://www.khwiki.com/Game:Atlantica"}],
        ["boss-ursula-giant", ["boss"], "Defeat Giant Ursula", "With Mermaid Kick, swim against the Calm Depths’ strong current to the new opening. Keep moving between short attacks on her face so her lightning can’t track you, and back off from her big charged attack.", {"reference": "https://www.khguides.com/kh/atlantica/"}],
        ["spell-thunder-ursula", ["spell"], "Learn Thundara from Giant Ursula", "Beating Giant Ursula raises Thunder to Thundara.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["report-03", ["report"], "Take Ansem’s Report 3 from Giant Ursula", "Beating Giant Ursula also earns Ansem’s Report 3.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
        ["equip-crabclaw", ["equipment", "keyblade"], "Earn the Crabclaw", "Go back to Ariel’s Grotto and seal the Keyhole: it earns the Crabclaw.", {"reference": "https://www.khwiki.com/Game:Atlantica"}],
      ],
    },
  ],
} satisfies RawChapter;
