import type { RawChapter } from "@hundo/core/types";

export default {
  id: 6,
  title: "Traverse Town’s bell and the old book",
  region: "Traverse Town",
  teaser: "Back to Traverse Town",
  intro: "Open the Secret Waterway to Leon, deliver Cid’s book to Merlin, ring the bell for the Keyhole and beat Opposite Armor, then clear the Phil Cup.",
  sources: [
    ["The second visit, step by step (KHGuides)", "https://www.khguides.com/kh/traverse-town/"],
    ["The town’s treasure, Trinities and rewards (KH Wiki)", "https://www.khwiki.com/Game:Traverse_Town"],
    ["The second visit (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/traverse-town-redux"],
    ["The Hundred Acre Wood (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/side-quests/hundred-acre-wood"],
    ["The town’s and the Wood’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The Trinities (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Postcards, by the order you mail them (KH Wiki)", "https://www.khwiki.com/Postcard"],
    ["The Phil Cup (KHGuides)", "https://www.khguides.com/kh/olympus-coliseum/"],
    ["Aero and Gravity (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Simba (KHGuides)", "https://www.khguides.com/kh/combat/summons/"],
  ],
  groups: [
    {
      title: "Leon in the Secret Waterway",
      location: "Traverse Town",
      rows: [
        ["trinity-red-alleyway-grate", ["trinity", "red"], "Red Trinity at the Alleyway’s grate", "Back in Traverse Town, go to the Alleyway: in its corner across from the passage to the Dalmatians’ house, use the red mark to charge the grate with Donald and Goofy: it opens the way to the Secret Waterway.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-leon-waterway", ["route"], "Find Leon in the Secret Waterway", "Speak to Leon in the Secret Waterway, then speak to him again: the second time he gives you the Earthshine, a summon gem.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["puppies-secret-waterway", ["puppy"], "Rescue three puppies in the Secret Waterway", "On the stairs at the far side of the Secret Waterway: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Merlin and the old book",
      location: "Traverse Town",
      rows: [
        ["route-old-book", ["route"], "Deliver Cid’s book to Merlin", "Back with Cid in the Accessory Shop, he gives you an old book for Merlin, the wizard. In the Third District, cast Fire on the door with the fire mark, go through, cross the moving stones and give the book to Merlin. Open it to visit its first page; its other pages are Torn Pages found in later worlds.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["trinity-blue-merlins-house", ["trinity", "blue"], "Blue Trinity in Merlin’s house", "Inside Merlin’s house, the blue mark near the save point gives a Mega-Ether and some munny.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["summon-simba", ["summon"], "Restore Simba with the Earthshine", "The Fairy Godmother in Merlin’s house restores Simba from the Earthshine as a summon. Bring her each summon gem you find from now on.", {"reference": "https://www.khguides.com/kh/combat/summons/"}],
        ["search-hundred-acre-wood-meadow", ["search"], "Search the Meadow", "In the book’s first page, the Meadow, look into the open end of the hollow log for a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "place": "Hundred Acre Wood"}],
        ["search-hundred-acre-wood-poohs-house", ["search"], "Search Pooh’s house", "Hit the chimney on Pooh’s roof, then go inside for the Mega-Ether that fell down it; the cabinet inside holds an Elixir.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "place": "Hundred Acre Wood"}],
      ],
    },
    {
      title: "Cid and the bell",
      location: "Traverse Town",
      rows: [
        ["route-cid-return", ["route"], "Report to Cid in the vacant house", "Cid waits in the vacant house up the stairs in the Third District: he gives you a Warp-G and tells you about the bell on the Gizmo Shop.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/traverse-town-redux"}],
        ["search-traverse-town-gizmo-shop", ["search"], "Search the Gizmo Shop", "Cast Thunder on the Third District’s wiring to power the Gizmo Shop, flip its three switches and examine its clock: two postcards.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-traverse-town-second-district-again", ["search"], "Search the Second District’s roofs", "Climb across the shop roofs for a Mythril Shard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-traverse-town-third-district", ["search"], "Search the Third District’s balcony", "Follow the roofs from the Second District onto the Third District’s balcony; its corner holds a postcard.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["trinity-red-gizmo-shop-roof", ["trinity", "red"], "Red Trinity on the Gizmo Shop’s roof", "Up through the Gizmo Shop to its roof, charge the wooden planks in front of the bell tower.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-town-bell", ["route"], "Ring the bell three times", "Pull the bell’s rope three times: the Keyhole appears in the Second District’s fountain. Heal up before you go to it.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["boss-opposite-armor", ["boss"], "Defeat Opposite Armor", "It fights like Guard Armor, with new and stronger attacks: take out the hands first, then the body. Beating it earns a piece of the navigation gummi and lets you seal the Keyhole.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
        ["spell-aero-armor", ["spell"], "Learn Aero from Opposite Armor", "Beating Opposite Armor teaches you Aero.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Around town before you go",
      location: "Traverse Town",
      rows: [
        ["search-traverse-town-first-district-again", ["search"], "Search the café", "Put out every candle in the First District’s café with Blizzard, then open the chest on the counter for a Defense Up.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["trinity-red-item-shop-barrier", ["trinity", "red"], "Red Trinity behind the Item Shop", "Behind the Item Shop, charge the marked wooden barrier to open the alcove behind it.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["puppies-alleyway", ["puppy"], "Rescue three puppies past the Item Shop’s barrier", "Through the barrier you broke, the chest behind the crates: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["postcard-mail-06", ["postcard"], "Mail a sixth postcard", "With the three new cards, go back to the red mailbox behind the Accessory Shop: the sixth card mailed earns an Elixir.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-07", ["postcard"], "Mail a seventh postcard", "The seventh earns a Megalixir.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["postcard-mail-08", ["postcard"], "Mail an eighth postcard", "The eighth earns an Orichalcum.", {"reference": "https://www.khwiki.com/Postcard"}],
        ["route-pinocchio-shop", ["route"], "Talk to Pinocchio in the Accessory Shop", "Pinocchio is hiding in the colourful heap beside the Accessory Shop’s counter: talk to him. Cid, in the First District, has a Comet-G for you, and his shop now sells Gummi blocks.", {"reference": "https://www.khguides.com/kh/traverse-town/"}],
      ],
    },
    {
      title: "The Phil Cup",
      location: "Olympus Coliseum",
      rows: [
        ["cup-phil-team", ["cup"], "Win the Phil Cup with the party", "Fly to Olympus Coliseum and speak to Phil: with Traverse Town’s Keyhole sealed and the preliminaries behind you, his first tournament opens. Fight through it with Donald and Goofy.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["spell-gravity-phil", ["spell"], "Learn Gravity from the Phil Cup", "Winning the Phil Cup with the party teaches you Gravity.", {"reference": "https://www.khwiki.com/Game:Olympus_Coliseum"}],
      ],
    },
  ],
} satisfies RawChapter;
