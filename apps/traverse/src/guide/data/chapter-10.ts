import type { RawChapter } from "@hundo/core/types";

export default {
  id: 10,
  title: "Halloween Town and Oogie’s Manor",
  region: "Halloween Town",
  teaser: "Halloween Town",
  intro: "Help with the heart experiment, follow the children into the manor and search both the standing building and its later ruins.",
  sources: [["KHGuides — Halloween", "https://www.khguides.com/kh/halloween-town/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
  groups: [
    {
      title: "The Doctor’s ingredients",
      location: "Halloween Town",
      sources: [["KHGuides — Halloween", "https://www.khguides.com/kh/halloween-town/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["route-doctor-heart", ["route"], "Meet the Doctor and find Sally’s Forget-Me-Not", "Visit the Research Lab from Guillotine Square and search its bookshelf for the Torn Page. Speak to the Doctor, clear the Graveyard and collect Sally’s ingredient. Return to the Lab before following the Mayor’s next request.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["route-mayor-memory", ["route"], "Repeat the Mayor’s ghost sequence for Jack-in-the-Box", "Use the Graveyard’s far coffin to reach the Mayor. Watch the ghosts emerge and inspect their graves in that order. Open the chest inside the pumpkin that breaks, then return the ingredient to the Doctor.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["route-halloween-hill", ["route"], "Extend the hill and climb Oogie’s Manor", "After the theft, use the tomb beside the broken pumpkin to reach Moonlight Hill. Inspect the crooked stone at the hill’s foot to extend it, cross the bridge and enter the manor. Light the moving metal platform with Fire, then climb the walkways toward the Evil Playroom.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["boss-lock-shock-barrel", ["boss"], "Defeat Lock, Shock and Barrel", "Keep the three children in view and concentrate attacks on one until it is down. Move out of Shock’s spin and Barrel’s dash before continuing a combo. Use the playroom save point after the fight.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
      ],
    },
    {
      title: "The crank, torture chamber and ruins",
      location: "Halloween Town",
      sources: [["KHGuides — Halloween", "https://www.khguides.com/kh/halloween-town/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["route-manor-crank", ["route"], "Hit the Evil Playroom crank and collect the opened alcove", "Strike the wall lever in the playroom to open Oogie’s lower entrance and the midway treasure route. Open the puppy alcove while descending. Final Mix relocates unopened manor treasure into the ruins, and its ground-level red mark also remains available; the original PS2 warning should not be applied here.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["boss-oogie", ["boss"], "Use the lit buttons to reach Oogie Boogie", "Enter the green-faced door below the bridge. When the floor buttons light, step on the one aligned with Oogie so the platform traps him within reach. Attack during that window, then return to the center and avoid the dice-driven hazards until the next opening.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["boss-oogie-manor", ["boss"], "Destroy the seven dark growths on the manor", "From the cleared chamber, climb and circle the building to locate all seven growths. Strike them directly or use ranged magic, moving away from the larger hazards rather than fighting every normal enemy. Destroying the last one completes the world and awards the Gravity upgrade.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["route-manor-ruins", ["route"], "Search Manor Ruins and the Cemetery", "After the Keyhole, take Pumpkinhead and revisit the ruins’ central hollow for any unopened manor chests. Use the Cemetery route through the spruce-shaped doorway in Moonlight Hill for its four rewards. Glide-dependent pumpkin-mouth chests and the white mark can wait until the next collection sweep.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Halloween Town",
      rows: [
        ["search-halloween-town-guillotine-square", ["search"], "Search Guillotine Square", "Power Up: High Jump onto the shelf inside the pumpkin-shaped building. Elixir: Ring the spider-shaped doorbell three times. Thundara-G: Look beneath the stairs leading up to that house.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-halloween-town-research-lab", ["search"], "Search Research Lab", "Torn Page: Inspect the Doctor’s bookcase across from his desk.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-halloween-town-graveyard", ["search"], "Search Graveyard", "Jack-in-the-Box: Match the Mayor’s ghost sequence, then search the shattered pumpkin.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-halloween-town-bridge", ["search"], "Search Bridge", "Meteor-G: Reach the small shelf above the sewer shortcut into Guillotine Square. Flare-G: Drop onto the little platform directly beneath the bridge. Defense Up: Inspect the small ledge in the Bridge area’s far corner.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-halloween-town-oogies-manor", ["search"], "Search Oogie’s Manor", "Mythril Shard: Use the red mark beneath the manor’s ground-level arch. Final Mix keeps it reachable after the manor falls. Ether: Open the chest outside the manor’s main doorway. If the manor is gone, search its ruins instead. Orichalcum: Open the cage opposite the manor entrance; its unopened treasure relocates to the ruins later. Ether: Check just inside the manor doorway, or search the later ruins for the relocated chest. Mega-Ether: Activate the Evil Playroom crank and reach the higher cage halfway up the manor. Unopened treasure remains available in the ruins.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-oogies-manor", ["puppy"], "Rescue three puppies in Oogie’s Manor", "After using the Evil Playroom crank, reach the midway alcove. In the ruins, inspect the central alcove instead.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
        ["search-halloween-town-cemetery", ["search"], "Search Cemetery", "Scissors-G ⯇: Inspect the side of the stepped mausoleum marked with a cross. Holy-G: Check the left side of the spider-shaped grave marker. Dark Matter: Look behind the tree with the suspended skeleton in the far Cemetery corner.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-cemetery", ["puppy"], "Rescue three puppies in Cemetery", "Search the distant Cemetery corner beside the inscribed grave.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Trinity marks — Halloween Town",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-red-manor-arch", ["trinity", "red"], "Red Trinity under the manor’s arch", "At Oogie’s Manor or its ruins, use the red mark under the entrance arch beside the stream. Final Mix keeps this mark after the manor collapses.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Permanent equipment — keyblades",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-pumpkinhead", ["equipment", "keyblade"], "Earn Pumpkinhead", "Finish the manor battle and seal Halloween Town’s Keyhole to receive the keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — accessories",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["equip-holy-circlet", ["equipment", "accessory"], "Earn Holy Circlet", "Defeat Oogie Boogie in the Torture Chamber and collect the accessory before the manor battle.", {"reference": "https://www.khguides.com/kh/inventory/accessories/"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-gravity-manor", ["spell"], "Gain a level of Gravity from Oogie’s Manor", "Defeat the possessed Oogie’s Manor. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Ansem’s Reports",
      location: "Halloween Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/ansem-reports/"]],
      rows: [
        ["report-07", ["report"], "Collect Ansem’s Report 7", "Defeat Oogie Boogie and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
      ],
    },
  ],
} satisfies RawChapter;
