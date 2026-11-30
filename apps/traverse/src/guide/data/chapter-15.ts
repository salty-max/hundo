import type { RawChapter } from "@hundo/core/types";

export default {
  id: 15,
  title: "End of the World to Final Rest",
  region: "End of the World",
  teaser: "The last world",
  intro: "Cross the Final Dimension and the Giant Crevasse, open every terminal in World Terminus, beat Chernabog for Superglide and fight through Linked Worlds to Final Rest, the last save point before the final door.",
  sources: [
    ["The visit, step by step (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"],
    ["The visit, the terminals and the final battles (KHGuides)", "https://www.khguides.com/kh/end-of-the-world/"],
    ["End of the World’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The areas, the terminals, the laboratory and Final Rest (KH Wiki)", "https://www.khwiki.com/End_of_the_World"],
    ["The route and its save points (KH Wiki)", "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/End_of_the_World"],
    ["Arch Behemoth, where it stands and how to fight it (KH Wiki)", "https://www.khwiki.com/Behemoth"],
    ["The laboratory’s Elixir in Final Mix (KH Wiki)", "https://www.khwiki.com/Elixir"],
    ["The flight from Hollow Bastion (KHGuides)", "https://www.khguides.com/kh/side-quests/gummi-missions/"],
    ["Meteor Strike and the Mighty Shield (KHGuides)", "https://www.khguides.com/kh/inventory/weapons/"],
    ["Superglide (KHGuides)", "https://www.khguides.com/kh/combat/abilities/"],
  ],
  groups: [
    {
      title: "The Gate to the Dark and the Final Dimension",
      location: "End of the World",
      rows: [
        ["route-end-of-the-world-arrival", ["route"], "Fly to End of the World", "Fly the Gummi Ship on from Hollow Bastion to End of the World. You land in a small cave, the Gate to the Dark: use its save point before you head out.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/End_of_the_World"}],
        ["route-end-path", ["route"], "Walk the Final Dimension’s invisible path", "Leave the cave and follow the invisible path across the dark: each small platform points toward the next stretch. Several chests start a fight when you reach or open them. Invisibles sometimes sink their swords into the ground and turn into a ring of fire around one of you: jump or roll as it closes in. Angel Stars’ homing shots hurt, so take them first, rolling behind them when they raise their wings to block.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["search-end-of-the-world-final-dimension", ["search"], "Search the Final Dimension", "The first green chest along the path holds a Mythril Shard, the one to its right a Pretty Stone after a fight with Darkballs and an Invisible, and the third, back across the path, a Mega-Potion. The red chest near the midpoint calls up an Arch Behemoth, fought as the next row describes: beat it for a Mythril. Just past the midpoint, off to the right, the fourth green chest holds an Elixir and the fifth a Mythril Shard; the sixth starts a fight with Angel Stars and Invisibles for a Pretty Stone. Near the end, the second red chest holds a Cottage, the green chest on the far left an AP Up, and the last green chest, at the path’s end, a Gale, each of those two after a fight.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["boss-arch-behemoth", ["boss"], "Defeat Arch Behemoth at the purple light", "At the bright purple light where the path ends, you face another Arch Behemoth. Its horn is its only weak point: jump onto the thigh of a hind leg, up onto its back, and run up to strike it. When it charges a rain of dark spheres, get under its back legs and stay there until they stop; when its horn glows blue, get some distance before its columns of dark lightning. If you can’t reach the horn, Gravity drains the Behemoth’s health quickly. Beating it opens the way on.", {"reference": "https://www.khwiki.com/Behemoth"}],
      ],
    },
    {
      title: "The Giant Crevasse",
      location: "End of the World",
      rows: [
        ["route-crevasse", ["route"], "Glide into the Giant Crevasse", "Go on into the Giant Crevasse, a canyon of ledges on several levels. Jump and glide straight ahead to the first platform, near the top among the stalagmites: its chest holds a Dark Matter.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["equip-meteor-strike", ["equipment", "staff"], "Find Meteor Strike in the Giant Crevasse", "Jump to the next platform and go into the first room covered in purple webbing. Beat the Heartless that appear, then drop through the hole to the small, high ledge below: Meteor Strike, a staff for Donald.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["search-end-of-the-world-giant-crevasse", ["search"], "Search the Giant Crevasse", "Glide back toward the entrance and turn left for an Ultima-G, then climb the icy ledges across the crevasse for a Drill-G. Last, jump down and across to the second room under purple webbing: beat its Heartless and drop through its hole to a small ledge with a Full-Life-G.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/end-of-the-world"}],
        ["route-world-terminus", ["route"], "Save, then step into World Terminus", "Glide down toward the swirling air at the crevasse’s lowest point, save at the save point there, and step into the ring of light. World Terminus is a line of platforms over empty space, each with a tall beam of light: step into a beam for its world’s terminal, one place from that world. The small sparkling blue portals at a platform’s edge take you on to the next terminal, the green ones on the other side back to the last. In each terminal, beat the Heartless, open the chest, then go back out.", {"reference": "https://www.khguides.com/kh/end-of-the-world/"}],
      ],
    },
    {
      title: "World Terminus",
      location: "End of the World",
      rows: [
        ["search-end-of-the-world-world-terminus-traverse-town", ["search"], "Search the Traverse Town terminal", "The first beam is Traverse Town’s, its Third District: the corner to the right of the fountain holds a Spirit Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-wonderland", ["search"], "Search the Wonderland terminal", "Wonderland’s is the Rabbit Hole: along the wall under the hanging pictures, a Thunder Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-olympus-coliseum", ["search"], "Search the Olympus Coliseum terminal", "Olympus Coliseum’s is the Gates: facing the lobby doors, the corner behind the foot of the statue on the right holds a Frost Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-deep-jungle", ["search"], "Search the Deep Jungle terminal", "Deep Jungle’s is the Bamboo Thicket: the mossy rock near its middle holds a Bright Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-agrabah", ["search"], "Search the Agrabah terminal", "Agrabah’s is beside the Palace Gates: climb to the highest platform, in the corner across from the gates themselves, for a Blaze Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-atlantica", ["search"], "Search the Atlantica terminal", "Atlantica’s is the Calm Depths, under the sea: on the seabed by the caved-in passage on the far wall, an AP Up.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-halloween-town", ["search"], "Search the Halloween Town terminal", "Halloween Town’s is the Torture Chamber, the room where you fought Oogie Boogie: the highest platform, the one with the orange button, holds a Lucid Gem.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-mighty-shield", ["equipment", "shield"], "Find the Mighty Shield in the Neverland terminal", "Neverland’s terminal is the ship’s Galley, where you can’t fly: the corner by the cooker holds the Mighty Shield, a shield for Goofy.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-hundred-acre-wood", ["search"], "Search the Hundred Acre Wood terminal", "The large green beam leads to the Hundred Acre Wood’s Meadow, with no Heartless and a save point: the chest just by it holds a Megalixir. Equip your healing items and save.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-end-of-the-world-world-terminus-hollow-bastion", ["search"], "Search the Hollow Bastion terminal", "Last, the red-orange beam leads to Hollow Bastion’s terminal, a laboratory you haven’t seen. Beat the Invisibles in the hallway to open the door to the inner room, where the console is, and open the chest on its floor for an Elixir. Examine the console: after one more fight with Invisibles, that finishes the terminal. Take the Elixir before you leave: once this terminal is done, its beam gives way to a hole and the laboratory can’t be reached again.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-evil-grounds", ["route"], "Jump into the hole", "Leave the laboratory by the large orange portal in its hallway and jump into the hole that has taken the red-orange beam’s place: it drops you into the Evil Grounds.", {"reference": "https://www.khwiki.com/End_of_the_World"}],
      ],
    },
    {
      title: "The Evil Grounds and the crater",
      location: "End of the World",
      rows: [
        ["boss-chernabog", ["boss"], "Defeat Chernabog", "You can fly in the Evil Grounds. Keep Aero up and attack Chernabog’s head from behind it. When he bows his head, he’s about to send up a pillar of flame: fly well away, and farther once he has roared, since it is much wider after that. Keep away from his face when he breathes fire, and once he sends out spirits that follow you, fly in a high, wide arc. You can’t summon in the air: land on his shoulder to call Tinker Bell.", {"reference": "https://www.khguides.com/kh/end-of-the-world/"}],
        ["ability-superglide", ["ability", "movement"], "Learn Superglide", "Beating Chernabog teaches you Superglide, a shared ability. Equip it in the menu before you go down into the crater.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
        ["route-crater", ["route"], "Go down through the crater", "With Chernabog beaten, the peak of the Evil Grounds opens into a crater. Go down it and through each white portal, past rooms holding remnants of fallen worlds, to a glowing chamber with a Heartless emblem on its wall: Linked Worlds.", {"reference": "https://www.khwiki.com/End_of_the_World"}],
        ["boss-linked-worlds", ["boss"], "Clear the waves at Linked Worlds", "When the floor turns green, roll to the left: an Arch Behemoth pounces from the far end. Beat it, then wave after wave of Invisibles, Darkballs and Angel Stars while the emblem breaks off piece by piece, until the way through it opens; leave before then and the Arch Behemoth is back. Keep Aero up, burn the Darkballs with Fire, cast Gravity as Invisibles close in, Guard against the Angel Stars’ orbs, and take out an Angel Star at once when it glows light blue, before it calls another. Neoshadows can turn up here too: they keep coming back until you beat them all at once, so use moves that hit several.", {"reference": "https://www.khguides.com/kh/end-of-the-world/"}],
      ],
    },
    {
      title: "Final Rest",
      location: "End of the World",
      rows: [
        ["search-end-of-the-world-final-rest", ["search"], "Search Final Rest", "Pass through the emblem into Final Rest: the chest along the wall near the save point holds a Megalixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-final-rest", ["route"], "Keep a save at Final Rest before the door", "Final Rest’s save point is the game’s last, and the door beyond it is the point of no return. Save here in a slot you’ll keep, and don’t go through yet: from this save you can still go back to the other worlds, and the next chapter does, for the white Trinities and the last puppies, before going through the door.", {"reference": "https://www.khwiki.com/End_of_the_World"}],
      ],
    },
  ],
} satisfies RawChapter;
