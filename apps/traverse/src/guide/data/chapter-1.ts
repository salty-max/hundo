import type { RawChapter } from "@hundo/core/types";

export default {
  id: 1,
  title: "Dive to the Heart and Destiny Islands",
  region: "Dive to the Heart · Destiny Islands",
  teaser: "Dive to the Heart",
  intro: "Answer the dream’s questions, spend two days on the islands gathering for the raft, then face the storm.",
  sources: [
    ["The dream, step by step (KH Wiki)", "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Dive_to_the_Heart"],
    ["The dream, its chest and its questions (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/awakening"],
    ["The dream (KHGuides)", "https://www.khguides.com/kh/awakening/"],
    ["The island days, the raft and the race (KHGuides)", "https://www.khguides.com/kh/destiny-islands/"],
    ["The island days, day by day (KH Wiki)", "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Destiny_Islands"],
    ["The islands’ rewards and items (KH Wiki)", "https://www.khwiki.com/Game:Destiny_Islands"],
    ["The island days (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/destiny-islands"],
    ["The Cove’s chest (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The Cove’s chest (destinyislands.com)", "https://www.destinyislands.com/kh-fm/collectables/treasure-chests"],
    ["Beginner and the secret movies (KH Wiki)", "https://www.khwiki.com/Another_side,_Another_story..."],
    ["The Protect Chain in the Accessory Shop (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
  ],
  groups: [
    {
      title: "The dream",
      location: "Dive to the Heart",
      rows: [
        ["route-edition", ["route"], "Pick a difficulty other than Beginner", "Beginner can’t unlock either of the secret movies at the end, and this guide counts both, so pick a harder difficulty. What each movie needs is in its own row near the end of the guide.", {"reference": "https://www.khwiki.com/Another_side,_Another_story..."}],
        ["route-dream", ["route"], "Choose your weapons and open the dream’s chest", "Pick a weapon to keep and one to give up: the choice sets the order you learn abilities in. Follow the lessons and open the chest, then break the crate, which drops a Potion, and the barrel.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Dive_to_the_Heart"}],
        ["route-dream-questions", ["route"], "Answer Tidus’s, Wakka’s and Selphie’s questions", "Their answers decide how you level: Dawn levels you faster early on, Night faster later, and Midday is in between. Beat the Shadows that follow, use the save point that appears, then climb to the last platform.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/awakening"}],
        ["route-darkside-dream", ["route"], "Face Darkside in the dream", "Stand by a hand after it strikes the platform and attack while it’s stuck. Beat Shadows for health if you need it. Win or lose, the story goes on.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/awakening"}],
      ],
    },
    {
      title: "The first island day",
      location: "Destiny Islands",
      rows: [
        ["route-spar-tidus", ["route"], "Spar with Tidus", "Tidus waits on the wooden deck at the far end of the beach. Sidestep his swing and hit him as he recovers. Beating him gives a little experience, and you can spar with him, Selphie and Wakka again later in the day.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-selphie", ["route"], "Spar with Selphie", "Selphie waits on the pier. Stay clear of her rope and strike as it passes. A little experience.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-wakka", ["route"], "Spar with Wakka", "Wakka waits by the shack near the waterfall. Swing as his ball comes in to knock it back, then close in while he’s dazed. A little experience.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-trio", ["route"], "Take on all three at once", "Once you’ve beaten each alone, Tidus offers a match against the three together. Keep them all in view. Winning gives a Potion.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Destiny_Islands"}],
        ["route-spar-riku", ["route"], "Spar with Riku", "Riku waits on the little island across the bridge. Stop swinging while he guards, and move when he drops onto his back to dodge his kick. Winning gives a Potion.", {"reference": "https://www.khwiki.com/Game:Destiny_Islands"}],
        ["route-raft", ["route"], "Gather Kairi’s raft supplies", "Kairi needs two logs, a rope and a cloth. One log lies on the beach near the bridge and the other on Riku’s little island; the rope is in a corner of the high wooden platform at the far end, and the cloth up in the treehouse. Bring them all to Kairi without asking her for a hint and she gives you a Hi-Potion; after a vague hint, only a Potion. Then tell her you’re done for the day.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
    {
      title: "The second day in the Cove",
      location: "Destiny Islands",
      rows: [
        ["route-race-riku", ["route"], "Race Riku through the Cove", "On the second day the Cove, behind the door Kairi stood in front of the day before, is open, and Riku races you to the star at the far end and back; one way runs over the bridge, the wobbly platforms and the zipline. Each win gives a Pretty Stone, and you can race again as often as you like.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["equip-protect-chain", ["equipment", "accessory"], "Find the Protect Chain in the Cove", "While you’re in the Cove, before you hand Kairi the food, push the crate to the foot of the cliff by the zipline tower and climb into the little cave above it, where the chest holds a Protect Chain. If you miss it, the Accessory Shop sells another later on.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-food", ["route"], "Gather the food and water", "Kairi wants three fish from the shallows, two coconuts from the palms (only the yellow ones can be picked up), the egg above the shack, three mushrooms and a bottle of fresh water. The mushrooms are behind the Cove’s movable boulder, in the bushes by its zipline, and beside the door of the Secret Place, the cave by the waterfall. Bring everything without asking her for instructions twice and she gives you a Hi-Potion; handing it over ends the day.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
    {
      title: "The storm",
      location: "Destiny Islands",
      rows: [
        ["route-island-night", ["route"], "Find Riku in the storm", "When the storm hits, find Riku out on his little island by the bent Paopu tree. Once you hold the Keyblade, fight past the Shadows to the Secret Place: Kairi is inside, and the door within opens.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Destiny_Islands"}],
        ["boss-darkside-islands", ["boss"], "Defeat Darkside", "Stand beside a hand when it slams the ground and attack while it’s down. Beat the Shadows around you for health, and keep out of the way of its dark blasts.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
  ],
} satisfies RawChapter;
