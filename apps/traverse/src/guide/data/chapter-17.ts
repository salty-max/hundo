import type { RawChapter } from "@hundo/core/types";

export default {
  id: 17,
  title: "The Cups and optional opponents",
  region: "Olympus Coliseum · Neverland · Agrabah · Hollow Bastion",
  teaser: "The Coliseum’s Cups",
  intro: "Clear every Cup mode and the five optional opponents. These are distinct battles and rewards, rather than a single tournament-completion checkbox.",
  sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Boss Phantom", "https://www.khguides.com/kh/combat/bosses/phantom/"], ["KHGuides — Boss Kurt Zisa", "https://www.khguides.com/kh/combat/bosses/kurt-zisa/"], ["KHGuides — Boss Ice Titan", "https://www.khguides.com/kh/combat/bosses/ice-titan/"], ["KHGuides — Boss Sephiroth", "https://www.khguides.com/kh/combat/bosses/sephiroth/"], ["KHGuides — Boss Unknown", "https://www.khguides.com/kh/combat/bosses/unknown/"], ["KHGuides — Reports", "https://www.khguides.com/kh/collectibles/ansem-reports/"], ["KH Wiki — Hades", "https://www.khwiki.com/Hades_Cup"]],
  groups: [
    {
      title: "Solo and timed Cups",
      location: "Olympus Coliseum",
      sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Boss Phantom", "https://www.khguides.com/kh/combat/bosses/phantom/"], ["KHGuides — Boss Kurt Zisa", "https://www.khguides.com/kh/combat/bosses/kurt-zisa/"], ["KHGuides — Boss Ice Titan", "https://www.khguides.com/kh/combat/bosses/ice-titan/"], ["KHGuides — Boss Sephiroth", "https://www.khguides.com/kh/combat/bosses/sephiroth/"], ["KHGuides — Boss Unknown", "https://www.khguides.com/kh/combat/bosses/unknown/"], ["KHGuides — Reports", "https://www.khguides.com/kh/collectibles/ansem-reports/"], ["Kh Wiki — Hades", "https://www.khwiki.com/Hades_Cup"]],
      rows: [
        ["route-cup-modes", ["route"], "Clear each Cup with the party before its solo and timed modes", "Work through each Cup with the party, then Sora alone, then its timed version. Phil, Pegasus and Hercules have three-minute trials; Hades has a twenty-minute trial. Restock and adjust abilities between entries. Each individual mode below has its own reward check.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-phil-solo", ["cup"], "Win the Phil Cup with Sora alone", "Enter the nine-seed Cup without the party. Clear each enemy formation without depending on summons or party recovery. The reward is an extra Combo Plus.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-phil-timed", ["cup"], "Win the Phil Cup’s three-minute trial", "Use short-area magic on crowded rounds and finish the Cup before its three-minute timer expires. Collect the Tech Boost reward.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-pegasus-solo", ["cup"], "Win the Pegasus Cup with Sora alone", "Clear the Cup and its Leon/Yuffie final round as Sora. Defeat one of the pair rather than dividing damage indefinitely. The solo reward is Orichalcum.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-pegasus-timed", ["cup"], "Win the Pegasus Cup’s three-minute trial", "Clear all nine seeds within three minutes, including the paired final match. Collect Dark Matter after the result.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-hercules-solo", ["cup"], "Win the Hercules Cup with Sora alone", "Clear the Cup and remove Hercules’s golden protection by throwing a barrel at him. Attack during his unprotected recovery, then back away before the aura returns. Collect Critical Plus.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-hercules-timed", ["cup"], "Win the Hercules Cup’s three-minute trial", "Clear the full Cup within three minutes. Have a barrel ready for Hercules’s protection cycle rather than wasting attacks on his golden aura. The reward is Gravity Break.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
      ],
    },
    {
      title: "The Hades Cup",
      location: "Olympus Coliseum",
      sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Boss Phantom", "https://www.khguides.com/kh/combat/bosses/phantom/"], ["KHGuides — Boss Kurt Zisa", "https://www.khguides.com/kh/combat/bosses/kurt-zisa/"], ["KHGuides — Boss Ice Titan", "https://www.khguides.com/kh/combat/bosses/ice-titan/"], ["KHGuides — Boss Sephiroth", "https://www.khguides.com/kh/combat/bosses/sephiroth/"], ["KHGuides — Boss Unknown", "https://www.khguides.com/kh/combat/bosses/unknown/"], ["KHGuides — Reports", "https://www.khguides.com/kh/collectibles/ansem-reports/"], ["Kh Wiki — Hades", "https://www.khwiki.com/Hades_Cup"]],
      rows: [
        ["cup-hades-team", ["cup"], "Clear the full Hades Cup with the party", "After sealing Hollow Bastion and clearing the earlier Cups, enter Hades. Progress is retained at the ten-seed milestones. The important rewards arrive at Yuffie, Behemoth, Cerberus, Cloud and Leon, Hades, and Rock Titan; collect each linked equipment, report and spell grant. Finishing Rock Titan gives Trinity Limit.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["route-hades-bosses", ["route"], "Use each Hades Cup boss’s recovery rather than chasing", "Against Yuffie, return her projectiles and close in; against Behemoth climb to the horn. Keep moving during Cerberus’s ground eruption. Separate Cloud and Leon by drawing the mobile Cloud away. Avoid Hades’s flame rotation and attack when his red rage ends. Against Rock Titan, strike a foot until it falls and climb up to the heads.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-hades-solo", ["cup"], "Win the Hades Cup with Sora alone", "Clear the full solo version and take Save the Queen. Keep healing magic available during the long sequence; earlier party-clear checkpoint progress is not a reason to tick this separate mode.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
        ["cup-hades-timed", ["cup"], "Win the Hades Cup’s twenty-minute trial", "Clear the Cup within twenty minutes to receive Save the King. Strong area attacks reduce the ordinary waves; conserve enough recovery for the boss rounds.", {"reference": "https://www.khguides.com/kh/olympus-coliseum/"}],
      ],
    },
    {
      title: "Five optional opponents",
      location: "Olympus Coliseum",
      sources: [["KHGuides — Olympus", "https://www.khguides.com/kh/olympus-coliseum/"], ["KHGuides — Magic", "https://www.khguides.com/kh/combat/magic/"], ["KHGuides — Abilities", "https://www.khguides.com/kh/combat/abilities/"], ["KHGuides — Weapons", "https://www.khguides.com/kh/inventory/weapons/"], ["KHGuides — Accessories", "https://www.khguides.com/kh/inventory/accessories/"], ["KHGuides — Boss Phantom", "https://www.khguides.com/kh/combat/bosses/phantom/"], ["KHGuides — Boss Kurt Zisa", "https://www.khguides.com/kh/combat/bosses/kurt-zisa/"], ["KHGuides — Boss Ice Titan", "https://www.khguides.com/kh/combat/bosses/ice-titan/"], ["KHGuides — Boss Sephiroth", "https://www.khguides.com/kh/combat/bosses/sephiroth/"], ["KHGuides — Boss Unknown", "https://www.khguides.com/kh/combat/bosses/unknown/"], ["KHGuides — Reports", "https://www.khguides.com/kh/collectibles/ansem-reports/"], ["Kh Wiki — Hades", "https://www.khwiki.com/Hades_Cup"]],
      rows: [
        ["boss-phantom", ["boss"], "Defeat Phantom at Neverland’s Clock Tower", "After the first Hollow Bastion story episode, bring Peter Pan and speak to Tinker Bell in the ship’s Cabin to visit the tower. Stop the clock’s hands to delay Doom and renew it as needed. Read Phantom’s exposed core: white takes physical attacks, red Fire, blue Blizzard and yellow Thunder. Attack with the matching damage only. Victory gives the final Stop upgrade and restores ordinary Clock Tower visits.", {"reference": "https://www.khguides.com/kh/combat/bosses/phantom/", "place": "Neverland"}],
        ["boss-kurt-zisa", ["boss"], "Defeat Kurt Zisa in Agrabah’s desert", "After the first Hollow Bastion story episode, speak to the flying carpet in Aladdin’s House. Break the glowing hand orbs during the magic-sealing phase, then attack the exposed head. In the protective barrier phase use magic to destroy the barrier. Dodge the spinning rushes and take the openings between phases. Collect Zantetsuken and report 11.", {"reference": "https://www.khguides.com/kh/combat/bosses/kurt-zisa/", "place": "Agrabah"}],
        ["boss-ice-titan", ["boss"], "Defeat Ice Titan in the Gold Match", "After clearing the Hades Cup, enter the Gold Match. Guard its smaller flying icicles to reflect them at its head, then attack when it collapses. Keep moving over the ice eruptions. Avoid Aerora and Aeroga during the reflection setup: those upgraded barriers make the icicles unblockable. The victory awards Diamond Dust.", {"reference": "https://www.khguides.com/kh/combat/bosses/ice-titan/"}],
        ["boss-sephiroth", ["boss"], "Defeat Sephiroth in the Platinum Match", "Enter the Platinum Match after sealing Hollow Bastion’s Keyhole. Keep recovery ready, watch the long sword’s reach and punish a missed finishing swing. Interrupt the health-and-MP-draining cast if you can reach him; otherwise use a prepared Elixir immediately after it resolves. During the meteor sequence, focus on movement until normal attack openings return. Collect One Winged Angel and report 12.", {"reference": "https://www.khguides.com/kh/combat/bosses/sephiroth/"}],
        ["boss-unknown", ["boss"], "Defeat the Unknown in Hollow Bastion’s Chapel portal", "After entering End of the World and viewing its opening scene, return to Hollow Bastion’s Chapel and inspect the dark portal. Attack after the lightsaber strings and retreat from the spreading energy walls. After the two large energy orbs, cast Gravity as he turns to vapor to stagger him for an opening. If his curse disables the menu, wait for Release and select it; Shock damages Sora. Survive the later projectile patterns and attack during recoveries. The rewards include EXP Necklace and report 13.", {"reference": "https://www.khguides.com/kh/combat/bosses/unknown/", "place": "Hollow Bastion"}],
      ],
    },
    {
      title: "Treasure along the way",
      location: "Olympus Coliseum",
      rows: [
        ["search-olympus-coliseum-gates-later", ["search"], "Search Gates", "Orichalcum: After the Hades victory, inspect the purple vase behind the right-hand gate columns.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
        ["equip-shiva-belt", ["equipment", "accessory"], "Find Shiva Belt in Gates", "Repeat the brazier puzzle with Blizzaga for the right perimeter chest.", {"reference": "https://www.khguides.com/kh/collectibles/treasures/"}],
      ],
    },
    {
      title: "Permanent equipment — keyblades",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-lionheart", ["equipment", "keyblade"], "Earn Lionheart", "Defeat the Cloud-and-Leon pair at seed 20 of the Hades Cup and collect the keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
        ["equip-diamond-dust", ["equipment", "keyblade"], "Earn Diamond Dust", "Win Olympus Coliseum’s Gold Match against Ice Titan and collect this Final Mix keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
        ["equip-one-winged-angel", ["equipment", "keyblade"], "Earn One Winged Angel", "Win the Platinum Match against Sephiroth for this Final Mix keychain.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — staves",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-save-the-queen", ["equipment", "staff"], "Earn Save the Queen", "Clear the Hades Cup’s solo mode and collect Donald’s staff from the result.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — shields",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/weapons/"]],
      rows: [
        ["equip-genji-shield", ["equipment", "shield"], "Earn Genji Shield", "Defeat Yuffie at seed 44 of the Hades Cup and collect the shield after her round.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
        ["equip-save-the-king", ["equipment", "shield"], "Earn Save the King", "Finish the Hades Cup within its twenty-minute trial for Goofy’s shield.", {"reference": "https://www.khguides.com/kh/inventory/weapons/"}],
      ],
    },
    {
      title: "Permanent equipment — accessories",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/inventory/accessories/"]],
      rows: [
        ["equip-exp-necklace", ["equipment", "accessory"], "Earn EXP Necklace", "Defeat the Unknown through Hollow Bastion Chapel’s portal, available after entering End of the World.", {"reference": "https://www.khguides.com/kh/inventory/accessories/", "place": "Hollow Bastion"}],
      ],
    },
    {
      title: "Magic grants",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/magic/"]],
      rows: [
        ["spell-blizzard-hades", ["spell"], "Gain a level of Blizzard from the Hades Cup", "Defeat the Behemoth variant at seed 40 of the Hades Cup. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["spell-thunder-hades", ["spell"], "Gain a level of Thunder from the Hades Cup", "Defeat Cerberus at seed 30 of the Hades Cup. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["spell-gravity-hades", ["spell"], "Gain a level of Gravity from the Hades Cup", "Defeat Hades at seed 10 of his Cup. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/"}],
        ["spell-stop-phantom", ["spell"], "Gain a level of Stop from Phantom", "Defeat Phantom at Neverland’s Clock Tower. Each separate grant raises that magic family by one level, up to its third level.", {"reference": "https://www.khguides.com/kh/combat/magic/", "place": "Neverland"}],
      ],
    },
    {
      title: "Ansem’s Reports",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/collectibles/ansem-reports/"]],
      rows: [
        ["report-08", ["report"], "Collect Ansem’s Report 8", "Defeat Hades and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
        ["report-11", ["report"], "Collect Ansem’s Report 11", "Defeat Kurt Zisa and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/", "place": "Agrabah"}],
        ["report-12", ["report"], "Collect Ansem’s Report 12", "Defeat Sephiroth and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/"}],
        ["report-13", ["report"], "Collect Ansem’s Report 13", "Defeat Unknown and check the report section in Jiminy’s Journal after the reward scene.", {"reference": "https://www.khguides.com/kh/collectibles/ansem-reports/", "place": "Hollow Bastion"}],
      ],
    },
    {
      title: "Event ability grants",
      location: "Olympus Coliseum",
      compact: true,
      sources: [["Source for this collection", "https://www.khguides.com/kh/combat/abilities/"]],
      rows: [
        ["ability-trinity-limit", ["ability"], "Learn Trinity Limit", "Clear the party Hades Cup through Rock Titan.", {"reference": "https://www.khguides.com/kh/combat/abilities/"}],
        ["ability-zantetsuken", ["ability"], "Learn Zantetsuken", "Defeat Kurt Zisa in Agrabah’s desert.", {"reference": "https://www.khguides.com/kh/combat/abilities/", "place": "Agrabah"}],
      ],
    },
  ],
} satisfies RawChapter;
