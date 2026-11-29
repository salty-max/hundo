import type { RawChapter } from "@hundo/core/types";

export default {
  id: 7,
  title: "Agrabah and the Cave of Wonders",
  region: "Agrabah",
  teaser: "Agrabah",
  intro: "Free the carpet, unlock the market’s upper routes and explore the Cave’s flooded chambers before finishing the palace story.",
  sources: [["KHGuides — Agrabah", "https://www.khguides.com/kh/agrabah/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Traverse", "https://www.khguides.com/kh/traverse-town/"], ["KHGuides — Wood", "https://www.khguides.com/kh/hundred-acre-wood/"], ["KHGuides — Synthesis", "https://www.khguides.com/kh/inventory/synthesis/"]],
  groups: [
    {
      title: "The market locks",
      location: "Agrabah",
      sources: [["KHGuides — Agrabah", "https://www.khguides.com/kh/agrabah/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Traverse", "https://www.khguides.com/kh/traverse-town/"], ["KHGuides — Wood", "https://www.khguides.com/kh/hundred-acre-wood/"], ["KHGuides — Synthesis", "https://www.khguides.com/kh/inventory/synthesis/"]],
      rows: [
        ["route-agrabah-carpet", ["route"], "Free the carpet and find Aladdin in the desert", "Use Storage as your first save point. Climb the Main Street pole into Aladdin’s house and move the dresser trapping the carpet. Meet Jasmine in the Alley, then follow the carpet from the Desert to Aladdin’s enemy encounter. Return through the rooftops when the ground-level streets are blocked.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["route-agrabah-locks", ["route"], "Release the Alley, house and Bazaar locks", "Inspect the lock on the Alley’s high ledge, move Aladdin’s rear dresser to expose the house lock, and cross Main Street’s awnings to the upper Bazaar passage for the third. Return to the house, save, then use the upper Palace Gates route.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["boss-pot-centipede", ["boss"], "Defeat Pot Centipede at the Palace Gates", "Attack the head or tail until the chain breaks, then clear loose Pot Spiders. Back away while the head’s antennae glow and circle around its sweep. Watch which street the pieces move into before pursuing them.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["boss-cave-guardian", ["boss"], "Defeat the Cave of Wonders’ guardian", "Return to the Desert. Dodge the eye beams and use the lowered nose to climb onto the guardian’s face. Attack the eyes, retreating or rolling aside if you fall. Defeat it to enter the Cave.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
      ],
    },
    {
      title: "The flooded chambers and Lamp Chamber",
      location: "Agrabah",
      sources: [["KHGuides — Agrabah", "https://www.khguides.com/kh/agrabah/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Traverse", "https://www.khguides.com/kh/traverse-town/"], ["KHGuides — Wood", "https://www.khguides.com/kh/hundred-acre-wood/"], ["KHGuides — Synthesis", "https://www.khguides.com/kh/inventory/synthesis/"]],
      rows: [
        ["route-cave-column", ["route"], "Explore the lower Cave and break its support column", "Drop from the entrance into the lower waterways. Follow Relic Chamber, Dark Chamber and Silent Chamber toward Hidden Room. Use Aladdin and Abu for distant statues, collect the Torn Page from the waterfall route, and break the exposed support column to open the upper Lamp Chamber route.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["boss-jafar", ["boss"], "Defeat Jafar above the Treasure Room", "Save in Treasure Room before entering. Use the raised platforms to reach Jafar as he circles, move sideways out of the staff beam and keep Genie in view. Finish the fight to receive the next Blizzard upgrade.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["boss-jafar-genie", ["boss"], "Attack Iago’s lamp to defeat Jafar’s second form", "Drop into the lower chamber when ready. Lock onto the lamp Iago carries and attack it when the moving platforms let you get close. Avoid the thrown rocks and do not waste spells on the lamp itself. Finish the carpet escape after the victory.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["route-agrabah-clear", ["route"], "Seal Agrabah and learn Green Trinity", "Finish the palace return and collect Three Wishes and Genie. Green Trinity now opens the synthesis workshop in Traverse Town. Visit it before continuing, and switch Aladdin out whenever a Trinity requires both Donald and Goofy.", {"reference": "https://www.khguides.com/kh/agrabah/"}],
        ["route-workshop-open", ["route"], "Open the Item Workshop and make an initial recipe", "Return to Traverse Town, use the Accessory Shop’s green mark and climb the lowered ladder. Speak to the Moogles and synthesize an affordable recipe with your available materials. Unique recipes unlock later recipe lists; making the same item repeatedly does not replace that requirement.", {"reference": "https://www.khguides.com/kh/inventory/synthesis/"}],
      ],
    },
    {
      title: "Traverse Town’s treasure",
      location: "Traverse Town",
      rows: [
        ["search-traverse-town-item-workshop", ["search"], "Search Item Workshop", "Postcard: Read the notice posted inside the Item Workshop. Mythril Shard: Open the other chest on the workshop’s rear table.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-item-workshop", ["puppy"], "Rescue three puppies in Item Workshop", "Open the puppy chest on the workshop’s rear table.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Agrabah",
      rows: [
        ["search-agrabah-plaza", ["search"], "Search Plaza", "Mega-Potion: Inspect the Plaza’s ground-level corner beside Storage. Mega-Ether: Climb onto the platform joined to the brown-orange market canopy. Cottage: Take the upper exit from Aladdin’s house onto the ledge near the Desert route.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-storage-room", ["search"], "Search Storage Room", "Mega-Potion: Break the Storage crates and inspect the wall behind them. AP Up: After Green Trinity is learned, activate Storage’s mark beside the shelves.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-main-street", ["search"], "Search Main Street", "Mega-Ether: Open the Main Street ledge chest beside the Bazaar passage. Dark Matter: Use the Plaza’s upper passage to reach the roof ledge above the Alley exit.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-alley", ["search"], "Search Alley", "Mega-Potion: Inspect the Alley corner ledge opposite the Plaza entrance.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-aladdins-house", ["search"], "Search Aladdin’s House", "Megalixir: Open the chest closest to Aladdin’s save point. Scissors-G ⯈: Inspect the chest on the central step inside Aladdin’s house.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-bazaar", ["search"], "Search Bazaar", "Thundara-G: Cross the Bazaar’s wooden canopies to the far ledge.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-fire-ring", ["equipment", "accessory"], "Find Fire Ring in Bazaar", "Continue across the canopies and climb the boxes to the highest Bazaar corner.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-protera-chain", ["equipment", "accessory"], "Find Protera Chain in Palace Gates", "Jump from the upper Main Street doorway onto the storefront ledge.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-entrance", ["search"], "Search Cave of Wonders: Entrance", "Mega-Ether: Inspect the raised inner-wall platform beside the Cave’s Hall doorway.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-hall", ["search"], "Search Cave of Wonders: Hall", "Elixir: Reach the Hall platform bearing the water-spouting statues. Mythril Shard: Inspect the Hall alcove beside the Bottomless Hall doorway.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-bottomless-hall", ["search"], "Search Cave of Wonders: Bottomless Hall", "Cottage: In Bottomless Hall, reach the stone platform bearing water-spouting statues opposite the passage leading into Treasure Room. Open its Cottage chest. Mega-Potion: Take the Hall’s alternate passage onto the ledge across the chasm.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-silent-chamber", ["search"], "Search Cave of Wonders: Silent Chamber", "Thundara-G: Activate the Silent Chamber’s blue mark.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-dark-chamber", ["search"], "Search Cave of Wonders: Dark Chamber", "Cottage: Jump from the Dark Chamber save-point area to its small corner platform. Meteor-G: Ask Abu to open the Relic Chamber route and follow it to the wall-side platform. Protera Chain (a second copy): Use Abu to open the Relic Chamber passage, enter Dark Chamber by that route and climb the waterfall. Use Abu again at the upper platform to reach this Protera Chain. Torn Page: Swim up the Relic Chamber waterfall onto Dark Chamber’s central platform.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-relic-chamber", ["search"], "Search Cave of Wonders: Relic Chamber", "Mythril: Push the block from Bottomless Hall to reach Relic Chamber’s corner platform.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-thunder-ring", ["equipment", "accessory"], "Find Thunder Ring in Cave of Wonders: Relic Chamber", "Swim around the Relic Chamber and climb the short steps to its corner chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["search-agrabah-cave-of-wonders-treasure-room", ["search"], "Search Cave of Wonders: Treasure Room", "Defense Up: Reach the chest above the Treasure Room fireplace. Mythril Shard: Jump from the fireplace ledge onto the treasure mound. Thundaga-G: Have Abu activate the jewel and reach the outer treasure mound.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-cave-of-wonders-treasure-room", ["puppy"], "Rescue three puppies in Cave of Wonders: Treasure Room", "Climb the gold pile to the ledge beside the Bottomless Hall exit.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
    {
      title: "Trinity marks — Agrabah",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-blue-bazaar", ["trinity", "blue"], "Blue Trinity in the Bazaar", "Use the central ground-level blue mark in Agrabah’s Bazaar.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-blue-silent-chamber", ["trinity", "blue"], "Blue Trinity in the Silent Chamber", "At Silent Chamber, stand on the central stone landing below the Hall route and use the blue mark.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-red-treasure-room", ["trinity", "red"], "Red Trinity in the Treasure Room", "In Agrabah’s Treasure Room, charge the marked statue opposite the save point.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
        ["trinity-green-storage-room", ["trinity", "green"], "Green Trinity in the Storage Room", "Use the green mark at the shelves opposite Agrabah’s Storage Room save point.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Trinity marks — Traverse Town",
      location: "Traverse Town",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/trinities/"]],
      rows: [
        ["trinity-green-accessory-shop", ["trinity", "green"], "Green Trinity in the Accessory Shop", "In the Accessory Shop, stand at the central floor mark and lower the workshop ladder.", {"reference": "https://www.khguides.com/kh/collectibles/trinities/"}],
      ],
    },
    {
      title: "Permanent equipment — keyblades",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-three-wishes", ["equipment", "keyblade"], "Earn Three Wishes", "Finish the Jafar encounters and the Keyhole scene in Agrabah, then check the new keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — accessories",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["equip-ray-of-light", ["equipment", "accessory"], "Earn Ray of Light", "Defeat Pot Centipede in Agrabah’s story and collect the accessory.", {"reference": "https://www.khguides.com/kh/inventory/accessories/"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-fire-genie", ["spell"], "Gain a level of Fire from Genie Jafar", "Defeat Genie Jafar in Agrabah. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["spell-blizzard-jafar", ["spell"], "Gain a level of Blizzard from Jafar", "Defeat Jafar’s first form in the Lamp Chamber. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
      ],
    },
    {
      title: "Summons",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/summons/"]],
      rows: [
        ["summon-genie", ["summon"], "Restore Genie", "Finish Agrabah’s story and receive Genie’s help.", {"reference": "https://www.khguides.com/kh/combat/summons/"}],
      ],
    },
    {
      title: "Ansem’s Reports",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/ansem-reports/"]],
      rows: [
        ["report-01", ["report"], "Collect Ansem’s Report 1", "Defeat Genie Jafar and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
      ],
    },
    {
      title: "Postcard mailing rewards",
      location: "Agrabah",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/side-quests/postcards/"]],
      rows: [
        ["postcard-mail-09", ["postcard"], "Mail postcard 9 — AP Up", "Use the red mailbox beside Traverse Town’s Accessory Shop once you have sent 8 cards and still hold another. Mailing number 9 awards AP Up; any postcard can fill this position.", {"reference": "https://www.khguides.com/kh/side-quests/postcards/", "place": "Traverse Town"}],
      ],
    },
  ],
} satisfies RawChapter;
