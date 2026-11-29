import type { RawChapter } from "@hundo/core/types";

export default {
  id: 1,
  title: "Dive to the Heart and Destiny Islands",
  region: "Dive to the Heart · Destiny Islands",
  teaser: "Dive to the Heart",
  intro: "Learn the controls, explore both island days and finish the one-time island activities before the journey opens up.",
  sources: [["KHGuides — Destiny", "https://www.khguides.com/kh/destiny-islands/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["Steam Items", "https://steamcommunity.com/sharedfiles/filedetails/?id=3622774986"], ["KH Wiki — Secret", "https://www.khwiki.com/Another_side,_Another_story..."], ["KHGuides — Awakening", "https://www.khguides.com/kh/awakening/"]],
  groups: [
    {
      title: "The dream",
      location: "Dive to the Heart",
      rows: [
        ["route-edition", ["route"], "Choose the Final Mix rules and your difficulty", "This route covers the HD Final Mix game. Pick a difficulty you enjoy; the world content can be completed on one save. Beginner blocks the bonus secret movies, so choose Final Mix or Proud if you want those movies on this save. The dream weapon choices affect stats and the order of level abilities; they do not remove the world collections.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-dream", ["route"], "Finish the dream’s object tutorial before opening its door", "Choose the power to keep and the one to surrender. Follow the targeting and movement lessons, open the tutorial chest, then break the newly revealed crate and barrel. Collect the Potion released during the object lesson before continuing; finish this pickup before moving to the next platform.", {"reference": "https://www.khguides.com/kh/awakening/"}],
        ["route-dream-questions", ["route"], "Answer the three dream questions and finish the opening trials", "Talk to Tidus, Selphie and Wakka in the dream; the combined answers change the experience curve, not the world collectibles. Morning favours early levels, night favours later levels and midday is the middle option. Follow the newly opened route, clear the enemy group to reveal a save point and save before climbing to the final platform.", {"reference": "https://www.khguides.com/kh/awakening/"}],
        ["route-darkside-dream", ["route"], "Face the first Darkside in the dream", "Approach a hand after it strikes the platform and attack during the pause. Clear Shadows for recovery drops if needed. The dream proceeds after a victory or defeat, so this first encounter does not require restarting your save if it goes badly.", {"reference": "https://www.khguides.com/kh/awakening/"}],
      ],
    },
    {
      title: "The first island day",
      location: "Destiny Islands",
      rows: [
        ["route-spar-tidus", ["route"], "Spar with Tidus on the high platform", "Talk to Tidus on the raised wooden deck and accept his practice match. Sidestep his close swing and attack while he recovers. A defeat lets you retry during this island visit; the purpose is to play the encounter, not grind an arbitrary win count.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-selphie", ["route"], "Spar with Selphie on the pier", "Speak to Selphie at the beach pier. Circle clear of her rope and strike after it passes. Try the match before advancing the island’s story.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-wakka", ["route"], "Spar with Wakka by the waterfall", "Talk to Wakka beside the waterfall shack. Face the incoming ball and time a Keyblade swing to knock it back. Close in while he is dazed, then give him space before the next throw.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-trio", ["route"], "Try the three-against-one island match", "After winning the individual matches, speak to Tidus again and choose the group challenge. Keep all three opponents in view and use the open beach to avoid being trapped. Clear this optional encounter before telling Kairi you are finished for the day.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-spar-riku", ["route"], "Spar with Riku on the small island", "Cross the bridge to Riku and accept his duel. Avoid continuing to swing while he guards, and move when he falls onto his back to dodge his kick. You can retry before leaving the island day; no later collection requires a particular rivalry score.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["route-raft", ["route"], "Collect Kairi’s four raft-building supplies", "Take the beach log near the bridge and the other log on Riku’s small island. Pick up the rope on Tidus’s raised platform and the cloth inside the treehouse. Return to Kairi after the optional first-day activities. Avoid asking for supply hints to receive the Hi-Potion; agree to finish the day when ready. The Cove chest is on the second day, after the Cove door opens.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
    {
      title: "The second day in the Cove",
      location: "Destiny Islands",
      rows: [
        ["route-race-riku", ["route"], "Race Riku through the Cove", "Speak to Riku at the Cove to start the race. Follow the cliff path to the star-tree, jump up to touch it until it lights, then return to the start. The unstable bridge and zipline are route options; winning gives a Pretty Stone and the naming result, without blocking later content if you lose.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["equip-protect-chain", ["equipment", "accessory"], "Find Protect Chain in Cove", "Move the Cove crate below the cave beside the zipline ladder, then climb into the opening.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-food", ["route"], "Collect the raft’s food and water", "Collect three fish from the beach shallows, two yellow coconuts from the palms and the egg above the shack. Collect the three mushrooms: behind the Cove’s movable boulder, in the foliage by its zipline structure and beside the Secret Place’s door. Fill Kairi’s bottle at a fresh-water outlet. Open the Cove’s Protect Chain chest now, before turning in the food and ending this day. Use the nearby crate as a step to the high cave beside the zipline ladder.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
    {
      title: "The storm",
      location: "Destiny Islands",
      rows: [
        ["route-island-night", ["route"], "Return to the island during the storm", "When the story moves to night, head toward the small island and meet Riku. Once the Keyblade is available, fight or pass the Shadows and go through the Secret Place’s new doorway. Keep a separate save from the island days if you want to replay their optional encounters.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
        ["boss-darkside-islands", ["boss"], "Defeat Darkside on the ruined island", "Stay beside a hand when it strikes the ground and attack during the pause. Clear nearby Shadows if you need their health drops. Avoid standing directly in front of its projectile patterns; finish the fight to leave Destiny Islands.", {"reference": "https://www.khguides.com/kh/destiny-islands/"}],
      ],
    },
  ],
} satisfies RawChapter;
