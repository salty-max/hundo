import type { RawChapter } from "@hundo/core/types";

export default {
  id: 5,
  title: "Deep Jungle, the camp and the waterfall",
  region: "Deep Jungle",
  teaser: "Deep Jungle",
  intro: "Find Jane’s slides, follow Tarzan up through the canopy, save the gorillas and Jane, then climb the waterfall to the Keyhole.",
  sources: [
    ["The first visit, step by step (KHGuides)", "https://www.khguides.com/kh/deep-jungle/"],
    ["The first visit, its rooms, rewards and treasure (KH Wiki)", "https://www.khwiki.com/Game:Deep_Jungle"],
    ["The first visit (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/deep-jungle"],
    ["Deep Jungle’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The two blue Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Cure (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["The Jungle King (KHGuides)", "https://www.khguides.com/kh/inventory/weapons/"],
    ["The White Fang and the Protect Chain (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
    ["The Tree House floor and the Pink Agaricus (KHGuides)", "https://www.khguides.com/kh/combat/enemies/pink-agaricus/"],
    ["The Stealth Sneak (KH Wiki)", "https://www.khwiki.com/Stealth_Sneak"],
  ],
  groups: [
    {
      title: "Into the jungle and Jane’s slides",
      location: "Deep Jungle",
      rows: [
        ["search-deep-jungle-tunnel", ["search"], "Search the Tunnel", "After the opening fight with Sabor, before you slide down, look on a ledge in the Tunnel, where the hollow trunk runs, for a chest with a Mega-Ether.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-jungle-arrival", ["route"], "Slide down to the Camp", "Use the save point near the hollow trunk and slide down it to the Camp. In the Tent, Jane asks you to find her six slides.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["route-projector-slides", ["route"], "Find Jane’s six slides", "They’re around the Camp: on the Tent’s roof, in the corner dresser under the tan canopies, at the foot of the chalkboard, in the pile of boxes in the middle, along the canopy by the bamboo wall, and among the boxes by the Tent’s entrance. Bring them to Jane and watch the projector.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["search-deep-jungle-tent", ["search"], "Search the Tent", "The chest beside the projector holds a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["trinity-blue-camp", ["trinity", "blue"], "Blue Trinity in the Camp", "By Jane’s laboratory table, near the way to Hippo’s Lagoon, a blue mark: Trinity Jump with Donald and Goofy to reach a puppy chest.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-camp", ["puppy"], "Rescue three puppies in the Camp", "Open the chest the Camp’s Trinity Jump reaches: three puppies.", {"reference": "https://www.khwiki.com/Game:Deep_Jungle", "quantity": 3}],
      ],
    },
    {
      title: "The canopy and the Tree House",
      location: "Deep Jungle",
      rows: [
        ["route-jungle-canopy", ["route"], "Climb to the Tree House", "From the Camp, go past the equipment table to Hippo’s Lagoon, climb the green vine and swing on through the Vines to the Climbing Trees and the Tree House.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["search-deep-jungle-hippos-lagoon", ["search"], "Search Hippo’s Lagoon", "Climb the trees across from the hippos to a chest with a Mega-Potion.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-hippos-lagoon", ["puppy"], "Rescue three puppies in Hippo’s Lagoon", "Hop across the hippos to the far bank of the lagoon, by the way into the Vines: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["search-deep-jungle-vines", ["search"], "Search the Vines", "A chest along the Vines holds a Mythril.", {"reference": "https://www.khwiki.com/Game:Deep_Jungle"}],
        ["puppies-vines-2", ["puppy"], "Rescue three puppies in Vines 2", "Swing on into Vines 2 to its chest: three puppies.", {"reference": "https://www.khwiki.com/Game:Deep_Jungle", "quantity": 3}],
        ["trinity-blue-climbing-trees", ["trinity", "blue"], "Blue Trinity at the Climbing Trees", "Climb toward the Tree House door: the blue mark on the platform in front of it reaches a chest with a Thundara-G.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-deep-jungle-tree-house", ["search"], "Search the Tree House", "Climb the outside ladder to the roof for another Protect Chain, and drop onto the net under the house for a Mega-Potion.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-sabor-rematch", ["route"], "Fight Sabor again in the Tree House", "Before you go back down to the Tent, step into the Tree House again: Sabor may attack there once more, and the fight breaks its floor, which helps against a rare Heartless found here much later. Do it before the story moves on.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
      ],
    },
    {
      title: "The gorillas and Sabor",
      location: "Deep Jungle",
      rows: [
        ["route-gorilla-rescues", ["route"], "Save the gorillas in all five places", "Clear the Heartless attacking the gorillas at the Camp, the Bamboo Thicket, the Cliff, the Climbing Trees and the Tree House. Each gorilla you save leaves a Gummi block.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["boss-sabor-final", ["boss"], "Defeat Sabor in the Bamboo Thicket", "Follow the gunshot from the Camp into the Bamboo Thicket. Step aside from Sabor’s pounce and strike after it lands or roars.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["equip-white-fang", ["equipment", "accessory"], "Earn the White Fang from Sabor", "Beating Sabor in the Bamboo Thicket earns the White Fang, an accessory.", {"reference": "https://www.khguides.com/kh/inventory/accessories/"}],
      ],
    },
    {
      title: "Jane and Clayton",
      location: "Deep Jungle",
      rows: [
        ["route-save-jane", ["route"], "Free Jane at the Climbing Trees", "When Jane is taken, go back through the lagoon and the Vines to the Climbing Trees. Cast magic on the four small closed flowers until they bloom, which stops the Heartless coming, then strike the large purple fruit to free Jane and the gorilla.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["boss-clayton", ["boss"], "Defeat Clayton and the Stealth Sneak", "At the Cliff, dodge Clayton’s first shot. He rides the invisible Stealth Sneak: attack it first and beat it before Clayton, since his fall ends the fight, in case its Journal entry needs it.", {"reference": "https://www.khwiki.com/Stealth_Sneak"}],
        ["spell-cure-clayton", ["spell"], "Learn Cure from beating Clayton", "Beating Clayton teaches you Cure.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["search-deep-jungle-cliff", ["search"], "Search the Cliff", "Climb the pole to the ledge facing the Bamboo Thicket: its two chests hold a Mega-Potion and a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "The waterfall and the Keyhole",
      location: "Deep Jungle",
      rows: [
        ["search-deep-jungle-waterfall-cavern", ["search"], "Climb the Waterfall Cavern", "Climb the cave above the Cliff ledge by ledge, and up its vine walls. On the way: a Mythril Shard on the lowest ledge, a Mythril on a higher ledge across the waterfall, and an Orichalcum on the ledge by the vine-covered wall.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-waterfall-cavern", ["puppy"], "Rescue three puppies in the Waterfall Cavern", "One jump up from the lowest ledge, below the vine wall: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["route-jungle-waterfall", ["route"], "Seal the Keyhole in the Cavern of Hearts", "At the top of the Waterfall Cavern, the Cavern of Hearts holds the Keyhole: seal it.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["equip-jungle-king", ["equipment", "keyblade"], "Earn the Jungle King", "Back in the Tent after the Keyhole, Tarzan gives you the Jungle King. Red Trinity marks work from now on: with Donald and Goofy, use one and the three of you charge into whatever it faces.", {"reference": "https://www.khwiki.com/Game:Deep_Jungle"}],
      ],
    },
    {
      title: "The Camp’s experiments",
      location: "Deep Jungle",
      rows: [
        ["search-camp-laboratory", ["search"], "Finish the cold experiment", "Read Jane’s notes around the Camp: the clock, the flagpole, the laundry, the globe and the record player. Put a Potion in the laboratory set and cast Blizzard on the table for two Ethers.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
        ["search-camp-stove", ["search"], "Finish the hot experiment", "With Jane’s notes read and a Potion in your item slots, check the stove, hit it to open its door, then cast Fire to heat it for a Hi-Potion.", {"reference": "https://www.khguides.com/kh/deep-jungle/"}],
      ],
    },
  ],
} satisfies RawChapter;
