import type { RawChapter } from "@hundo/core/types";

export default {
  id: 10,
  title: "Halloween Town and Oogie’s Manor",
  region: "Halloween Town",
  teaser: "Halloween Town",
  intro: "Help the Doctor finish his experiment, chase the stolen heart up Moonlight Hill to Oogie’s Manor, and beat Oogie Boogie and the manor itself.",
  sources: [
    ["The visit, step by step (KHGuides)", "https://www.khguides.com/kh/halloween-town/"],
    ["The visit, and the Final Mix red Trinity under the arch (KH Wiki)", "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Halloween_Town"],
    ["The visit’s treasure and rewards (KH Wiki)", "https://www.khwiki.com/Game:Halloween_Town"],
    ["The town’s places and doors (KH Wiki)", "https://www.khwiki.com/Halloween_Town"],
    ["The visit (Gamer Guides)", "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"],
    ["The puppies, and the Cemetery’s doorway (KH Wiki)", "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/99_Puppies"],
    ["Halloween Town’s chests (KHGuides)", "https://www.khguides.com/kh/collectibles/treasures/"],
    ["The red Trinity (KHGuides)", "https://www.khguides.com/kh/collectibles/trinities/"],
    ["Gravira (KHGuides)", "https://www.khguides.com/kh/combat/magic/"],
    ["Pumpkinhead (KHGuides)", "https://www.khguides.com/kh/inventory/weapons/"],
    ["The Holy Circlet (KHGuides)", "https://www.khguides.com/kh/inventory/accessories/"],
    ["Ansem’s Report 7 (KHGuides)", "https://www.khguides.com/kh/collectibles/ansem-reports/"],
  ],
  groups: [
    {
      title: "The Doctor’s experiment",
      location: "Halloween Town",
      rows: [
        ["route-halloween-town-arrival", ["route"], "Fly to Halloween Town", "Fly on to Halloween Town and walk into Guillotine Square.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["search-halloween-town-guillotine-square", ["search"], "Search Guillotine Square", "High Jump onto the shelf inside the pumpkin-shaped building for a Power Up. Ring the spider doorbell on one of the houses three times for an Elixir, and look under the stairs up to that house for a Thundara-G.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-doctor-heart", ["route"], "Meet the Doctor in his lab", "Go into the Research Lab from Guillotine Square and speak to the Doctor. Clear the Graveyard of Heartless: Sally hands you the Forget-Me-Not. Take it back to the Lab.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["search-halloween-town-research-lab", ["search"], "Search the Research Lab", "The bookcase across from the Doctor holds a Torn Page.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["route-mayor-memory", ["route"], "Help the Mayor in the Boneyard", "Through the casket at the back of the Graveyard, go to the Boneyard and the Mayor. Watch the ghosts come out, then examine their graves in the same order: the big pumpkin breaks open on a chest, and on a cat-shaped doorway behind it.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"}],
        ["search-halloween-town-boneyard", ["search"], "Search the broken pumpkin", "The chest in the broken pumpkin holds the Jack-in-the-Box the Doctor needs: take it back to him.", {"reference": "https://www.khwiki.com/Game:Halloween_Town"}],
      ],
    },
    {
      title: "Moonlight Hill and the manor",
      location: "Halloween Town",
      rows: [
        ["route-halloween-hill", ["route"], "Climb Moonlight Hill to Oogie’s Manor", "When the heart is stolen from the Lab, go back to the Boneyard and through the cat-shaped doorway behind the broken pumpkin, up to Moonlight Hill. Examine the crooked tombstone at the foot of the hill: the hill unfurls into a path out to the Bridge, and on to the manor.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["search-halloween-town-bridge", ["search"], "Search the Bridge", "On the Bridge before the manor, a small ledge above the sewer’s shortcut to Guillotine Square holds a Meteor-G, the little platform just under the bridge a Flare-G, and the small ledge in the far corner a Defense Up.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["trinity-red-manor-arch", ["trinity", "red"], "Red Trinity under the manor’s arch", "Under the manor’s entrance arch, by the stream, a red mark: charge it for a Mythril Shard. In Final Mix it stays usable for the rest of the game.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/Halloween_Town"}],
        ["search-halloween-town-oogies-manor", ["search"], "Search by the manor’s front door", "An Ether waits in the chest outside the manor’s front door, and another just inside it.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["boss-lock-shock-barrel", ["boss"], "Defeat Lock, Shock and Barrel", "Inside, cast Fire on the metal platform to move it, then climb the walkways to the Evil Playroom. Beat them in the order Lock, Shock, then Barrel: each one beaten out of order costs some of the fight’s experience. Use the playroom’s save point afterwards.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
      ],
    },
    {
      title: "Oogie Boogie",
      location: "Halloween Town",
      rows: [
        ["route-manor-crank", ["route"], "Hit the Evil Playroom’s lever", "Strike the lever on the playroom’s wall: it opens the way down to Oogie and the treasure halfway up the manor.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["puppies-oogies-manor", ["puppy"], "Rescue three puppies in the manor", "On the way down, the lever has opened a sealed door on the bridge near the playroom: its alcove holds three puppies. If you miss them now, look in the middle of the manor’s ruins later.", {"reference": "https://www.khwiki.com/Walkthrough:Kingdom_Hearts/99_Puppies", "quantity": 3}],
        ["search-halloween-town-oogies-manor-cages", ["search"], "Search the manor’s cages", "Further down, the cage on top of the jagged wall halfway up, easier to reach now, holds a Mega-Ether. At the bottom, the lever has dropped the cage across from the manor’s front door: it holds an Orichalcum.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"}],
        ["boss-oogie", ["boss"], "Defeat Oogie Boogie", "Go through the green-faced door below the bridge. When the buttons on the floor light up, step on the one lined up with Oogie so his platform brings him within reach, then attack.", {"reference": "https://www.khguides.com/kh/halloween-town/"}],
        ["equip-holy-circlet", ["equipment", "accessory"], "Earn the Holy Circlet from Oogie Boogie", "Beating Oogie Boogie earns the Holy Circlet, an accessory.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"}],
        ["report-07", ["report"], "Take Ansem’s Report 7 from Oogie Boogie", "Beating Oogie Boogie also earns Ansem’s Report 7.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
        ["boss-oogie-manor", ["boss"], "Destroy the manor’s seven dark growths", "Climb and circle the manor to find all seven glowing growths, and strike or cast magic at each, keeping clear of the bigger hazards.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"}],
        ["spell-gravity-manor", ["spell"], "Learn Gravira from the manor", "Destroying the last growth raises Gravity to Gravira.", {"reference": "https://www.gamerguides.com/kingdom-hearts-hd-15-remix/guide/kingdom-hearts-final-mix/walkthrough/halloween-town"}],
        ["equip-pumpkinhead", ["equipment", "keyblade"], "Earn Pumpkinhead", "Seal the Keyhole where the manor stood: it earns Pumpkinhead, a Keyblade.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "The ruins and the Cemetery",
      location: "Halloween Town",
      rows: [
        ["route-manor-ruins", ["route"], "Search the ruins and open the Cemetery", "Look over the manor’s ruins for anything you missed inside. With the manor beaten, the spruce-shaped door on Moonlight Hill, beside the platform that Fire lights as a shortcut to the Graveyard, opens into the Cemetery, a different place from the Graveyard.", {"reference": "https://www.khwiki.com/Halloween_Town"}],
        ["search-halloween-town-cemetery", ["search"], "Search the Cemetery", "To the right of the stepped mausoleum with the cross, a chest holds a Scissors-G; on the left of the spider-shaped grave marker, a Holy-G; and behind the tree with the hanging skeleton, in the far corner, a Dark Matter.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["puppies-cemetery", ["puppy"], "Rescue three puppies in the Cemetery", "In the Cemetery’s far corner, beside the grave with an inscription: three puppies.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/", "quantity": 3}],
      ],
    },
  ],
} satisfies RawChapter;
