import type { RawChapter } from "@hundo/core/types";

export default {
  id: 16,
  title: "White Trinities, the last puppies and the final door",
  region: "Earlier worlds · Traverse Town · End of the World",
  teaser: "Return visits",
  intro: "From the save before the final door, take Donald and Goofy round eight worlds for the white Trinities and what they open, bring the last puppies home to Traverse Town, then go through the final door for the ending and the first secret movie.",
  sources: [
    ["The white Trinity sweep, world by world (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-3"],
    ["The 99-puppy gift (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/re-hollow-bastion"],
    ["Going back before the final door, and the final battles (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"],
    ["Every white Trinity’s spot and reward, and the party it needs (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Every white Trinity, original and Final Mix (KH Wiki)", "https://www.khwiki.com/Trinity"],
    ["The Rabbit Hole’s chests and what the white Trinities open (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["Pongo and Perdita’s gifts and the white Trinities’ puppies (KHGuides)", "https://www.khguides.com/kh/collectibles/puppies/"],
    ["Lady Luck and Violetta (KHGuides)", "https://www.khguides.com/kh/inventory/weapons/"],
    ["The Rabbit Hole’s rewards and the painting’s alcove (KH Wiki)", "https://www.khwiki.com/Game:Wonderland"],
    ["Monstro by Warp Drive, and Chamber 6’s steps (KH Wiki)", "https://www.khwiki.com/Monstro"],
    ["Chamber 6’s white Trinity (KH Wiki)", "https://www.khwiki.com/Game:Monstro"],
    ["The first secret movie’s conditions (KHGuides)", "https://www.khguides.com/kh/side-quests/secret-ending/"],
    ["The secret movies’ conditions (KH Wiki)", "https://www.khwiki.com/Another_side,_Another_story..."],
    ["The final battles (KHGuides)", "https://www.khguides.com/kh/end-of-the-world/"],
  ],
  groups: [
    {
      title: "Wonderland",
      location: "Wonderland",
      rows: [
        ["route-white-trinity-party", ["route"], "Set out with Donald and Goofy", "Load the save you kept at Final Rest, leave from its save point and fly to Wonderland. Every white mark in this chapter needs Donald and Goofy in your party: if a friend from one of the worlds has taken a place, put them both back in it.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-wonderland-rabbit-hole-again", ["search"], "Clear the Rabbit Hole for a Megalixir", "In the Rabbit Hole, beat the three waves of Heartless near the save point once more: the chest that appears now holds a Megalixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-wonderland-painting", ["route"], "Go back through the Bizarre Room’s painting", "In the Lotus Forest, take the exit near the branch with acorns into the Bizarre Room, on its side, and go through the painting on its wall into the closed-off part of the forest, where you found three puppies.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-3"}],
        ["trinity-white-lotus-forest", ["trinity", "white"], "White Trinity in the forest’s closed-off part", "In the middle of that closed-off part of the forest, a white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["equip-lady-luck", ["equipment", "keyblade"], "Find Lady Luck in the closed-off part of the forest", "The chest the white mark brings holds Lady Luck, a Keyblade.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Olympus Coliseum",
      location: "Olympus Coliseum",
      rows: [
        ["trinity-white-coliseum-courtyard", ["trinity", "white"], "White Trinity in the middle of the Gates", "At the Gates, a white mark on the ground in the very middle.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["equip-violetta", ["equipment", "staff"], "Find Violetta at the Gates", "The chest it brings holds Violetta, a staff for Donald.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Deep Jungle",
      location: "Deep Jungle",
      rows: [
        ["trinity-white-cavern-of-hearts", ["trinity", "white"], "White Trinity in the Cavern of Hearts", "In the Cavern of Hearts, where you sealed Deep Jungle’s Keyhole, the white mark is in the middle of the floor, in front of the Keyhole.", {"reference": "https://www.khwiki.com/Trinity"}],
        ["search-deep-jungle-cavern-of-hearts", ["search"], "Open the white mark’s chest in the Cavern of Hearts", "The chest it brings holds an Orichalcum.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-3"}],
      ],
    },
    {
      title: "Agrabah",
      location: "Agrabah",
      rows: [
        ["trinity-white-cave-entrance", ["trinity", "white"], "White Trinity in the Cave’s Entrance", "Go into the Cave of Wonders’ Entrance. Just inside, facing on toward the Hall, the white mark is on your left.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["equip-ifrit-belt", ["equipment", "accessory"], "Find the Ifrit Belt in the Cave’s Entrance", "The chest it brings holds the Ifrit Belt, an accessory.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Monstro",
      location: "Monstro",
      rows: [
        ["route-monstro-warp", ["route"], "Fly to Monstro by Warp Drive", "Fly to Monstro by Warp Drive, from the Warp-G Cid gave you in Traverse Town: in Final Mix, Monstro is always there when you warp. Inside, make your way through his chambers to Chamber 6, as on your first visit.", {"reference": "https://www.khwiki.com/Monstro"}],
        ["trinity-white-chamber-6", ["trinity", "white"], "White Trinity on Chamber 6’s lower floor", "Chamber 6 rises like a flight of steps. Drop to its lower floor: the white mark is in the middle, in the low area behind the tallest step.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-monstro-chamber-6-again", ["search"], "Open the white mark’s chest in Chamber 6", "The chest it brings holds a Dark Matter.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-3"}],
      ],
    },
    {
      title: "Atlantica",
      location: "Atlantica",
      rows: [
        ["trinity-white-tritons-palace", ["trinity", "white"], "White Trinity in Triton’s Palace", "In Triton’s Palace, swim into the giant purple shell in the middle: the white mark is on its floor.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-atlantica-tritons-palace-again", ["search"], "Open the white mark’s chest in Triton’s Palace", "The chest it brings holds an Orichalcum.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/world-revisit-part-3"}],
      ],
    },
    {
      title: "Halloween Town",
      location: "Halloween Town",
      rows: [
        ["trinity-white-moonlight-hill", ["trinity", "white"], "White Trinity on Moonlight Hill", "At the foot of Moonlight Hill, near the pumpkins, a white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-moonlight-hill", ["puppy"], "Rescue three puppies on Moonlight Hill", "The chest it brings holds three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/", "quantity": 3}],
      ],
    },
    {
      title: "Neverland",
      location: "Neverland",
      rows: [
        ["trinity-white-ship-wheel", ["trinity", "white"], "White Trinity at the ship’s wheel", "Out on the ship’s deck, the white mark is in front of the wheel.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-pirate-ship", ["puppy"], "Rescue three puppies at the wheel", "The chest it brings holds three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/", "quantity": 3}],
      ],
    },
    {
      title: "The Dalmatians’ house",
      location: "Traverse Town",
      rows: [
        ["route-dalmatian-house", ["route"], "Bring the last puppies home", "Fly back to Traverse Town and speak to Pongo and Perdita in the Dalmatians’ house. The six puppies from Moonlight Hill and the ship are the route’s last: they bring the count to 99.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
        ["route-puppy-reward-99", ["route"], "Take the 99-puppy gift", "For all 99 puppies, Pongo and Perdita give you the complete Gummi set.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
        ["spell-aero-puppies", ["spell"], "Learn Aeroga from the 99-puppy gift", "The same gift raises Aero to Aeroga.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/re-hollow-bastion"}],
      ],
    },
    {
      title: "Through the final door",
      location: "End of the World",
      rows: [
        ["route-final-door", ["route"], "Go through the final door", "Fly back to End of the World and make your way to Final Rest. Save there, in the slot you used before or a new one: this save, with the white Trinities and the puppies in it, is the one the chapters after this start from. Re-equip your healing items: once you go through the door, the battles run on to the end.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["boss-ansem-first", ["boss"], "Defeat Ansem", "Past the door, move on until a scene starts, then go to the figure waiting for you. Ansem fights with the Guardian, a dark figure at his side. Close in on Ansem and hit him with full air combos, and Guard to send his thrown blades back. Roll clear of the Guardian’s low swipe. When Ansem shouts “Submit!”, roll away from his grab: if it catches you, your Attack command turns into Freeze, so run well away from him before you choose Freeze, or hit back with Ars Arcanum or Ragnarok.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["boss-darkside-final", ["boss"], "Defeat Darkside again", "Follow him into the fissure: Darkside rises once more, with the moves you know. When it plunges a fist into the ground, Shadows come up; a dark ball it bursts rains smaller ones; and it fires homing shots from its chest. Keep Aero up and attack its hands.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["boss-ansem-second", ["boss"], "Defeat Ansem again", "Then Ansem fights on. When he dashes round the arena wrapped in darkness, jump and glide until it ends, or Guard at the right moment to stop his charge. Run or roll from the rows of dark fissures he sends at you. When the Guardian dives underground, pools of darkness open under you and it bursts out of them: keep moving, in a wide circle around him. “Submit!” comes back too.", {"reference": "https://www.khguides.com/kh/end-of-the-world/"}],
        ["boss-final-battle", ["boss"], "Win the final battle", "The last battle is fought in the air. First Ansem: strike him with a full combo between his attacks, then fly straight up or down out of his lasers, and keep Aero up. Then fly through the portals in turn. Inside each dark room, clear the Heartless and strike the glowing core in its middle; outside, destroy the artillery, the two big ones in the middle with Gravity. Hit the great face with a full air combo, moving after each, then fly into its mouth. In the last room, cast Gravity ahead of you without locking on to catch the Invisibles, break the room’s core, then lock on to the main core and keep hitting it. Last comes Ansem once more: when his blast pulls you in, fly toward him and dodge his tracking shots from side to side.", {"reference": "https://www.khguides.com/kh/end-of-the-world/"}],
        ["ending-another-side", ["ending"], "Watch the first secret movie", "Once the last battle is won, the ending plays, and after the credits and the epilogue the first secret movie, if you’ve done what it needs. Unless you play on Proud, that is the story finished in every world, every Keyhole sealed and all 99 puppies home with Pongo and Perdita, all done by now; on Proud a clear is enough. Beginner shows neither secret movie. A full Jiminy’s Journal plays a longer movie in this one’s place, which is why it comes now.", {"reference": "https://www.khguides.com/kh/side-quests/secret-ending/"}],
        ["route-reload", ["route"], "Load your Final Rest save", "Final Rest’s was the last save point, so load the save you made there just before the door: the chapters ahead start from it.", {"reference": "https://www.khguides.com/kh/side-quests/secret-ending/"}],
      ],
    },
  ],
} satisfies RawChapter;
