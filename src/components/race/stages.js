/**
 * The nine-ish legs of the 1890 race, condensed into eight map checkpoints.
 * `x` is the target position in map viewBox units (0..6800) — each marker is
 * snapped onto the trail path at that x when the map mounts.
 */
export const STAGES = [
  {
    id: 1,
    tag: "CHECKPOINT 01",
    name: "SAN DIEGO BEACH",
    x: 250,
    blurb:
      "September 25, 1890. Over 3,800 riders and one pistol shot to start the greatest race in human history.",
    facts: [
      "Opening leg: 15,000 meters down the shoreline",
      "A rider wins it without ever spurring his horse",
      "Steel balls are legal. Everything is legal.",
    ],
  },
  {
    id: 2,
    tag: "CHECKPOINT 02",
    name: "ARIZONA DESERT",
    x: 1150,
    blurb:
      "Sand, heatstroke, and ground the land itself calls holy — the first Devil's Palm swallows the shortcut takers.",
    facts: [
      "The dunes bury the impatient",
      "A cactus lunch beats no lunch",
      "The shortest route was a detour",
    ],
  },
  {
    id: 3,
    tag: "CHECKPOINT 03",
    name: "ROCKY MOUNTAINS",
    x: 2050,
    blurb:
      "A near-vertical wall slick with wet moss. No horse should make it up — most don't.",
    facts: [
      "Thin air thins the field",
      "Ball and hoof find the dry line",
      "Winter is already waiting above",
    ],
  },
  {
    id: 4,
    tag: "CHECKPOINT 04",
    name: "KANSAS CITY",
    x: 2900,
    blurb:
      "Flat land, fast tracks and faster politics. The plains are where deals — and riders — get made.",
    facts: [
      "Pure horsepower, no terrain to hide behind",
      "The President's men start watching",
      "Fresh horses, fresh grudges",
    ],
  },
  {
    id: 5,
    tag: "CHECKPOINT 05",
    name: "THE MISSISSIPPI",
    x: 3750,
    blurb:
      "Half a continent behind, a river a mile wide ahead. Steamboat, ferry or Spin — pick your crossing.",
    facts: [
      "The current does not negotiate",
      "Cargo holds hide more than cargo",
      "Some things wash downstream. Some ride it.",
    ],
  },
  {
    id: 6,
    tag: "CHECKPOINT 06",
    name: "CHICAGO",
    x: 4600,
    blurb:
      "Stockyards, smoke and rail steel. The field is a third of what left San Diego.",
    facts: [
      "First city checkpoint under electric light",
      "The lake wind cuts like a knife",
      "Rail lines tempt the dishonest",
    ],
  },
  {
    id: 7,
    tag: "CHECKPOINT 07",
    name: "PHILADELPHIA",
    x: 5450,
    blurb:
      "The President's backyard. From here to the coast the race belongs to the flag — and to whatever hides behind it.",
    facts: [
      "Government riders on every road",
      "Stay away from doors, mirrors and flags",
      "Being 'untouchable' is not a metaphor here",
    ],
  },
  {
    id: 8,
    tag: "CHECKPOINT 08",
    name: "NEW YORK CITY",
    x: 6480,
    blurb:
      "January 1891. Broadway under snow, one last corner, and a nation holding its breath at the finish line.",
    facts: [
      "Roughly 6,000 km from the first hoofprint",
      "A lucky man crosses first",
      "The real prize never touched the podium",
    ],
  },
];

/** Smooth west→east trail the markers and the rider are pinned to. */
export const TRAIL_D =
  "M250,720 C 550,740 850,690 1150,660 S 1750,560 2050,540 S 2700,600 2900,620 S 3550,720 3750,700 S 4400,570 4600,560 S 5250,620 5450,600 S 6200,600 6480,620";
