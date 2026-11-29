import type { Questlines } from "@hundo/core/types";

/** Multi-part tasks across the route, each a chain of rows that already exist, in route order. */
export const questlines: Questlines = {
  "tab": "Quests",
  "title": "Side stories and town errands",
  "intro": "Each multi-part task in order, as far as you’ve revealed. Ticking a step here ticks it in the guide.",
  "cover": [
    "quest"
  ],
  "lines": [
    {
      "id": "town-residents",
      "name": "Town residents",
      "steps": [
        "route-yuffie-hotel",
        "route-aerith-gift",
        "route-leon-waterway",
        "route-kairi-waterway"
      ]
    },
    {
      "id": "merlin-and-the-fairy-godmother",
      "name": "Merlin and the Fairy Godmother",
      "steps": [
        "route-old-book",
        "summon-simba",
        "summon-mushu"
      ]
    },
    {
      "id": "alices-evidence",
      "name": "Alice’s evidence",
      "steps": [
        "route-evidence-footprints",
        "route-evidence-antennae",
        "route-evidence-stench",
        "route-evidence-claw-marks"
      ]
    },
    {
      "id": "coliseum-tournaments",
      "name": "Coliseum tournaments",
      "steps": [
        "route-phil-training",
        "route-coliseum-pass",
        "route-cloud-preliminary",
        "boss-cerberus-first",
        "ability-sonic-blade",
        "cup-phil-team",
        "cup-pegasus-team",
        "cup-hercules-team",
        "cup-phil-solo",
        "cup-phil-timed",
        "cup-pegasus-solo",
        "cup-pegasus-timed",
        "cup-hercules-solo",
        "cup-hercules-timed",
        "cup-hades-team",
        "cup-hades-solo",
        "cup-hades-timed"
      ]
    },
    {
      "id": "jane-and-the-gorillas",
      "name": "Jane and the gorillas",
      "steps": [
        "route-projector-slides",
        "route-gorilla-rescues",
        "route-save-jane"
      ]
    },
    {
      "id": "pinocchio-and-geppetto",
      "name": "Pinocchio and Geppetto",
      "steps": [
        "route-pinocchio-shop",
        "route-geppetto-monstro",
        "route-geppetto-house"
      ]
    },
    {
      "id": "agrabahs-passages",
      "name": "Agrabah’s passages",
      "steps": [
        "route-agrabah-locks",
        "route-cave-column"
      ]
    },
    {
      "id": "the-heart-experiment",
      "name": "The heart experiment",
      "steps": [
        "route-doctor-heart",
        "route-mayor-memory"
      ]
    },
    {
      "id": "restoring-the-old-book",
      "name": "Restoring the old book",
      "steps": [
        "quest-pooh-hunny",
        "quest-pooh-garden",
        "quest-pooh-swing",
        "quest-pooh-bouncing",
        "quest-pooh-muddy",
        "route-pooh-records"
      ]
    },
    {
      "id": "the-castle-emblems",
      "name": "The castle emblems",
      "steps": [
        "route-emblem-pots",
        "route-emblem-fire",
        "trinity-red-entrance-hall-statue",
        "route-emblem-push"
      ]
    },
    {
      "id": "the-castles-residents",
      "name": "The castle’s residents",
      "steps": [
        "route-belle",
        "route-aerith-reports",
        "route-princess-conversations"
      ]
    },
    {
      "id": "pongo-and-perdita",
      "name": "Pongo and Perdita",
      "steps": [
        "route-puppy-reward-12",
        "route-puppy-reward-21",
        "route-puppy-reward-30",
        "route-puppy-reward-42",
        "route-puppy-reward-51",
        "route-puppy-reward-60",
        "route-dalmatian-house",
        "route-puppy-reward-72",
        "route-puppy-reward-81",
        "ability-tech-boost",
        "route-puppy-reward-99"
      ]
    }
  ]
};
