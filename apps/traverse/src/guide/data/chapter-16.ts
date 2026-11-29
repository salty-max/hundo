import type { RawChapter } from "@hundo/core/types";

export default {
  id: 16,
  title: "The world collection return",
  region: "All worlds",
  teaser: "Return visits",
  intro: "Use the complete movement and Trinity set to finish exploration. Work by world, then return the puppies and collect the remaining timed rewards.",
  sources: [["KHGuides — Trinities", "https://www.khguides.com/kh/collectibles/trinities/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Treasures", "https://www.khguides.com/kh/collectibles/treasures/"], ["KHGuides — Puppies", "https://www.khguides.com/kh/collectibles/puppies/"], ["KH Wiki — Trinity", "https://www.khwiki.com/Trinity"], ["KHGuides — Neverland", "https://www.khguides.com/kh/neverland/"], ["KH Wiki — Monstro", "https://www.khwiki.com/Monstro"], ["The secret movies, and the deep dive taking the first one’s place (KH Wiki)", "https://www.khwiki.com/Another_side,_Another_story..."]],
  groups: [
    {
      title: "A practical collection circuit",
      sources: [["KHGuides — Trinities", "https://www.khguides.com/kh/collectibles/trinities/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Treasures", "https://www.khguides.com/kh/collectibles/treasures/"], ["KHGuides — Puppies", "https://www.khguides.com/kh/collectibles/puppies/"], ["Kh Wiki — Trinity", "https://www.khwiki.com/Trinity"], ["KHGuides — Neverland", "https://www.khguides.com/kh/neverland/"], ["Kh Wiki — Monstro", "https://www.khwiki.com/Monstro"]],
      rows: [
        ["route-sweep-party", ["route"], "Equip High Jump and Superglide and restore the original trio", "Check the shared-abilities menu and put Donald and Goofy in the active party before approaching Trinity marks. Work through Traverse Town, Wonderland, Olympus, Deep Jungle, Agrabah, Monstro, Atlantica, Halloween Town, Neverland and Hollow Bastion. Each outstanding pickup remains attached to its own world and landmark below.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-sweep-wonderland", ["route"], "Return for the Rabbit Hole’s final reward and the forest’s white mark", "After Hollow Bastion’s Keyhole is sealed, clear the Rabbit Hole waves for the Megalixir version. Use the giant-size forest boulder puzzle and high passages for the hidden areas. The White Trinity in Lotus Forest gives Lady Luck; do not use the original PS2 puppy placements for this Final Mix visit.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-sweep-monstro", ["route"], "Revisit Monstro’s chambers from the Mouth", "Use Warp Drive to Monstro; Final Mix guarantees its appearance by this travel method. Use High Jump and the new glide range to clear high debris and chamber ledges. The puppy ledger distinguishes Chamber 6 from the original game’s placements. Leave through the world exit after the chamber ledger is clear.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-sweep-halloween", ["route"], "Search Manor Ruins and activate the relocated red mark", "Final Mix retains the manor’s Red Trinity under the entrance arch after the building is destroyed. Search the ruins for the manor treasures and nearby puppy chest. Do not mark the Trinity permanently lost because an original-game guide places it inside the former building.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-dalmatian-house", ["route"], "Return all recovered puppies to Pongo and Perdita", "Visit the Dalmatian House in Traverse Town after each reward threshold, especially after the full 99 are home. Exhaust the gift scenes. The final return gives the last Aero upgrade and the Gummi collection reward; the earlier 51-puppy reward supplies the fifth Torn Page.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["route-clock-return", ["route"], "Finish any unclaimed Clock Tower hours after the optional encounter", "If the tower is blocked, leave its remaining hour rewards until Phantom is defeated in chapter 17. Its twelve doors cycle with total play time; they are not twelve consecutive real-time appointments. Check the illuminated door for the current hour and collect each unclaimed reward when its hour returns.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Traverse Town’s treasure",
      location: "Traverse Town",
      rows: [
        ["search-traverse-town-secret-waterway", ["search"], "Search Secret Waterway", "Orichalcum: Use Trinity Detect opposite the underground mural, then collect the revealed treasure.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Wonderland’s treasure",
      location: "Wonderland",
      rows: [
        ["search-wonderland-rabbit-hole-again", ["search"], "Search Rabbit Hole", "Megalixir: After sealing Hollow Bastion’s Keyhole, return to the Rabbit Hole and clear its three enemy waves for the final Megalixir chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-lady-luck", ["equipment", "keyblade"], "Find Lady Luck in Lotus Forest", "Reach the same hidden forest alcove through the Bizarre Room painting, then use its white mark.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Olympus Coliseum’s treasure",
      location: "Olympus Coliseum",
      rows: [
        ["equip-violetta", ["equipment", "staff"], "Find Violetta in Gates", "Activate the courtyard’s white mark with Donald and Goofy.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Deep Jungle’s treasure",
      location: "Deep Jungle",
      rows: [
        ["search-deep-jungle-cavern-of-hearts", ["search"], "Search Cavern of Hearts", "Orichalcum: Return to Cavern of Hearts, the room beyond Waterfall Cavern where Deep Jungle’s Keyhole was sealed. Activate the central White Trinity and collect Orichalcum.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Agrabah’s treasure",
      location: "Agrabah",
      rows: [
        ["equip-ifrit-belt", ["equipment", "accessory"], "Find Ifrit Belt in Cave of Wonders: Entrance", "Return to the Cave entrance with Trinity Detect and activate its white mark.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Monstro’s treasure",
      location: "Monstro",
      rows: [
        ["search-monstro-chamber-6-again", ["search"], "Search Chamber 6", "Dark Matter: Return to Chamber 6 with Trinity Detect; use the mark across from Chamber 3.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Atlantica’s treasure",
      location: "Atlantica",
      rows: [
        ["search-atlantica-tritons-palace-again", ["search"], "Search Triton’s Palace", "Orichalcum: With the normal trio available, use the white mark inside the Palace’s great shell.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Halloween Town’s treasure",
      location: "Halloween Town",
      rows: [
        ["puppies-moonlight-hill", ["puppy"], "Rescue three puppies in Moonlight Hill", "Return to the foot of Spiral Hill and activate the white mark.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Neverland’s treasure",
      location: "Neverland",
      rows: [
        ["puppies-pirate-ship", ["puppy"], "Rescue three puppies in Pirate Ship", "Return with Trinity Detect and use the mark beside the ship’s helm.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Hollow Bastion’s treasure",
      location: "Hollow Bastion",
      rows: [
        ["search-hollow-bastion-rising-falls-later", ["search"], "Search Rising Falls", "Thundaga-G: Return with Donald and Goofy and use the white mark by the central arch.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Trinity marks — Traverse Town",
      location: "Traverse Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-secret-waterway", ["trinity", "white"], "White Trinity in the Secret Waterway", "Use the white floor mark opposite Traverse Town’s Secret Waterway mural.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Wonderland",
      location: "Wonderland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-lotus-forest", ["trinity", "white"], "White Trinity in the Lotus Forest’s hidden alcove", "Enter Lotus Forest through the sideways Bizarre Room painting and activate the white mark in the enclosed alcove.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Olympus Coliseum",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-coliseum-courtyard", ["trinity", "white"], "White Trinity in the Coliseum courtyard", "Activate the white mark in the centre of the Coliseum courtyard for Violetta.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Deep Jungle",
      location: "Deep Jungle",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-cavern-of-hearts", ["trinity", "white"], "White Trinity in the Cavern of Hearts", "Return to Deep Jungle’s Cavern of Hearts and use its central white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Agrabah",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-cave-entrance", ["trinity", "white"], "White Trinity at the Cave of Wonders entrance", "At the Cave of Wonders entrance, face into the cave and inspect the ground on your left for the white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Monstro",
      location: "Monstro",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-chamber-6", ["trinity", "white"], "White Trinity in Chamber 6", "Drop to Chamber 6’s lower floor in Monstro and activate the central white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Atlantica",
      location: "Atlantica",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-tritons-palace", ["trinity", "white"], "White Trinity in Triton’s Palace", "In Triton’s Palace exterior, swim inside the large purple shell and activate the white mark with the trio.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Halloween Town",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-moonlight-hill", ["trinity", "white"], "White Trinity on Moonlight Hill", "At Moonlight Hill, use the white mark beside the pumpkin patch in front of the curled hill.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Neverland",
      location: "Neverland",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-ship-wheel", ["trinity", "white"], "White Trinity at the ship’s wheel", "On Neverland’s main ship, climb to the wheel and activate the white mark immediately in front of it.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Hollow Bastion",
      location: "Hollow Bastion",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-white-rising-falls", ["trinity", "white"], "White Trinity at Rising Falls", "Halfway up Rising Falls, stand in the shallow pool near the arch and activate the white mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Magic grants",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-aero-puppies", ["spell"], "Gain a level of Aero from Pongo and Perdita", "Return all 99 puppies and collect Pongo and Perdita’s last reward. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Pongo and Perdita’s gifts",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/puppies/"]],
      rows: [
        ["route-puppy-reward-72", ["route"], "Claim the 72-puppy reward", "After rescuing at least 72 puppies, visit Pongo and Perdita in Traverse Town’s Dalmatian House. Finish the gift conversation for Orichalcum. These thresholds count puppies, not treasure chests.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
        ["route-puppy-reward-81", ["route"], "Claim the 81-puppy reward", "After rescuing at least 81 puppies, visit Pongo and Perdita in Traverse Town’s Dalmatian House. Finish the gift conversation for Ultima-G. These thresholds count puppies, not treasure chests.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
        ["ability-tech-boost", ["ability"], "Learn Tech Boost from the 90-puppy gift", "After rescuing at least 90 puppies, visit Pongo and Perdita in Traverse Town’s Dalmatian House. Finish the gift conversation for Tech Boost. These thresholds count puppies, not treasure chests.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
        ["route-puppy-reward-99", ["route"], "Claim the 99-puppy reward", "After rescuing at least 99 puppies, visit Pongo and Perdita in Traverse Town’s Dalmatian House. Finish the gift conversation for the complete Gummi collection. These thresholds count puppies, not treasure chests.", {"reference": "https://www.khguides.com/kh/collectibles/puppies/"}],
      ],
    },
    {
      title: "The first secret movie",
      location: "End of the World",
      rows: [
        ["ending-another-side", ["ending"], "Watch the first secret movie", "On Final Mix difficulty, this movie needs every world’s story done and all 99 puppies home; on Proud, any clear shows it. Once the deep dive’s conditions are met, the deep dive plays in its place. On Proud, chapter 15’s ending came before the Cups, so this movie played then: tick it. On Final Mix, with the puppies home and Jiminy’s Journal not yet complete, load your last save before the final door, beat the final battles again and watch it after the credits and the epilogue. Beginner shows neither movie.", {"reference": "https://www.khguides.com/kh/side-quests/secret-ending/"}],
      ],
    },
  ],
} satisfies RawChapter;
