import type { RawChapter } from "@hundo/core/types";

export default {
  id: 2,
  title: "Traverse Town and Guard Armor",
  region: "Traverse Town",
  teaser: "Traverse Town",
  intro: "Meet Cid, Leon and Yuffie, search the town’s first districts, and beat Guard Armor with Donald and Goofy beside you.",
  sources: [
    ["The first visit, step by step (KHGuides)", "https://www.khguides.com/kh/traverse-town/"],
    ["The first visit, its treasure, Trinities and postcards (KH Wiki)", "https://www.khwiki.com/Game:Traverse_Town"],
    ["The town and its story (KH Wiki)", "https://www.khwiki.com/Traverse_Town"],
    ["The first visit (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/traverse-town"],
    ["The town’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The blue Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Postcards and their rewards (KHGuides)", "https://www.khguides.com/kh/side-quests/postcards/"],
    ["Postcards, by the order you mail them (KH Wiki)", "https://www.khwiki.com/Postcard"],
    ["Fire (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Fire (KH Wiki)", "https://www.khwiki.com/Fire"],
    ["Dodge Roll (KHGuides)", "https://www.khguides.com/kh/combat/abilities/"],
    ["The Brave Warrior (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
  ],
  groups: [
    {
      title: "The First District, Cid and Leon",
      location: "Traverse Town",
      rows: [
        ["route-traverse-start", ["route"], "Find Cid and beat the first Shadows", "Speak to Cid in the Accessory Shop, then take the stairs behind the shop and the large doors in the far corner into the Second District. Beat the Shadows there, then go back to Cid and save.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["search-traverse-town-accessory-shop", ["search"], "Search the Accessory Shop", "Climb the furniture across from the fireplace to the chest on top of the cabinet: a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-leon-duel", ["route"], "Fight Leon", "Leon confronts you when you leave the Accessory Shop. Keep away from the end of his sword, step aside from his fireball and hit him after a missed swing. Win or lose, the story goes on, but a win earns an Elixir from him after Guard Armor.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
      ],
    },
    {
      title: "Yuffie and the hotel",
      location: "Traverse Town",
      rows: [
        ["route-yuffie-hotel", ["route"], "Speak to Yuffie in the Green Room", "When you wake in the hotel, talk to Yuffie in the Green Room: that opens its table chest and, later, the safe in the First District. Search the Green and Red Rooms, then speak to Leon to move the story on.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
        ["search-traverse-town-green-room", ["search"], "Search the Green Room", "The blue chest on the small table holds an Elixir. Strike the clock above the door to the Red Room until it shows seven o’clock: a chest appears with a Mythril.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
        ["search-traverse-town-red-room", ["search"], "Search the Red Room", "The red chest along the front wall holds a Pretty Stone.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "The Alleyway and the districts",
      location: "Traverse Town",
      rows: [
        ["search-traverse-town-alleyway", ["search"], "Search the Alleyway", "Behind the crates in the corner near the way to the Second District, a chest holds a Potion. Jump from the hotel’s balconies to the awning beside them for a Pretty Stone, and the balcony nearest the water channel has another Potion.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-traverse-town-second-district", ["search"], "Search the Second District", "Jump from the lamp post onto the awning by the door to the First District for a postcard, and look on the ledge just outside the Gizmo Shop for a Mega-Potion.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-traverse-town-item-shop", ["search"], "Search the Item Shop", "In the Item Shop in the First District, jump from the stairs and hit the fan overhead: it drops a postcard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-aerith-gift", ["route"], "Take Aerith’s Mega-Potion", "Aerith stands outside the Accessory Shop in the First District. Speak to her before you go on to the Third District: she gives you a Mega-Potion.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
      ],
    },
    {
      title: "Guard Armor",
      location: "Traverse Town",
      rows: [
        ["route-third-district", ["route"], "Enter the Third District", "Stock up and save, then go through to the Third District, where Donald and Goofy join the fight.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["boss-guard-armor", ["boss"], "Defeat Guard Armor", "Break a hand or a foot, then switch to another part rather than swinging at a broken one. Move clear when the loose pieces spin or stomp, and finish the body once the limbs are gone.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["spell-fire-guard", ["spell"], "Learn Fire from beating Guard Armor", "Beating Guard Armor teaches you Fire.", {"reference": "https://www.khwiki.com/Fire"}],
        ["ability-dodge-roll", ["ability"], "Learn Dodge Roll", "Beating Guard Armor also teaches Dodge Roll. Equip it in the abilities menu.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
        ["equip-brave-warrior", ["equipment", "accessory"], "Earn the Brave Warrior from Guard Armor", "Guard Armor leaves the Brave Warrior, an accessory.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
      ],
    },
    {
      title: "The town with Donald and Goofy",
      location: "Traverse Town",
      rows: [
        ["route-party-settings", ["route"], "Set up your party", "Check everyone’s equipment and abilities, and put healing items where you can reach them in a fight. Trinity marks are the glowing symbols on the ground: with Donald and Goofy in the party, stand on one to use it. Blue marks give their rewards from now on, starting with the one here in the Third District.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
        ["trinity-blue-third-district-fountain", ["trinity", "blue"], "Blue Trinity behind the Third District fountain", "Go behind the Third District’s fountain to the blue mark in the corner.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-first-district-doors", ["trinity", "blue"], "Blue Trinity by the First District’s doors", "By the big doors out of town, across from the Accessory Shop, a blue mark: Trinity Jump with Donald and Goofy.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-first-district-cafe", ["trinity", "blue"], "Blue Trinity by the café", "The blue mark beside the café’s tables lifts you to the balcony above.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["search-traverse-town-first-district", ["search"], "Search the First District", "The café balcony’s chest holds a postcard, and so does the safe beside the doors to the Second District, now that you’ve spoken to Yuffie. A third postcard is in the chest on the Accessory Shop’s roof.", {"reference": "https://www.khwiki.com/Game:Traverse_Town"}],
        ["postcard-mail-01", ["postcard"], "Mail a first postcard", "Post a card in the red mailbox behind the Accessory Shop. The game rewards cards by the order you mail them, whichever card it is: the first earns a Cottage.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-02", ["postcard"], "Mail a second postcard", "The second card you mail earns a Mythril Shard.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-03", ["postcard"], "Mail a third postcard", "The third earns a Mega-Potion.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-04", ["postcard"], "Mail a fourth postcard", "The fourth earns a Mega-Ether.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-05", ["postcard"], "Mail a fifth postcard", "The fifth earns a Mythril.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["route-first-worlds", ["route"], "Leave for Wonderland", "Save, then take the Gummi Ship to Wonderland, the world to the right of Traverse Town.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/traverse-town"}],
      ],
    },
  ],
} satisfies RawChapter;
