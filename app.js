const AFFILIATE_TAG = "heritagelawof-20";
const SAVED_SETUP_KEY = "string-counter-saved-setup";

const questions = [
  {
    id: "instrument",
    title: "What are you stringing?",
    choices: [
      {
        value: "acoustic",
        label: "Acoustic guitar",
        copy: "Regular 6-string acoustics: dreadnoughts, OMs, jumbos, parlor guitars, and singer-songwriter workhorses.",
        tags: ["instrument-acoustic"]
      },
      {
        value: "electric",
        label: "Electric 6-string",
        copy: "Strats, Teles, Les Pauls, SGs, hollowbodies, and similar guitars.",
        tags: ["instrument-electric"]
      },
      {
        value: "bass",
        label: "Bass guitar",
        copy: "Four, five, short-scale, long-scale, roundwound, and flatwound bass sets.",
        tags: ["instrument-bass"]
      },
      {
        value: "classical",
        label: "Classical / nylon",
        copy: "Classical, flamenco, nylon crossover, and tie-end nylon sets.",
        tags: ["instrument-classical"]
      },
      {
        value: "twelve",
        label: "Acoustic 12-string",
        copy: "Big shimmer, paired courses, and lighter gauges that keep the guitar playable.",
        tags: ["instrument-twelve"]
      },
      {
        value: "extended",
        label: "Electric 7/8-string",
        copy: "Extended range guitars, modern low tunings, and heavier sets.",
        tags: ["instrument-extended"]
      },
      {
        value: "baritone",
        label: "Baritone guitar",
        copy: "Longer scale electric or acoustic baritone guitars tuned lower than standard.",
        tags: ["instrument-baritone"]
      },
      {
        value: "resonator",
        label: "Resonator / slide",
        copy: "Round-neck, square-neck, dobro-style, lap slide, and open tuning setups.",
        tags: ["instrument-resonator"]
      }
    ]
  },
  {
    id: "style",
    title: "What should the strings help with most?",
    choices: [
      {
        value: "everyday",
        label: "All-around practice",
        copy: "A dependable set for songs, lessons, jams, and mixed styles.",
        tags: ["style-everyday", "tone-balanced"]
      },
      {
        value: "beginner",
        label: "Easier learning / sore fingers",
        copy: "Less finger fight while you build hand strength.",
        tags: ["style-beginner", "feel-light"]
      },
      {
        value: "gigging",
        label: "Frequent playing / fewer changes",
        copy: "A longer-lasting direction for live sets, church, practice hours, or heavy use.",
        tags: ["style-gigging", "life-long"]
      },
      {
        value: "recording",
        label: "Clean recording or clear parts",
        copy: "Controlled noise, clean tuning, and a polished note attack.",
        tags: ["style-recording", "tone-balanced"]
      },
      {
        value: "heavy",
        label: "Rock, metal, or hard picking",
        copy: "More low-end control for riffs, heavier attack, or lower tunings.",
        tags: ["style-heavy", "setup-low", "feel-firm"]
      },
      {
        value: "fingerstyle",
        label: "Fingerstyle or note detail",
        copy: "Responsive touch, balanced overtones, and clean note separation.",
        tags: ["style-fingerstyle", "tone-balanced"]
      },
      {
        value: "jazz",
        label: "Jazz / vintage warmth",
        copy: "Rounder attack, smoother feel, and less bright edge.",
        tags: ["style-jazz", "tone-warm", "feel-smooth"]
      },
      {
        value: "slide",
        label: "Slide or open tuning",
        copy: "Firmer tension, strong sustain, and cleaner slide notes.",
        tags: ["style-slide", "setup-open", "feel-firm"]
      }
    ]
  },
  {
    id: "setup",
    title: "What tuning or setup is closest?",
    getChoices: (answers) => setupChoices[answers.instrument] || setupChoices.electric
  },
  {
    id: "feel",
    title: "What feel do you want?",
    choices: [
      {
        value: "light",
        label: "Soft and easy",
        copy: "Bends and fretting should feel relaxed.",
        tags: ["feel-light"]
      },
      {
        value: "balanced",
        label: "Balanced tension / Not sure",
        copy: "Not too floppy, not too stiff; the safest feel if you do not have a preference.",
        tags: ["feel-balanced"]
      },
      {
        value: "firm",
        label: "Firm and punchy",
        copy: "More resistance, projection, and control under a heavier hand.",
        tags: ["feel-firm"]
      },
      {
        value: "smooth",
        label: "Smooth under hand",
        copy: "Less squeak, a softer attack, or a flatter feel.",
        tags: ["feel-smooth", "tone-warm"]
      }
    ]
  },
  {
    id: "voice",
    title: "What sound do you want?",
    choices: [
      {
        value: "balanced",
        label: "Balanced / Not sure",
        copy: "A familiar middle ground when you do not need a special tone.",
        tags: ["tone-balanced"]
      },
      {
        value: "bright",
        label: "Bright and clear attack",
        copy: "More snap, shimmer, presence, or attack.",
        tags: ["tone-bright"]
      },
      {
        value: "warm",
        label: "Warm and rounded voice",
        copy: "A smoother top end and a woodier or older-school voice.",
        tags: ["tone-warm"]
      },
      {
        value: "longLife",
        label: "Fresh longer / less string noise",
        copy: "You want strings that stay usable longer or feel a little smoother.",
        tags: ["life-long"]
      },
      {
        value: "vintage",
        label: "Vintage and smooth feel",
        copy: "Less bite, less finger noise, and a softer note edge.",
        tags: ["tone-vintage", "tone-warm", "feel-smooth"]
      }
    ]
  },
  {
    id: "buying",
    title: "What matters at checkout?",
    choices: [
      {
        value: "value",
        label: "Best value / Not sure",
        copy: "A reliable, easy-to-replace set matters more than boutique feel.",
        tags: ["buy-value", "value"]
      },
      {
        value: "uncoated",
        label: "Classic uncoated feel",
        copy: "You like the normal fresh-string feel and do not mind changing strings sooner.",
        tags: ["buy-uncoated"]
      },
      {
        value: "coated",
        label: "Coated / longer life",
        copy: "You would rather change strings less often, even if the feel and price are different.",
        tags: ["buy-coated", "life-long"]
      },
      {
        value: "durable",
        label: "Durability / fewer breaks",
        copy: "You play hard, bend a lot, gig, or have had strings break earlier than expected.",
        tags: ["buy-durable", "life-long"]
      }
    ]
  }
];

const setupChoices = {
  electric: [
    {
      value: "standard",
      label: "Standard or half-step down / Not sure",
      copy: "E standard, Eb, or the safest normal electric-guitar baseline.",
      tags: ["setup-standard"]
    },
    {
      value: "drop",
      label: "Drop D / occasional alternate tuning",
      copy: "Mostly normal guitar, but the low string needs a little more control.",
      tags: ["setup-drop", "feel-balanced"]
    },
    {
      value: "down",
      label: "Whole step down",
      copy: "Lower tuning that usually needs more body than a very light set.",
      tags: ["setup-down", "feel-firm"]
    },
    {
      value: "low",
      label: "Very low tuning",
      copy: "Modern heavy tunings where the wound strings need real support.",
      tags: ["setup-low", "feel-firm"]
    }
  ],
  extended: [
    {
      value: "sevenStandard",
      label: "7-string standard or Drop A / Not sure",
      copy: "The common 7-string lane and safest extended-range starting point.",
      tags: ["setup-7", "setup-standard", "setup-low"]
    },
    {
      value: "sevenHeavy",
      label: "7-string lower than A",
      copy: "Heavier bottom strings for low riffs and tighter tracking.",
      tags: ["setup-7", "setup-low", "feel-firm"]
    },
    {
      value: "eightStandard",
      label: "8-string standard",
      copy: "F# or E on the bottom, with enough gauge to stay controlled.",
      tags: ["setup-8", "setup-low", "feel-firm"]
    },
    {
      value: "custom",
      label: "Balanced tension custom set",
      copy: "You care about even tension across a modern extended-range setup.",
      tags: ["setup-custom", "tone-balanced"]
    }
  ],
  acoustic: [
    {
      value: "standard",
      label: "Standard tuning / Not sure",
      copy: "The normal 6-string steel-string acoustic baseline.",
      tags: ["setup-standard"]
    },
    {
      value: "open",
      label: "DADGAD or open tunings",
      copy: "Fingerstyle, drones, and alternate-tuning color.",
      tags: ["setup-open", "style-fingerstyle"]
    },
    {
      value: "down",
      label: "Down-tuned acoustic",
      copy: "Lower pitch, heavier strumming, or more tension for acoustic rhythm.",
      tags: ["setup-down", "feel-firm"]
    },
    {
      value: "bluegrass",
      label: "Bluegrass or flatpicking",
      copy: "More volume, headroom, and pick response.",
      tags: ["setup-bluegrass", "feel-firm", "tone-bright"]
    }
  ],
  twelve: [
    {
      value: "standard",
      label: "Standard 12-string / Not sure",
      copy: "Big shimmer without going overly heavy.",
      tags: ["setup-12", "setup-standard"]
    },
    {
      value: "easy",
      label: "Easier tension",
      copy: "Keep the paired courses friendlier under the fingers.",
      tags: ["setup-12", "feel-light"]
    },
    {
      value: "coated",
      label: "Longer string life",
      copy: "More strings means more work, so lifespan matters.",
      tags: ["setup-12", "life-long"]
    },
    {
      value: "bright",
      label: "Maximum shimmer",
      copy: "A clearer, more chiming 12-string voice.",
      tags: ["setup-12", "tone-bright"]
    }
  ],
  classical: [
    {
      value: "normal",
      label: "Normal classical tension / Not sure",
      copy: "The safe center for most nylon guitars.",
      tags: ["setup-standard", "nylon", "feel-balanced"]
    },
    {
      value: "light",
      label: "Older or lightly built guitar",
      copy: "A gentler touch and lower stress on the instrument.",
      tags: ["setup-old", "nylon", "feel-light"]
    },
    {
      value: "projection",
      label: "More projection",
      copy: "A firmer feel with a louder, clearer attack.",
      tags: ["nylon", "feel-firm", "tone-bright"]
    },
    {
      value: "flamenco",
      label: "Flamenco snap",
      copy: "Quick response, brightness, and percussive attack.",
      tags: ["setup-flamenco", "tone-bright", "feel-light"]
    }
  ],
  bass: [
    {
      value: "fourLong",
      label: "4-string long scale / Not sure",
      copy: "The most common full-size bass setup and safest default.",
      tags: ["setup-4bass", "setup-standard"]
    },
    {
      value: "five",
      label: "5-string with low B",
      copy: "A full five-string set with a controlled low string.",
      tags: ["setup-5bass", "setup-low"]
    },
    {
      value: "short",
      label: "Short scale",
      copy: "Smaller basses with shorter speaking length.",
      tags: ["setup-short", "feel-light"]
    },
    {
      value: "drop",
      label: "Drop tuning or hard attack",
      copy: "More string support for lower notes or an aggressive right hand.",
      tags: ["setup-drop", "setup-low", "feel-firm"]
    }
  ],
  baritone: [
    {
      value: "bStandard",
      label: "B standard / Not sure",
      copy: "The classic long-scale baritone zone and safest starting point.",
      tags: ["setup-baritone-b", "setup-standard"]
    },
    {
      value: "aLower",
      label: "A standard or lower",
      copy: "More low-string support for the deep stuff.",
      tags: ["setup-low", "feel-firm"]
    },
    {
      value: "acousticBaritone",
      label: "Acoustic baritone",
      copy: "Bronze strings for a lower acoustic voice.",
      tags: ["setup-acoustic-baritone", "tone-warm"]
    },
    {
      value: "balancedBaritone",
      label: "Balanced baritone feel",
      copy: "Enough gauge for low tuning without feeling like cables.",
      tags: ["feel-balanced", "tone-balanced"]
    }
  ],
  resonator: [
    {
      value: "round",
      label: "Round-neck slide / Not sure",
      copy: "Open tunings, blues, and the safer resonator starting point.",
      tags: ["setup-open", "style-slide"]
    },
    {
      value: "square",
      label: "Square-neck lap style",
      copy: "Higher action, heavier touch, and strong slide tension.",
      tags: ["setup-square", "style-slide", "feel-firm"]
    },
    {
      value: "fingerstyle",
      label: "Fingerstyle blues",
      copy: "Warmth and clarity for mixed fretted and slide lines.",
      tags: ["style-fingerstyle", "tone-warm"]
    },
    {
      value: "coated",
      label: "Coated resonator set",
      copy: "A longer-life option for a guitar that sees a lot of open tuning work.",
      tags: ["life-long", "style-slide"]
    }
  ]
};

const products = [
  {
    id: "exl110",
    instruments: ["electric"],
    brand: "D'Addario",
    name: "D'Addario EXL110 XL Nickel Wound",
    gauge: "10-46 Regular Light",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL110 XL Nickel Wound 10-46 Regular Light Electric Guitar Strings",
    tags: ["style-everyday", "style-recording", "setup-standard", "setup-drop", "feel-balanced", "tone-balanced", "tone-bright", "value"],
    base: 11,
    blurb: "A safe middle for electric guitar: familiar tension, clear attack, and easy replacement availability."
  },
  {
    id: "regular-slinky",
    instruments: ["electric"],
    brand: "Ernie Ball",
    name: "Ernie Ball Regular Slinky",
    gauge: "10-46",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Regular Slinky 10-46 Electric Guitar Strings",
    tags: ["style-everyday", "setup-standard", "setup-drop", "feel-balanced", "tone-balanced", "tone-bright", "value"],
    base: 10,
    blurb: "The classic 10s choice when you want a familiar electric feel with a bright, balanced voice."
  },
  {
    id: "super-slinky",
    instruments: ["electric"],
    brand: "Ernie Ball",
    name: "Ernie Ball Super Slinky",
    gauge: "9-42",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Super Slinky 9-42 Electric Guitar Strings",
    tags: ["style-beginner", "style-everyday", "setup-standard", "feel-light", "tone-bright", "value"],
    base: 8,
    blurb: "A lighter electric set for easier bends, softer fretting, and a more relaxed first string change."
  },
  {
    id: "skinny-top-heavy-bottom",
    instruments: ["electric"],
    brand: "Ernie Ball",
    name: "Ernie Ball Skinny Top Heavy Bottom Slinky",
    gauge: "10-52",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Skinny Top Heavy Bottom Slinky 10-52 Electric Guitar Strings",
    tags: ["style-heavy", "setup-drop", "setup-down", "setup-low", "feel-firm", "tone-bright", "value"],
    base: 9,
    blurb: "Keeps the plain strings bendable while adding more low-string control for drop tunings."
  },
  {
    id: "exl140",
    instruments: ["electric"],
    brand: "D'Addario",
    name: "D'Addario EXL140 Light Top Heavy Bottom",
    gauge: "10-52",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL140 Light Top Heavy Bottom 10-52 Electric Guitar Strings",
    tags: ["style-heavy", "setup-drop", "setup-down", "setup-low", "feel-firm", "tone-balanced", "value"],
    base: 8,
    blurb: "A hybrid electric set that tightens the low strings without making the top strings feel oversized."
  },
  {
    id: "nyxl1046",
    instruments: ["electric"],
    brand: "D'Addario",
    name: "D'Addario NYXL1046",
    gauge: "10-46",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario NYXL1046 Nickel Wound 10-46 Electric Guitar Strings",
    tags: ["style-gigging", "style-recording", "setup-standard", "setup-drop", "feel-balanced", "tone-balanced", "life-long", "premium"],
    base: 9,
    blurb: "A pro-leaning 10-46 set for players who want the standard feel with better stability and durability."
  },
  {
    id: "elixir-optiweb-electric",
    instruments: ["electric"],
    brand: "Elixir",
    name: "Elixir Optiweb Nickel Plated Steel",
    gauge: "10-46",
    material: "Coated nickel-plated steel roundwound",
    search: "Elixir Optiweb Nickel Plated Steel 10-46 Electric Guitar Strings",
    tags: ["style-gigging", "style-recording", "setup-standard", "feel-balanced", "feel-smooth", "tone-balanced", "life-long", "coated", "premium"],
    base: 8,
    blurb: "A coated electric set for longer fresh-string life without moving far from a normal electric feel."
  },
  {
    id: "ernie-pure-nickel",
    instruments: ["electric"],
    brand: "Ernie Ball",
    name: "Ernie Ball Classic Rock N Roll Pure Nickel",
    gauge: "10-46",
    material: "Pure nickel wrap roundwound",
    search: "Ernie Ball Classic Rock N Roll Pure Nickel 10-46 Electric Guitar Strings",
    tags: ["style-jazz", "style-everyday", "setup-standard", "feel-balanced", "tone-warm", "tone-vintage", "value"],
    base: 7,
    blurb: "A warmer electric set for older-school blues, rock, and rounded clean tones."
  },
  {
    id: "chromes-electric",
    instruments: ["electric"],
    brand: "D'Addario",
    name: "D'Addario ECG24 XL Chromes",
    gauge: "11-50",
    material: "Flatwound stainless steel",
    search: "D'Addario ECG24 XL Chromes Flat Wound 11-50 Electric Guitar Strings",
    tags: ["style-jazz", "style-recording", "setup-standard", "feel-firm", "feel-smooth", "tone-warm", "tone-vintage", "flatwound", "premium"],
    base: 7,
    blurb: "A smooth flatwound option for jazz, reduced finger noise, and a rounder electric voice."
  },
  {
    id: "cobalt-regular",
    instruments: ["electric"],
    brand: "Ernie Ball",
    name: "Ernie Ball Regular Slinky Cobalt",
    gauge: "10-46",
    material: "Cobalt alloy roundwound",
    search: "Ernie Ball Regular Slinky Cobalt 10-46 Electric Guitar Strings",
    tags: ["style-heavy", "style-recording", "setup-standard", "feel-balanced", "tone-bright", "premium"],
    base: 6,
    blurb: "A brighter, punchier electric option when pickup response and attack matter."
  },
  {
    id: "stringjoy-7-1064",
    instruments: ["extended"],
    brand: "Stringjoy",
    name: "Stringjoy Signatures 7-String Heavy Bottom",
    gauge: "10-64",
    material: "Nickel-wound roundwound",
    search: "Stringjoy Signatures 10-64 7-String Heavy Bottom Nickel Wound Electric Guitar Strings",
    tags: ["style-heavy", "setup-7", "setup-low", "setup-custom", "feel-balanced", "tone-balanced", "premium"],
    base: 10,
    blurb: "A balanced 7-string set with a stronger low string and normal-feeling top strings."
  },
  {
    id: "ernie-7-1062",
    instruments: ["extended"],
    brand: "Ernie Ball",
    name: "Ernie Ball Skinny Top Heavy Bottom 7-String Slinky",
    gauge: "10-62",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Skinny Top Heavy Bottom 7-String Slinky 10-62 Electric Guitar Strings",
    tags: ["style-heavy", "setup-7", "setup-standard", "setup-low", "feel-balanced", "tone-bright", "value"],
    base: 9,
    blurb: "A common 7-string answer for players who want bendable treble strings and a useful low string."
  },
  {
    id: "nyxl-7-1164",
    instruments: ["extended"],
    brand: "D'Addario",
    name: "D'Addario NYXL 7-String",
    gauge: "11-64",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario NYXL1164 7-String Nickel Wound 11-64 Electric Guitar Strings",
    tags: ["style-gigging", "style-heavy", "setup-7", "setup-low", "feel-firm", "tone-balanced", "life-long", "premium"],
    base: 8,
    blurb: "A firmer 7-string pick for lower tuning, heavier touch, and better stability."
  },
  {
    id: "ernie-8-1074",
    instruments: ["extended"],
    brand: "Ernie Ball",
    name: "Ernie Ball 8-String Slinky",
    gauge: "10-74",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball 8-String Slinky 10-74 Electric Guitar Strings",
    tags: ["style-heavy", "setup-8", "setup-low", "feel-firm", "tone-bright", "value"],
    base: 10,
    blurb: "A straightforward 8-string set with enough bottom-end gauge for common extended tunings."
  },
  {
    id: "stringjoy-8-custom",
    instruments: ["extended"],
    brand: "Stringjoy",
    name: "Stringjoy Custom 8-String Signatures",
    gauge: "Custom gauge",
    material: "Nickel-wound roundwound",
    search: "Stringjoy Custom 8 String Signatures Nickel Wound Electric Guitar Strings",
    tags: ["style-heavy", "style-recording", "setup-8", "setup-custom", "setup-low", "feel-balanced", "tone-balanced", "premium"],
    base: 8,
    blurb: "A custom-route pick for extended-range players who want the tension dialed in more precisely."
  },
  {
    id: "ej16",
    instruments: ["acoustic"],
    brand: "D'Addario",
    name: "D'Addario EJ16 Phosphor Bronze",
    gauge: "12-53 Light",
    material: "Phosphor bronze roundwound",
    search: "D'Addario EJ16 Phosphor Bronze 12-53 Light Acoustic Guitar Strings",
    tags: ["style-everyday", "style-fingerstyle", "setup-standard", "setup-open", "feel-balanced", "tone-balanced", "tone-warm", "value"],
    base: 12,
    blurb: "The acoustic center lane: balanced warmth, familiar 12-53 tension, and broad style coverage."
  },
  {
    id: "ej15",
    instruments: ["acoustic"],
    brand: "D'Addario",
    name: "D'Addario EJ15 Phosphor Bronze",
    gauge: "10-47 Extra Light",
    material: "Phosphor bronze roundwound",
    search: "D'Addario EJ15 Phosphor Bronze 10-47 Extra Light Acoustic Guitar Strings",
    tags: ["style-beginner", "setup-standard", "feel-light", "tone-balanced", "tone-warm", "value"],
    base: 9,
    blurb: "A very playable acoustic set for beginners, sore fingers, or guitars that feel stiff."
  },
  {
    id: "ej17",
    instruments: ["acoustic"],
    brand: "D'Addario",
    name: "D'Addario EJ17 Phosphor Bronze",
    gauge: "13-56 Medium",
    material: "Phosphor bronze roundwound",
    search: "D'Addario EJ17 Phosphor Bronze 13-56 Medium Acoustic Guitar Strings",
    tags: ["style-heavy", "style-slide", "setup-down", "setup-bluegrass", "feel-firm", "tone-balanced", "tone-bright", "value"],
    base: 8,
    blurb: "A louder, firmer acoustic set for flatpicking, lower tuning, or a strong right hand."
  },
  {
    id: "elixir-nanoweb-pb",
    instruments: ["acoustic"],
    brand: "Elixir",
    name: "Elixir Nanoweb Phosphor Bronze",
    gauge: "12-53 Light",
    material: "Coated phosphor bronze",
    search: "Elixir Nanoweb Phosphor Bronze 12-53 Light Acoustic Guitar Strings",
    tags: ["style-gigging", "style-fingerstyle", "setup-standard", "setup-open", "feel-balanced", "feel-smooth", "tone-balanced", "tone-warm", "life-long", "coated", "premium"],
    base: 10,
    blurb: "A long-life acoustic pick with the warm balance of phosphor bronze and a smoother coated feel."
  },
  {
    id: "xs-pb",
    instruments: ["acoustic"],
    brand: "D'Addario",
    name: "D'Addario XS Phosphor Bronze",
    gauge: "12-53 Light",
    material: "Coated phosphor bronze",
    search: "D'Addario XS Phosphor Bronze 12-53 Light Acoustic Guitar Strings",
    tags: ["style-gigging", "style-recording", "setup-standard", "setup-open", "feel-balanced", "tone-balanced", "life-long", "coated", "premium"],
    base: 9,
    blurb: "A coated acoustic set for players who want longer life while staying close to a normal string feel."
  },
  {
    id: "martin-lifespan-pb",
    instruments: ["acoustic"],
    brand: "Martin",
    name: "Martin Authentic Acoustic Lifespan 2.0",
    gauge: "12-54 Light",
    material: "Treated phosphor bronze",
    search: "Martin Authentic Acoustic Lifespan 2.0 Phosphor Bronze Light 12-54 Guitar Strings",
    tags: ["style-gigging", "setup-standard", "feel-balanced", "tone-balanced", "tone-warm", "life-long", "premium"],
    base: 8,
    blurb: "A treated acoustic option for comfortable playability and longer useful string life."
  },
  {
    id: "martin-retro",
    instruments: ["acoustic"],
    brand: "Martin",
    name: "Martin Retro Monel",
    gauge: "12-54 Light",
    material: "Monel wrap",
    search: "Martin Retro Monel Light 12-54 Acoustic Guitar Strings",
    tags: ["style-jazz", "style-recording", "setup-standard", "feel-balanced", "tone-warm", "tone-vintage", "life-long"],
    base: 7,
    blurb: "A woody, less-hyped acoustic voice that can let the guitar sound older and warmer."
  },
  {
    id: "martin-8020",
    instruments: ["acoustic"],
    brand: "Martin",
    name: "Martin Authentic Acoustic 80/20 Bronze",
    gauge: "12-54 Light",
    material: "80/20 bronze roundwound",
    search: "Martin Authentic Acoustic 80/20 Bronze Light 12-54 Guitar Strings",
    tags: ["style-everyday", "setup-standard", "setup-bluegrass", "feel-balanced", "tone-bright", "value"],
    base: 7,
    blurb: "A brighter acoustic option for shimmer, pick definition, and a more forward top end."
  },
  {
    id: "stringjoy-naturals",
    instruments: ["acoustic"],
    brand: "Stringjoy",
    name: "Stringjoy Naturals Phosphor Bronze",
    gauge: "12-54 Light",
    material: "Phosphor bronze roundwound",
    search: "Stringjoy 12-54 Light Gauge Naturals Phosphor Bronze Acoustic Guitar Strings",
    tags: ["style-everyday", "style-fingerstyle", "setup-standard", "setup-open", "feel-balanced", "tone-balanced", "tone-warm", "premium"],
    base: 8,
    blurb: "A boutique-feeling acoustic set with an even response and a slightly fuller light gauge."
  },
  {
    id: "stringjoy-foxwoods",
    instruments: ["acoustic"],
    brand: "Stringjoy",
    name: "Stringjoy Foxwoods Coated Phosphor Bronze",
    gauge: "12-54 Light",
    material: "Coated phosphor bronze",
    search: "Stringjoy Foxwoods 12-54 Light Coated Phosphor Bronze Acoustic Guitar Strings",
    tags: ["style-gigging", "setup-standard", "feel-balanced", "tone-balanced", "life-long", "coated", "premium"],
    base: 7,
    blurb: "A coated boutique acoustic set for players who want longer life and a balanced phosphor bronze voice."
  },
  {
    id: "ej38",
    instruments: ["twelve"],
    brand: "D'Addario",
    name: "D'Addario EJ38 Phosphor Bronze 12-String",
    gauge: "10-47 Light",
    material: "Phosphor bronze roundwound",
    search: "D'Addario EJ38 Phosphor Bronze 12-String Light 10-47 Guitar Strings",
    tags: ["style-everyday", "style-fingerstyle", "setup-12", "setup-standard", "feel-balanced", "tone-balanced", "tone-warm", "value"],
    base: 11,
    blurb: "A dependable 12-string set that keeps shimmer and warmth in a playable light gauge."
  },
  {
    id: "elixir-12-8020",
    instruments: ["twelve"],
    brand: "Elixir",
    name: "Elixir Nanoweb 80/20 Bronze 12-String",
    gauge: "10-47 Light",
    material: "Coated 80/20 bronze",
    search: "Elixir Nanoweb 80/20 Bronze 12-String Light 10-47 Guitar Strings",
    tags: ["style-gigging", "setup-12", "setup-standard", "feel-balanced", "tone-bright", "life-long", "coated", "premium"],
    base: 10,
    blurb: "A coated 12-string pick when bright chime and fewer restringing sessions both matter."
  },
  {
    id: "xt-12",
    instruments: ["twelve"],
    brand: "D'Addario",
    name: "D'Addario XT Phosphor Bronze 12-String",
    gauge: "10-47 Extra Light",
    material: "Treated phosphor bronze",
    search: "D'Addario XT Phosphor Bronze Coated 12-String 10-47 Guitar Strings",
    tags: ["style-gigging", "setup-12", "feel-light", "tone-balanced", "life-long", "coated", "premium"],
    base: 8,
    blurb: "A longer-life 12-string option that keeps the gauge manageable."
  },
  {
    id: "stringjoy-12",
    instruments: ["twelve"],
    brand: "Stringjoy",
    name: "Stringjoy Naturals 12-String",
    gauge: "11-52 Super Light",
    material: "Phosphor bronze roundwound",
    search: "Stringjoy 11-52 12-String Super Light Naturals Phosphor Bronze Guitar Strings",
    tags: ["style-fingerstyle", "setup-12", "feel-balanced", "tone-balanced", "tone-warm", "premium"],
    base: 7,
    blurb: "A fuller 12-string feel for players who want a boutique phosphor bronze response."
  },
  {
    id: "ej45",
    instruments: ["classical"],
    brand: "D'Addario",
    name: "D'Addario EJ45 Pro-Arte Nylon",
    gauge: "Normal Tension",
    material: "Clear nylon trebles, silver-plated copper basses",
    search: "D'Addario EJ45 Pro-Arte Nylon Normal Tension Classical Guitar Strings",
    tags: ["style-everyday", "style-fingerstyle", "setup-standard", "nylon", "feel-balanced", "tone-balanced", "tone-warm", "value"],
    base: 12,
    blurb: "The nylon safe pick: normal tension, warm response, and comfortable dynamic control."
  },
  {
    id: "ej43",
    instruments: ["classical"],
    brand: "D'Addario",
    name: "D'Addario EJ43 Pro-Arte Nylon",
    gauge: "Light Tension",
    material: "Clear nylon trebles, silver-plated copper basses",
    search: "D'Addario EJ43 Pro-Arte Nylon Light Tension Classical Guitar Strings",
    tags: ["style-beginner", "setup-old", "nylon", "feel-light", "tone-warm", "value"],
    base: 9,
    blurb: "A lighter nylon set for beginners, light touch players, and older or delicate instruments."
  },
  {
    id: "ej46",
    instruments: ["classical"],
    brand: "D'Addario",
    name: "D'Addario EJ46 Pro-Arte Nylon",
    gauge: "Hard Tension",
    material: "Clear nylon trebles, silver-plated copper basses",
    search: "D'Addario EJ46 Pro-Arte Nylon Hard Tension Classical Guitar Strings",
    tags: ["style-gigging", "style-recording", "setup-standard", "nylon", "feel-firm", "tone-balanced", "tone-bright", "value"],
    base: 8,
    blurb: "A firmer classical set when projection, control, and a stronger right hand are priorities."
  },
  {
    id: "savarez-510ar",
    instruments: ["classical"],
    brand: "Savarez",
    name: "Savarez Alliance Cantiga 510AR",
    gauge: "Normal Tension",
    material: "Alliance trebles, Cantiga basses",
    search: "Savarez Alliance Cantiga 510AR Normal Tension Classical Guitar Strings",
    tags: ["style-recording", "style-fingerstyle", "setup-standard", "nylon", "feel-balanced", "tone-bright", "premium"],
    base: 8,
    blurb: "A clearer classical option when projection and articulate trebles are part of the goal."
  },
  {
    id: "labella-2001",
    instruments: ["classical"],
    brand: "La Bella",
    name: "La Bella 2001 Classical",
    gauge: "Medium Tension",
    material: "Nylon trebles, silver-plated wound basses",
    search: "La Bella 2001 Classical Medium Tension Guitar Strings",
    tags: ["style-fingerstyle", "style-recording", "setup-standard", "nylon", "feel-balanced", "tone-balanced", "tone-warm", "premium"],
    base: 7,
    blurb: "A responsive nylon set for players who want subtle right-hand color and a refined feel."
  },
  {
    id: "labella-flamenco",
    instruments: ["classical"],
    brand: "La Bella",
    name: "La Bella 2001 Flamenco",
    gauge: "Light Tension",
    material: "Black nylon trebles, silver-plated wound basses",
    search: "La Bella 2001 Flamenco Light Tension Classical Guitar Strings",
    tags: ["style-fingerstyle", "setup-flamenco", "nylon", "feel-light", "tone-bright", "tone-vintage", "premium"],
    base: 7,
    blurb: "A flamenco-leaning pick with quick response, a lighter touch, and a brighter attack."
  },
  {
    id: "ernie-bass-regular",
    instruments: ["bass"],
    brand: "Ernie Ball",
    name: "Ernie Ball Regular Slinky Bass",
    gauge: "50-105",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Regular Slinky Bass 50-105 Strings",
    tags: ["style-everyday", "style-heavy", "setup-4bass", "setup-standard", "setup-drop", "feel-firm", "tone-balanced", "tone-bright", "value"],
    base: 10,
    blurb: "A familiar bass set with a little more meat than 45-100 for punchy everyday playing."
  },
  {
    id: "ernie-bass-hybrid",
    instruments: ["bass"],
    brand: "Ernie Ball",
    name: "Ernie Ball Hybrid Slinky Bass",
    gauge: "45-105",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Hybrid Slinky Bass 45-105 Strings",
    tags: ["style-everyday", "style-gigging", "setup-4bass", "setup-standard", "setup-drop", "feel-balanced", "tone-balanced", "tone-bright", "value"],
    base: 11,
    blurb: "A balanced bass choice with an easier top string and a solid low E."
  },
  {
    id: "ernie-bass-super",
    instruments: ["bass"],
    brand: "Ernie Ball",
    name: "Ernie Ball Super Slinky Bass",
    gauge: "45-100",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Super Slinky Bass 45-100 Strings",
    tags: ["style-beginner", "setup-4bass", "setup-standard", "feel-light", "tone-bright", "value"],
    base: 9,
    blurb: "A lighter-feeling bass set for easier fretting and a clear roundwound snap."
  },
  {
    id: "exl170",
    instruments: ["bass"],
    brand: "D'Addario",
    name: "D'Addario EXL170 Nickel Wound Bass",
    gauge: "45-100 Long Scale",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL170 Nickel Wound Bass 45-100 Long Scale Strings",
    tags: ["style-everyday", "style-recording", "setup-4bass", "setup-standard", "feel-balanced", "tone-balanced", "tone-bright", "value"],
    base: 10,
    blurb: "A classic 45-100 bass set with a balanced feel and dependable roundwound clarity."
  },
  {
    id: "exl170s",
    instruments: ["bass"],
    brand: "D'Addario",
    name: "D'Addario EXL170S Nickel Wound Short Scale Bass",
    gauge: "45-100 Short Scale",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL170S Nickel Wound Short Scale Bass 45-100 Strings",
    tags: ["style-beginner", "style-everyday", "setup-short", "feel-light", "tone-balanced", "tone-bright", "value"],
    base: 10,
    blurb: "A short-scale bass set with familiar nickel roundwound snap and easier overall feel."
  },
  {
    id: "labella-short-flat",
    instruments: ["bass"],
    brand: "La Bella",
    name: "La Bella Deep Talkin' Bass Flats Short Scale",
    gauge: "45-105 Short Scale",
    material: "Flatwound stainless steel",
    search: "La Bella Deep Talkin Bass Flats Short Scale 45-105 Bass Strings",
    tags: ["style-jazz", "style-recording", "setup-short", "feel-smooth", "tone-warm", "tone-vintage", "flatwound", "premium"],
    base: 8,
    blurb: "A smooth short-scale flatwound route for warmer bass tone and lower finger noise."
  },
  {
    id: "nyxl-bass-45100",
    instruments: ["bass"],
    brand: "D'Addario",
    name: "D'Addario NYXL Bass",
    gauge: "45-100",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario NYXL45100 Long Scale Bass 45-100 Strings",
    tags: ["style-gigging", "style-recording", "setup-4bass", "setup-standard", "feel-balanced", "tone-balanced", "life-long", "premium"],
    base: 8,
    blurb: "A premium bass set for stability, clean tracking, and frequent playing."
  },
  {
    id: "elixir-bass",
    instruments: ["bass"],
    brand: "Elixir",
    name: "Elixir Nanoweb Nickel Plated Steel Bass",
    gauge: "45-105",
    material: "Coated nickel-plated steel roundwound",
    search: "Elixir Nanoweb Nickel Plated Steel Bass 45-105 Strings",
    tags: ["style-gigging", "setup-4bass", "setup-standard", "setup-drop", "feel-balanced", "feel-smooth", "tone-balanced", "life-long", "coated", "premium"],
    base: 8,
    blurb: "A coated bass pick for players who want roundwound brightness to last longer."
  },
  {
    id: "chromes-bass",
    instruments: ["bass"],
    brand: "D'Addario",
    name: "D'Addario ECB81 Chromes Bass",
    gauge: "45-100 Long Scale",
    material: "Flatwound stainless steel",
    search: "D'Addario ECB81 Chromes Flat Wound Bass 45-100 Long Scale Strings",
    tags: ["style-jazz", "style-recording", "setup-4bass", "setup-standard", "feel-smooth", "tone-warm", "tone-vintage", "flatwound", "premium"],
    base: 8,
    blurb: "A smooth flatwound bass set for warm fundamental, reduced noise, and a classic feel."
  },
  {
    id: "stringjoy-bass",
    instruments: ["bass"],
    brand: "Stringjoy",
    name: "Stringjoy Signatures Bass",
    gauge: "45-105 Long Scale",
    material: "Nickel-wound roundwound",
    search: "Stringjoy 45-105 Long Scale 4 String Light Gauge Signatures Nickel Wound Bass Strings",
    tags: ["style-everyday", "style-recording", "setup-4bass", "setup-standard", "setup-custom", "feel-balanced", "tone-balanced", "premium"],
    base: 7,
    blurb: "A boutique bass option for a balanced 45-105 nickel roundwound feel."
  },
  {
    id: "stringjoy-rangers-bass",
    instruments: ["bass"],
    brand: "Stringjoy",
    name: "Stringjoy Rangers Bass",
    gauge: "45-105 Long Scale",
    material: "Stainless steel roundwound",
    search: "Stringjoy 45-105 Long Scale Rangers Stainless Steel Bass Strings",
    tags: ["style-heavy", "style-recording", "setup-4bass", "setup-drop", "feel-balanced", "tone-bright", "premium"],
    base: 6,
    blurb: "A brighter stainless bass set for attack, cut, and a more aggressive roundwound voice."
  },
  {
    id: "exl170-5",
    instruments: ["bass"],
    brand: "D'Addario",
    name: "D'Addario EXL170-5 Nickel Wound Bass",
    gauge: "45-130 5-String",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL170-5 Nickel Wound Bass 45-130 5-String Strings",
    tags: ["style-everyday", "style-heavy", "setup-5bass", "setup-low", "feel-balanced", "tone-balanced", "tone-bright", "value"],
    base: 10,
    blurb: "A direct five-string bass set with a controlled low B and a familiar nickel roundwound voice."
  },
  {
    id: "ernie-bass-5",
    instruments: ["bass"],
    brand: "Ernie Ball",
    name: "Ernie Ball Regular Slinky 5-String Bass",
    gauge: "45-130",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Regular Slinky 5-String Bass 45-130 Strings",
    tags: ["style-everyday", "style-heavy", "setup-5bass", "setup-low", "feel-balanced", "tone-bright", "value"],
    base: 9,
    blurb: "A common five-string bass pick when you need the low B in the same family as a Slinky set."
  },
  {
    id: "exl157",
    instruments: ["baritone"],
    brand: "D'Addario",
    name: "D'Addario EXL157 Baritone",
    gauge: "14-68",
    material: "Nickel-plated steel roundwound",
    search: "D'Addario EXL157 Baritone 14-68 Electric Guitar Strings",
    tags: ["style-everyday", "style-heavy", "setup-baritone-b", "setup-standard", "setup-low", "feel-balanced", "tone-balanced", "value"],
    base: 12,
    blurb: "The practical electric baritone baseline for B-tuned long-scale instruments."
  },
  {
    id: "ernie-baritone",
    instruments: ["baritone"],
    brand: "Ernie Ball",
    name: "Ernie Ball Baritone Slinky",
    gauge: "13-72",
    material: "Nickel-plated steel roundwound",
    search: "Ernie Ball Baritone Slinky 13-72 Electric Guitar Strings",
    tags: ["style-heavy", "setup-baritone-b", "setup-low", "feel-firm", "tone-bright", "value"],
    base: 10,
    blurb: "A baritone set with a bigger low string for A-to-B tuning ranges and heavier right hands."
  },
  {
    id: "stringjoy-baritone-electric",
    instruments: ["baritone"],
    brand: "Stringjoy",
    name: "Stringjoy Baritone Signatures",
    gauge: "14-68",
    material: "Nickel-wound roundwound",
    search: "Stringjoy Baritone 14-68 Nickel Wound Electric Guitar Strings",
    tags: ["style-recording", "style-heavy", "setup-baritone-b", "setup-custom", "feel-balanced", "tone-balanced", "premium"],
    base: 8,
    blurb: "A boutique electric baritone option for players who want a balanced 14-68 set."
  },
  {
    id: "stringjoy-baritone-acoustic",
    instruments: ["baritone"],
    brand: "Stringjoy",
    name: "Stringjoy Naturals Acoustic Baritone",
    gauge: "15-70",
    material: "Phosphor bronze roundwound",
    search: "Stringjoy 15-70 Baritone Light Gauge Naturals Phosphor Bronze Acoustic Guitar Strings",
    tags: ["style-fingerstyle", "setup-acoustic-baritone", "setup-low", "feel-balanced", "tone-warm", "premium"],
    base: 9,
    blurb: "A phosphor bronze baritone set for acoustic baritones that need depth without losing warmth."
  },
  {
    id: "xt-acoustic-baritone",
    instruments: ["baritone"],
    brand: "D'Addario",
    name: "D'Addario XT Phosphor Bronze Baritone",
    gauge: "16-70",
    material: "Treated phosphor bronze",
    search: "D'Addario XT Phosphor Bronze 16-70 Baritone Acoustic Guitar Strings",
    tags: ["style-gigging", "setup-acoustic-baritone", "setup-low", "feel-firm", "tone-balanced", "life-long", "coated", "premium"],
    base: 7,
    blurb: "A treated acoustic baritone set for players who want low tuning support and longer life."
  },
  {
    id: "ej42",
    instruments: ["resonator"],
    brand: "D'Addario",
    name: "D'Addario EJ42 Resophonic",
    gauge: "16-56 Medium",
    material: "Phosphor bronze roundwound",
    search: "D'Addario EJ42 Resophonic Guitar Strings 16-56",
    tags: ["style-slide", "style-everyday", "setup-open", "setup-square", "feel-firm", "tone-balanced", "tone-warm", "value"],
    base: 12,
    blurb: "A resonator standard with the gauge and tension needed for slide and open tunings."
  },
  {
    id: "xs-reso",
    instruments: ["resonator"],
    brand: "D'Addario",
    name: "D'Addario XS Phosphor Bronze Resophonic",
    gauge: "16-56 Medium",
    material: "Coated phosphor bronze",
    search: "D'Addario XS Phosphor Bronze 16-56 Resophonic Guitar Strings",
    tags: ["style-slide", "style-gigging", "setup-open", "setup-square", "feel-firm", "tone-balanced", "life-long", "coated", "premium"],
    base: 9,
    blurb: "A coated resonator pick for slide players who want the standard 16-56 idea to last longer."
  },
  {
    id: "stringjoy-resonator",
    instruments: ["resonator"],
    brand: "Stringjoy",
    name: "Stringjoy Naturals Resonator",
    gauge: "16-56",
    material: "Phosphor bronze roundwound",
    search: "Stringjoy 16-56 Resonator Gauge Naturals Phosphor Bronze Guitar Strings",
    tags: ["style-slide", "style-fingerstyle", "setup-open", "feel-firm", "tone-warm", "premium"],
    base: 8,
    blurb: "A warmer boutique resonator set for slide, open tunings, and a strong acoustic voice."
  }
];

const tagReasons = {
  "style-beginner": "It favors easier playability over maximum tension.",
  "style-gigging": "It is a better fit for frequent playing and string-life priorities.",
  "style-recording": "It keeps the response controlled enough for cleaner recording.",
  "style-heavy": "It has the extra support a heavier attack usually needs.",
  "style-fingerstyle": "It should keep individual notes clear under the fingers.",
  "style-jazz": "It leans warmer and smoother for rounder voicings.",
  "style-slide": "It gives slide and open tunings enough tension to speak clearly.",
  "setup-drop": "It handles drop or alternate tunings better than a very light set.",
  "setup-down": "It adds tension for down-tuned playing.",
  "setup-low": "It is built around stronger low strings.",
  "setup-7": "It matches a 7-string setup instead of adapting a 6-string pack.",
  "setup-8": "It is sized for an 8-string setup.",
  "setup-12": "It is made for paired 12-string courses.",
  "setup-5bass": "It includes the low string needed for a five-string bass.",
  "setup-short": "It respects the easier feel of a short-scale bass.",
  "setup-acoustic-baritone": "It is voiced for an acoustic baritone instead of an electric baritone.",
  "setup-square": "It has the firmer feel square-neck slide players expect.",
  "setup-flamenco": "It supports the quicker attack of flamenco playing.",
  "feel-light": "It should feel easier under the fretting hand.",
  "feel-balanced": "It stays close to a familiar middle tension.",
  "feel-firm": "It gives more resistance and control under a stronger hand.",
  "feel-smooth": "It is a better fit for smoother feel or lower finger noise.",
  "tone-balanced": "It avoids pushing the guitar too bright or too dark.",
  "tone-bright": "It will add presence, snap, or shimmer.",
  "tone-warm": "It rounds off the top end and keeps the sound warmer.",
  "tone-vintage": "It points toward an older-school, less aggressive voice.",
  "life-long": "It earns its spot if you want longer useful string life.",
  "buy-value": "It keeps the recommendation practical and easy to replace.",
  "buy-uncoated": "It stays closer to a familiar fresh-string feel.",
  "buy-coated": "It favors fewer string changes over the lowest price.",
  "buy-durable": "It favors stability and break resistance for harder use."
};

const state = {
  stepIndex: 0,
  answers: {}
};

const questionGuidance = {
  instrument: "Required. String sets are not interchangeable across nylon, bass, 12-string, baritone, resonator, and regular guitars.",
  style: "Required. Choose the main thing you want the strings to solve. If two answers fit, pick the one you would notice most.",
  setup: "Required. Tuning, string count, and scale length change tension more than brand choice does.",
  feel: "Required. This is about your fretting hand: easy bends, safe middle, firmer resistance, or smoother touch.",
  voice: "Required. Choose the sound you want to hear: balanced, brighter, warmer, longer-lasting, or smoother vintage.",
  buying: "Required. This keeps the recommendation practical: budget, coating, durability, and lifespan matter at checkout."
};

const elements = {
  kicker: document.getElementById("step-kicker"),
  title: document.getElementById("question-title"),
  grid: document.getElementById("answer-grid"),
  progress: document.getElementById("progress-bar"),
  back: document.getElementById("back-button"),
  next: document.getElementById("next-button"),
  reset: document.getElementById("reset-button"),
  stepDots: document.getElementById("step-dots"),
  questionContext: document.getElementById("question-context"),
  questionHint: document.getElementById("question-hint"),
  results: document.getElementById("results"),
  resultsTitle: document.getElementById("results-title"),
  recommendationGrid: document.getElementById("recommendation-grid"),
  compareGrid: document.getElementById("compare-grid"),
  answerSummary: document.getElementById("answer-summary"),
  resultDecision: document.getElementById("result-decision"),
  personalNotes: document.getElementById("personal-notes"),
  personalNoteGrid: document.getElementById("personal-note-grid"),
  alternateHeading: document.getElementById("alternate-heading"),
  beforeBuyList: document.getElementById("before-buy-list"),
  resultFaqList: document.getElementById("result-faq-list"),
  methodList: document.getElementById("method-list"),
  afterInstallList: document.getElementById("after-install-list"),
  glossaryList: document.getElementById("glossary-list"),
  nextReadLinks: document.getElementById("next-read-links"),
  changeDayGrid: document.getElementById("change-day-grid"),
  copyResults: document.getElementById("copy-results-button"),
  saveSetup: document.getElementById("save-setup-button"),
  savedSetup: document.getElementById("saved-setup"),
  savedSetupSummary: document.getElementById("saved-setup-summary"),
  useSavedSetup: document.getElementById("use-saved-setup-button"),
  clearSavedSetup: document.getElementById("clear-saved-setup-button"),
  resultsStatus: document.getElementById("results-status"),
  edit: document.getElementById("edit-button")
};

let statusTimer = null;

function getChoices(question) {
  return question.getChoices ? question.getChoices(state.answers) : question.choices;
}

function getChoice(questionId, value) {
  const question = questions.find((item) => item.id === questionId);
  return getChoices(question).find((choice) => choice.value === value);
}

function selectedTags() {
  return questions.flatMap((question) => {
    const choice = getChoice(question.id, state.answers[question.id]);
    return choice ? choice.tags : [];
  });
}

function renderStepDots() {
  const labels = ["Guitar", "Priority", "Setup", "Feel", "Tone", "Value"];
  elements.stepDots.innerHTML = labels
    .map((label, index) => {
      const status = index < state.stepIndex ? "is-complete" : index === state.stepIndex ? "is-active" : "";
      return `<span class="step-dot ${status}" aria-current="${index === state.stepIndex ? "step" : "false"}">${escapeHtml(label)}</span>`;
    })
    .join("");
}

function renderQuestion(options = {}) {
  const question = questions[state.stepIndex];
  const choices = getChoices(question);
  const selected = state.answers[question.id];
  const shouldFocus = options.focusTitle === true;

  elements.kicker.textContent = `Question ${state.stepIndex + 1} of ${questions.length}`;
  elements.title.textContent = question.title;
  elements.progress.style.width = `${((state.stepIndex + 1) / questions.length) * 100}%`;
  elements.back.disabled = state.stepIndex === 0;
  elements.next.disabled = !selected;
  elements.next.textContent = state.stepIndex === questions.length - 1 ? "Show my string picks" : "Next question";
  elements.next.setAttribute("aria-label", state.stepIndex === questions.length - 1 ? "Show my string picks" : `Go to question ${state.stepIndex + 2}`);
  elements.back.setAttribute("aria-label", state.stepIndex === 0 ? "Back disabled on first question" : `Go back to question ${state.stepIndex}`);
  elements.stepDots.setAttribute("aria-label", `Quiz progress: question ${state.stepIndex + 1} of ${questions.length}`);
  elements.questionContext.textContent = questionContextText(question.id);
  const hasSafestDefault = choices.some((choice) => /not sure/i.test(choice.label));
  elements.questionHint.textContent = selected
    ? `${cleanLabel(getChoice(question.id, selected).label)} selected. ${state.stepIndex === questions.length - 1 ? "See your string picks when ready." : "Go to the next question when ready."}`
    : question.id === "style"
      ? "If more than one fits, choose the one problem you most want the new strings to improve."
      : hasSafestDefault
      ? "Choose the closest answer. Not sure? Pick the Safest default option."
      : "Choose the closest answer; the next questions will narrow the recommendation.";
  renderStepDots();

  elements.grid.innerHTML = "";
  choices.forEach((choice) => {
    const isSafestDefault = /not sure/i.test(choice.label);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `answer-button${selected === choice.value ? " is-selected" : ""}`;
    button.setAttribute("aria-pressed", selected === choice.value ? "true" : "false");
    button.setAttribute("aria-label", `${choice.label}. ${choice.copy}`);
    button.innerHTML = `
      <span class="answer-title-row">
        <span class="answer-title">${escapeHtml(choice.label)}</span>
        ${isSafestDefault ? `<span class="answer-badge">Safest default</span>` : ""}
      </span>
      <span class="answer-copy">${escapeHtml(choice.copy)}</span>
    `;
    button.addEventListener("click", () => {
      state.answers[question.id] = choice.value;
      clearLaterAnswers(state.stepIndex);
      renderQuestion();
    });
    elements.grid.appendChild(button);
  });

  if (shouldFocus) {
    elements.title.focus({ preventScroll: true });
  }

  renderSavedSetup();
}

function questionContextText(questionId) {
  if (questionId === "setup") {
    const setupHints = {
      bass: "Bass string count and scale length matter a lot, so this keeps 4-string, 5-string, and short-scale sets separate.",
      extended: "7-string and 8-string sets are not interchangeable, so this keeps the low string supported.",
      baritone: "Baritone guitars need dedicated heavier sets for lower tunings.",
      resonator: "Resonator and slide setups can need firmer gauges than a normal acoustic.",
      classical: "Nylon tension choices feel different from steel-string gauges, so choose the closest use case.",
      twelve: "12-string sets need paired courses that stay matched and playable."
    };

    return setupHints[state.answers.instrument] || questionGuidance.setup;
  }

  return questionGuidance[questionId] || "Pick the closest answer; the result will explain the safest first choice.";
}

function clearLaterAnswers(index) {
  questions.slice(index + 1).forEach((question) => {
    delete state.answers[question.id];
  });
  elements.results.hidden = true;
  clearResultUrl();
}

function nextStep() {
  const question = questions[state.stepIndex];
  if (!state.answers[question.id]) return;

  if (state.stepIndex < questions.length - 1) {
    elements.results.hidden = true;
    state.stepIndex += 1;
    renderQuestion({ focusTitle: true });
    return;
  }

  renderResults();
}

function previousStep() {
  if (state.stepIndex === 0) return;
  elements.results.hidden = true;
  state.stepIndex -= 1;
  renderQuestion({ focusTitle: true });
}

function resetPicker() {
  state.stepIndex = 0;
  state.answers = {};
  elements.results.hidden = true;
  setResultsStatus("");
  clearResultUrl();
  renderQuestion({ focusTitle: true });
  document.querySelector(".picker-stage").scrollIntoView({ block: "start" });
}

function editAnswersFromStep(stepIndex = 0) {
  state.stepIndex = Math.max(0, Math.min(stepIndex, questions.length - 1));
  elements.results.hidden = true;
  setResultsStatus("");
  clearResultUrl();
  renderQuestion({ focusTitle: true });
  document.querySelector(".picker-stage").scrollIntoView({ block: "start" });
}

function renderResults(options = {}) {
  const recommendations = getRecommendations();
  const instrumentChoice = getChoice("instrument", state.answers.instrument);
  const shouldScroll = options.shouldScroll !== false;
  const scrollBehavior = options.behavior || "smooth";

  setResultsStatus("");
  elements.results.hidden = false;
  elements.resultsTitle.textContent = resultTitle(instrumentChoice);
  elements.answerSummary.innerHTML = questions
    .map((question, index) => {
      const choice = getChoice(question.id, state.answers[question.id]);
      return choice
        ? `<button class="summary-pill summary-button" type="button" data-step="${index}" aria-label="Edit ${escapeHtml(question.title)}">${escapeHtml(choice.label)}</button>`
        : "";
    })
    .join("");
  elements.resultDecision.innerHTML = resultDecisionHtml(recommendations);
  const emptyEditButton = elements.resultDecision.querySelector(".empty-edit-button");
  if (emptyEditButton) emptyEditButton.addEventListener("click", () => editAnswersFromStep(0));
  elements.personalNotes.hidden = recommendations.length === 0;
  elements.personalNoteGrid.innerHTML = recommendations.length
    ? setupNoteItems(recommendations[0].product).map((item) => personalNoteCard(item)).join("")
    : "";
  elements.alternateHeading.hidden = recommendations.length <= 1;
  const alternateCopy = elements.alternateHeading.querySelector("p:not(.eyebrow)");
  if (alternateCopy) {
    alternateCopy.textContent = recommendations.length < 3
      ? "Showing only strong matches for this setup; weaker mismatches are left out."
      : "These are still good fits, but each trades the safest middle for a clearer benefit.";
  }

  elements.recommendationGrid.innerHTML = recommendations
    .slice(1)
    .map((item, index) => recommendationCard(item.product, item.score, index + 1, recommendations[0]?.score || item.score, recommendations[0]?.product))
    .join("");
  elements.compareGrid.innerHTML = recommendations
    .map((item, index) => compareCard(item.product, index))
    .join("");

  elements.beforeBuyList.innerHTML = beforeBuyItems()
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  elements.resultFaqList.innerHTML = resultFaqItems(recommendations[0]?.product)
    .map((item) => resultFaqItem(item))
    .join("");
  elements.methodList.innerHTML = recommendationMethodItems(recommendations[0]?.product)
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  elements.afterInstallList.innerHTML = afterInstallItems()
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  elements.nextReadLinks.innerHTML = nextReadLinks()
    .map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
    .join("");
  elements.glossaryList.innerHTML = glossaryItems(recommendations[0]?.product)
    .map((item) => glossaryItem(item))
    .join("");
  elements.changeDayGrid.innerHTML = changeDayItems()
    .map((item) => changeDayCard(item))
    .join("");
  updateResultUrl();
  if (shouldScroll) elements.results.scrollIntoView({ behavior: scrollBehavior, block: "start" });
  elements.resultsTitle.focus({ preventScroll: true });
}

function resultDecisionHtml(recommendations) {
  const topPick = recommendations[0]?.product;
  if (!topPick) return noRecommendationHtml();

  const setup = getChoice("setup", state.answers.setup);
  const feel = getChoice("feel", state.answers.feel);
  const voice = getChoice("voice", state.answers.voice);
  const matchReasons = topPick ? topMatchReasons(topPick) : [];
  const confidence = recommendationConfidence(recommendations[0], recommendations);
  if (!setup || !feel || !voice) return noRecommendationHtml();

  return `
    <div class="decision-main">
      <div class="decision-label-row">
        <p class="decision-label">Primary recommendation</p>
        <span class="confidence-pill" title="${escapeHtml(confidence.copy)}">${escapeHtml(confidence.label)}</span>
      </div>
      <h3>${escapeHtml(topPick.name)}</h3>
      <p class="decision-meta">${escapeHtml(topPick.gauge)} | ${escapeHtml(topPick.material)}</p>
      <p class="decision-intro">Start here if you want the safest first set from these answers.</p>
      <div class="decision-explain-grid" aria-label="Why this string fits">
        <div>
          <strong>Gauge explanation</strong>
          <span>${escapeHtml(gaugeFitText(topPick))}</span>
        </div>
        <div>
          <strong>Tone and feel</strong>
          <span>${escapeHtml(toneFeelFitText(topPick))}</span>
        </div>
      </div>
      <p class="decision-best-for">
        <strong>Best use cases:</strong> ${escapeHtml(bestForText(topPick, 0))}
      </p>
      <div class="decision-match" aria-label="Why this recommendation fits">
        <strong>Why this fits your answers</strong>
        <ul>
          ${matchReasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}
        </ul>
      </div>
      ${decisionGuideHtml(topPick)}
      ${decisionWarningHtml(topPick)}
      ${decisionAlternateHtml(recommendations)}
    </div>
    <div class="decision-actions">
      <a class="buy-link decision-buy-link" href="${amazonUrl(topPick.search)}" target="_blank" rel="sponsored nofollow noopener" aria-label="Search Amazon for ${escapeHtml(topPick.name)}. Paid affiliate search link.">
        Search Amazon for this string set
      </a>
      <a class="secondary-button decision-compare-link" href="#recommendation-grid">
        Compare other good fits
      </a>
      <small>Affiliate search opens Amazon results so you can compare pack count, seller, delivery, and price.</small>
    </div>
    <div class="next-action result-tuner-action">
      <strong>Next:</strong>
      <span>After changing strings, use the <a href="tuner.html">free tuner</a> while they stretch and settle.</span>
    </div>
  `;
}

function noRecommendationHtml() {
  return `
    <div class="decision-main empty-result">
      <p class="decision-label">Needs a closer look</p>
      <h3>No strong string match found</h3>
      <p class="decision-reason">
        The safest move is to edit one answer or start with a standard light/regular set for your instrument.
      </p>
      <p class="decision-best-for">
        Check guitar type, string count, scale length, and tuning before buying.
      </p>
    </div>
    <div class="decision-actions">
      <button class="secondary-button decision-compare-link empty-edit-button" type="button">
        Edit answers
      </button>
    </div>
  `;
}

function recommendationConfidence(item, recommendations) {
  if (!item) {
    return {
      label: "Needs review",
      copy: "This answer combination needs a safer fallback."
    };
  }

  const nextScore = recommendations[1]?.score || 0;
  const gap = item.score - nextScore;
  const warnings = setupWarningItems(item.product);
  const hasSetupWarning = warnings.some((warning) => /setup|low-tuning|buzz/i.test(`${warning.title} ${warning.text}`));
  const hasFitWarning = warnings.length > 0;

  if (item.score >= 95 && gap >= 8 && !hasSetupWarning) {
    return {
      label: "High confidence",
      copy: "This pick clearly matches the guitar, setup, feel, tone, and buying priority."
    };
  }

  if (item.score >= 78) {
    return {
      label: hasSetupWarning ? "Strong fit, check setup" : hasFitWarning ? "Strong fit, verify fit" : "Strong fit",
      copy: hasSetupWarning
        ? "The string match is strong, but the tuning or gauge change deserves a setup check."
        : hasFitWarning
          ? "The string match is strong; confirm the package matches your instrument before buying."
        : "This pick fits the main answers well; alternates are mainly preference tradeoffs."
    };
  }

  return {
    label: "Good starting point",
    copy: "This is a practical match, but compare alternates if one priority matters more."
  };
}

function decisionAlternateHtml(recommendations) {
  const alternate = recommendations[1]?.product;
  if (!alternate) return "";

  return `
    <p class="decision-alternate">
      <strong>Best alternate to compare:</strong>
      ${escapeHtml(alternate.name)} for ${escapeHtml(bestForText(alternate, 1))}.
    </p>
  `;
}

function decisionWarningHtml(product) {
  const warnings = setupWarningItems(product);
  if (!warnings.length) return "";

  return `
    <div class="decision-warning" role="note" aria-label="Setup or tuning warning">
      <strong>${escapeHtml(warnings[0].title)}</strong>
      <span>${escapeHtml(warnings[0].text)}</span>
    </div>
  `;
}

function decisionGuideHtml(product) {
  return `
    <div class="decision-guide" aria-label="How to decide">
      <div>
        <strong>Pros</strong>
        <span>${escapeHtml(buyIfText(product))}</span>
      </div>
      <div>
        <strong>Tradeoff</strong>
        <span>${escapeHtml(topPickTradeoffText(product))}</span>
      </div>
      <div>
        <strong>Setup or tuning check</strong>
        <span>${escapeHtml(checkBeforeBuyingText(product))}</span>
      </div>
    </div>
  `;
}

function setupWarningItems(product) {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const warnings = [];

  if (instrument === "classical") {
    warnings.push({
      title: "Nylon only",
      text: "Classical guitars need nylon strings. Do not install steel acoustic strings on a classical guitar."
    });
  }
  if (instrument === "twelve") {
    warnings.push({
      title: "Use a 12-string set",
      text: "A normal 6-string acoustic pack will not cover paired 12-string courses."
    });
  }
  if (instrument === "bass" && tags.includes("setup-short")) {
    warnings.push({
      title: "Check bass scale length",
      text: "Short-scale basses need short-scale strings so the wound portion fits correctly."
    });
  }
  if (instrument === "bass" && tags.includes("setup-5bass")) {
    warnings.push({
      title: "Confirm five-string fit",
      text: "Use a set that includes the low B and fits your bridge or through-body string path."
    });
  }
  if (tags.some((tag) => ["setup-low", "setup-down", "setup-drop"].includes(tag))) {
    warnings.push({
      title: "Low-tuning setup check",
      text: "Lower tunings and heavier gauges can affect nut slots, neck relief, intonation, action, or tremolo balance."
    });
  }
  if (tags.includes("feel-light") && product?.tags.includes("feel-light")) {
    warnings.push({
      title: "Watch for buzz",
      text: "Lighter strings feel easier, but they can buzz or feel loose if the guitar is already set up low."
    });
  }

  return warnings;
}

function buyIfText(product) {
  if (product.tags.includes("feel-light")) return "Easier fretting and bending, especially for practice or sore fingers.";
  if (product.tags.includes("coated") || product.tags.includes("life-long")) return "Longer useful string life and fewer string changes.";
  if (product.tags.includes("flatwound")) return "Smoother feel, less finger noise, and a warmer attack.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "More tension and control for low tuning, hard picking, or slide.";
  }
  if (product.tags.includes("tone-bright")) return "More snap, shimmer, presence, or pick definition.";
  if (product.tags.includes("tone-warm") || product.tags.includes("tone-vintage")) {
    return "A rounder voice if the guitar sounds too sharp or bright.";
  }
  return "A familiar, low-risk starting point that is easy to replace.";
}

function compareFirstText(product) {
  if (product.tags.includes("feel-light")) return "you pick hard, tune low, or already fight fret buzz.";
  if (product.tags.includes("coated") || product.tags.includes("life-long")) return "lowest price or classic uncoated feel matters most.";
  if (product.tags.includes("flatwound")) return "you want bright fresh-string bite and a lively top end.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) return "you need the easiest possible fretting feel.";
  if (product.tags.includes("tone-bright")) return "your guitar already sounds thin, sharp, or overly bright.";
  if (product.tags.includes("tone-warm") || product.tags.includes("tone-vintage")) return "you need maximum sparkle or attack.";
  return "you already know you want coated life, flatwounds, or a very specialized setup.";
}

function checkBeforeBuyingText(product) {
  const tags = selectedTags();
  const instrument = state.answers.instrument;

  if (instrument === "classical") return "Package says classical or nylon, not steel acoustic.";
  if (instrument === "bass") return "Scale length, string count, and whether the set fits through-body or bridge loading.";
  if (instrument === "twelve") return "Package says it is a dedicated acoustic 12-string set.";
  if (instrument === "extended") return "7-string versus 8-string fit and the lowest-string gauge.";
  if (instrument === "baritone") return "Baritone scale length, tuning, and nut slot fit.";
  if (instrument === "resonator") return "Round-neck versus square-neck needs, especially for lap-style slide.";
  if (tags.some((tag) => ["setup-low", "setup-down", "setup-drop", "feel-firm"].includes(tag))) {
    return "Whether the gauge jump may need a setup for action, nut slots, or intonation.";
  }
  return "Gauge, pack count, seller, delivery, and return terms on Amazon.";
}

function topMatchReasons(product) {
  const tags = selectedTags();
  const tagMatches = tags
    .filter((tag) => product.tags.includes(tag) && tagReasons[tag])
    .map((tag) => tagReasons[tag]);

  return unique([
    topAnswerSummary(),
    ...tagMatches,
    product.blurb
  ]).slice(0, 3);
}

function topAnswerSummary() {
  const instrument = answerLabel("instrument");
  const setup = answerLabel("setup");
  const feel = answerLabel("feel");
  const voice = answerLabel("voice");
  const buying = answerLabel("buying");

  if (!instrument || !setup || !feel || !voice) return "";
  return `Matches your ${instrument}, ${setup}, ${feel} feel, ${voice} tone or lifespan goal, and ${buying || "practical"} buying priority.`;
}

function answerLabel(questionId) {
  const choice = getChoice(questionId, state.answers[questionId]);
  return choice ? readableAnswerLabel(cleanLabel(choice.label)) : "";
}

function readableAnswerLabel(label) {
  const text = String(label);
  if (/^(DADGAD|[A-G]#?\b|\d)/.test(text)) return text;
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : "";
}

function beforeBuyItems() {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const items = [];

  if (instrument === "acoustic") {
    items.push("These picks are for regular 6-string steel-string acoustics, not classical nylon or 12-string guitars.");
  }
  if (instrument === "classical") {
    items.push("Use nylon classical strings only. Steel acoustic strings can damage a classical guitar.");
  }
  if (instrument === "twelve") {
    items.push("Use a dedicated 12-string acoustic set so the paired courses and gauges stay matched.");
  }
  if (instrument === "bass") {
    items.push("Check scale length before buying bass strings, especially for short-scale and five-string basses.");
  }
  if (instrument === "extended") {
    items.push("Extended-range sets are not one-size-fits-all; confirm 7-string versus 8-string before buying.");
  }
  if (instrument === "baritone") {
    items.push("Baritone strings are dedicated sets for lower tuning, not normal electric strings stretched heavier.");
  }
  if (instrument === "resonator") {
    items.push("Round-neck and square-neck resonators can need different gauges, especially for lap-style slide.");
  }
  if (tags.some((tag) => ["setup-low", "setup-down", "setup-drop", "feel-firm"].includes(tag))) {
    items.push("Big gauge or tuning changes can need a setup for action, nut slots, intonation, and neck relief.");
  }
  if (tags.includes("feel-light")) {
    items.push("If the guitar already buzzes or feels loose, a very light set may need a small setup adjustment.");
  }
  if (tags.includes("life-long")) {
    items.push("Coated strings usually last longer, but the feel is different; pick them for lifespan, not lowest price.");
  }
  if (tags.includes("buy-uncoated")) {
    items.push("Uncoated strings usually feel familiar and cost less, but they may go dull sooner than coated strings.");
  }
  if (tags.includes("buy-durable")) {
    items.push("If strings keep breaking in the same spot, check for sharp saddles, nut slots, or tuner edges before blaming the string set.");
  }
  if (tags.includes("buy-value")) {
    items.push("For value picks, compare pack count carefully; multi-packs can be cheaper per set.");
  }

  items.push("If you are unsure, start with light or regular gauge before trying heavier sets.");
  return unique(items).slice(0, 5);
}

function resultFaqItems(product) {
  if (!product) {
    return [
      {
        question: "Why did this happen?",
        answer: "The picker could not find a safe match for that exact combination. Edit the guitar type, string count, tuning, or setup answer first."
      },
      {
        question: "What is the safest fallback?",
        answer: "Start with a standard light or regular set made for your exact instrument, then adjust one step lighter or heavier next time."
      }
    ];
  }

  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const alternate = getRecommendations()[1]?.product;
  const setupRisk = tags.some((tag) => ["setup-low", "setup-down", "setup-drop", "feel-firm"].includes(tag));
  const items = [
    {
      question: "Should I buy the primary recommendation?",
      answer: alternate
        ? `Start with ${product.name} if you want the safest match. Compare ${alternate.name} if ${bestForText(alternate, 1)} matters more.`
        : `Start with ${product.name} if the gauge and instrument fit match the package listing.`
    },
    {
      question: "Will this require a setup?",
      answer: setupRisk
        ? "Maybe. Lower tunings, firmer gauges, and bigger gauge changes can affect nut slots, action, intonation, neck relief, or tremolo balance."
        : "Probably not for a small, normal gauge move, but any guitar can need adjustment if it starts buzzing or tuning poorly."
    },
    {
      question: "What if I do not like the feel?",
      answer: nextAdjustmentNote(product, tags)
    }
  ];

  if (instrument === "classical") {
    items.push({
      question: "Can I use steel acoustic strings instead?",
      answer: "No. Classical guitars need nylon strings. Steel acoustic strings are a different category and can damage the guitar."
    });
  } else if (tags.includes("life-long") || product.tags.includes("coated")) {
    items.push({
      question: "Are coated strings always better?",
      answer: "No. They are useful when lifespan matters, but uncoated strings can feel more familiar and usually cost less."
    });
  } else {
    items.push({
      question: "Should I choose a coated alternate?",
      answer: "Choose coated if you want strings to stay usable longer. Stay uncoated if price and familiar feel matter more."
    });
  }

  return items.slice(0, 4);
}

function resultFaqItem(item) {
  return `
    <div>
      <dt>${escapeHtml(item.question)}</dt>
      <dd>${escapeHtml(item.answer)}</dd>
    </div>
  `;
}

function recommendationMethodItems(product) {
  const tags = selectedTags();
  const items = [
    "Filtered out string sets that do not match your instrument type first.",
    "Weighted tuning and setup heavily because tension and fit matter more than brand.",
    "Compared gauge, feel, tone, lifespan, coating, and budget against your answers.",
    "Kept affiliate links separate from scoring so paid links do not change the top pick."
  ];

  if (tags.includes("style-beginner") || tags.includes("feel-light")) {
    items.push("Favored beginner-safe playability before maximum volume or heavy tension.");
  }
  if (tags.some((tag) => ["setup-low", "setup-down", "setup-drop", "style-heavy", "style-slide"].includes(tag))) {
    items.push("Checked low-tuning and hard-attack answers for enough string support.");
  }
  if (tags.includes("buy-coated") || tags.includes("life-long")) {
    items.push("Gave longer-life and coated options more weight because lifespan mattered in your answers.");
  }
  if (tags.includes("buy-value")) {
    items.push("Kept value and easy replacement in the mix instead of only favoring premium sets.");
  }
  if (product?.tags.includes("flatwound")) {
    items.push("Included a flatwound-style result because smooth feel or warmer tone mattered.");
  }

  return unique(items).slice(0, 6);
}

function afterInstallItems() {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const items = [
    "Tune to pitch, gently stretch the strings, then retune before judging the set.",
    "Play for a few minutes first; brand-new strings often sound brighter than they will after they settle."
  ];

  if (instrument === "classical") {
    items.push("Nylon strings stretch more than steel strings, so expect extra retuning for the first few days.");
  }
  if (instrument === "twelve") {
    items.push("Retune slowly across the paired courses so tension comes up evenly.");
  }
  if (instrument === "bass") {
    items.push("Listen for fret buzz and dead notes after the change; bass setup problems show up quickly.");
  }
  if (tags.some((tag) => ["setup-low", "setup-down", "setup-drop", "feel-firm"].includes(tag))) {
    items.push("If tuning feels unstable or fretted notes sound sharp, the guitar may need a setup for the new tension.");
  }
  if (tags.includes("feel-light")) {
    items.push("If the guitar buzzes more than before, the lighter set may need a small action or relief adjustment.");
  }
  if (tags.includes("life-long")) {
    items.push("Wipe coated strings after playing too; coating helps lifespan, but sweat and grime still matter.");
  }
  if (tags.includes("buy-durable")) {
    items.push("If a new string breaks quickly, note where it broke; the same break point usually means a guitar contact point needs attention.");
  }

  items.push("If the set feels close but not perfect, change one step lighter or heavier next time instead of making a huge jump.");
  return unique(items).slice(0, 5);
}

function setupNoteItems(product) {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const notes = [];

  notes.push({
    label: "Setup",
    text: setupTrustNote(instrument, tags)
  });
  notes.push({
    label: "Feel and tone",
    text: feelToneTrustNote(product, tags)
  });
  notes.push({
    label: "Buying check",
    text: buyingTrustNote(product, tags)
  });
  notes.push({
    label: "If it feels off",
    text: nextAdjustmentNote(product, tags)
  });

  return notes;
}

function setupTrustNote(instrument, tags) {
  if (instrument === "classical") return "Classical guitars need nylon strings. Steel-string acoustic sets are a different category.";
  if (instrument === "bass" && tags.includes("setup-short")) return "Short-scale basses need short-scale sets so the winding length fits correctly.";
  if (instrument === "bass" && tags.includes("setup-5bass")) return "A five-string bass needs a full five-string set with the low B included.";
  if (instrument === "extended" && tags.includes("setup-8")) return "8-string guitars need sets built for the extra low string range.";
  if (instrument === "extended" && tags.includes("setup-7")) return "7-string guitars need sets that include the added low string.";
  if (instrument === "twelve") return "12-string guitars need dedicated paired-course sets; normal acoustic packs will not cover the job.";
  if (instrument === "baritone") return "Baritone guitars usually need dedicated heavier sets for lower tunings.";
  if (instrument === "resonator") return "Resonator and slide setups often need more tension than a normal acoustic setup.";
  if (tags.includes("setup-low") || tags.includes("setup-down")) return "Lower tunings usually need more string tension so the guitar does not feel loose or unstable.";
  if (tags.includes("setup-drop") || tags.includes("setup-open")) return "Alternate tunings can change tension across the strings, so gauge matters more than brand alone.";
  return "This path keeps you near the normal starting range for your instrument and tuning.";
}

function feelToneTrustNote(product, tags) {
  if (tags.includes("feel-light")) return "Because you asked for an easier feel, lighter gauges are favored before louder or firmer options.";
  if (tags.includes("feel-firm")) return "Because you asked for more resistance, firmer gauges are favored over the easiest fretting feel.";
  if (tags.includes("feel-smooth") || product.tags.includes("flatwound")) return "Smoother-feeling strings can reduce finger noise and soften the attack, but they may feel less lively.";
  if (tags.includes("tone-bright")) return "A brighter goal points toward strings with more attack, snap, or shimmer.";
  if (tags.includes("tone-warm") || tags.includes("tone-vintage")) return "A warmer goal points toward a rounder sound with less sharp top-end bite.";
  return "Balanced answers keep the result near the practical middle instead of chasing an extreme tone.";
}

function buyingTrustNote(product, tags) {
  if (tags.includes("buy-value")) return "For value picks, compare pack count and seller details; the cheapest listing is not always the cheapest set.";
  if (tags.includes("buy-coated")) return "Coated strings are usually chosen for longer useful life, but the feel and price can differ from uncoated strings.";
  if (tags.includes("buy-uncoated")) return "Uncoated strings usually feel familiar and cost less, but they may lose their fresh sound sooner.";
  if (tags.includes("buy-durable")) return "If strings repeatedly break in the same place, inspect the guitar contact point before assuming a different pack will fix it.";
  if (product.tags.includes("premium")) return "Premium picks may be worth it for feel or stability, but they are not automatically better for every player.";
  return "Confirm gauge, material, pack count, seller, and return terms before buying.";
}

function nextAdjustmentNote(product, tags) {
  if (product.tags.includes("feel-light")) return "If it buzzes or feels too loose, move one gauge heavier next time or have the setup checked.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "If it feels like too much work, move one step lighter before changing brands completely.";
  }
  if (product.tags.includes("coated") || tags.includes("buy-coated")) {
    return "If the coated feel is not for you, try a similar uncoated gauge before changing tension.";
  }
  if (product.tags.includes("flatwound") || tags.includes("feel-smooth")) {
    return "If the tone feels too dark, compare a roundwound or brighter material in the same gauge range.";
  }
  if (tags.includes("tone-bright")) return "If the guitar sounds too sharp, try a warmer material or coated set before changing gauge.";
  if (tags.includes("tone-warm") || tags.includes("tone-vintage")) return "If the guitar sounds too muted, try a brighter material in the same gauge first.";
  if (tags.includes("buy-value")) return "If this set feels close, keep the gauge and compare multi-packs or coated versions next.";
  return "If it is close but not perfect, change one variable next time: gauge, material, or coating.";
}

function personalNoteCard(item) {
  return `
    <article class="personal-note-card">
      <span>${escapeHtml(item.label)}</span>
      <p>${escapeHtml(item.text)}</p>
    </article>
  `;
}

function glossaryItems(product) {
  const tags = selectedTags();
  const items = [
    {
      term: "Gauge",
      definition: "String thickness. Lighter usually feels easier; heavier usually gives more tension and support."
    },
    {
      term: "Tension",
      definition: "How tight the strings feel at pitch. Tuning, scale length, and gauge all affect it."
    },
    {
      term: "Material",
      definition: "The wrap/core recipe. It shapes feel, brightness, warmth, noise, and lifespan."
    }
  ];

  if (product?.tags.includes("coated") || tags.includes("buy-coated") || tags.includes("life-long")) {
    items.push({
      term: "Coated",
      definition: "A treated string made to slow grime and corrosion. It can cost more and feel different."
    });
  } else {
    items.push({
      term: "Uncoated",
      definition: "The familiar fresh-string feel. Often less expensive, but it may go dull sooner."
    });
  }

  if (product?.tags.includes("flatwound") || tags.includes("feel-smooth")) {
    items.push({
      term: "Flatwound",
      definition: "A smoother wrap style with less finger noise and a warmer, less bright attack."
    });
  } else {
    items.push({
      term: "Roundwound",
      definition: "The common textured wrap style with familiar brightness and attack."
    });
  }

  if (tags.some((tag) => ["setup-short", "setup-5bass", "setup-7", "setup-8", "setup-12"].includes(tag))) {
    items.push({
      term: "Set fit",
      definition: "String count, scale length, and instrument type matter. Use a set made for the guitar you have."
    });
  }

  return items.slice(0, 6);
}

function glossaryItem(item) {
  return `
    <div>
      <dt>${escapeHtml(item.term)}</dt>
      <dd>${escapeHtml(item.definition)}</dd>
    </div>
  `;
}

function nextReadLinks() {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const links = [];
  const instrumentGuides = {
    acoustic: { label: "Acoustic guitar strings guide", href: "guides/acoustic-guitar-strings.html" },
    electric: { label: "Electric guitar strings guide", href: "guides/electric-guitar-strings.html" },
    bass: { label: "Bass strings guide", href: "guides/bass-guitar-strings.html" },
    classical: { label: "Classical nylon strings guide", href: "guides/classical-nylon-guitar-strings.html" },
    twelve: { label: "12-string and resonator guide", href: "guides/twelve-string-resonator-strings.html" },
    extended: { label: "Extended range and baritone guide", href: "guides/extended-range-baritone-strings.html" },
    baritone: { label: "Extended range and baritone guide", href: "guides/extended-range-baritone-strings.html" },
    resonator: { label: "12-string and resonator guide", href: "guides/twelve-string-resonator-strings.html" }
  };

  links.push(instrumentGuides[instrument]);
  if (tags.includes("life-long") || tags.includes("buy-uncoated") || tags.includes("buy-coated")) {
    links.push({ label: "Coated vs uncoated strings", href: "guides/coated-vs-uncoated-strings.html" });
  }
  if (tags.some((tag) => ["tone-bright", "tone-warm", "tone-vintage", "tone-balanced"].includes(tag))) {
    links.push({ label: "String materials explained", href: "guides/string-materials.html" });
  }
  links.push({ label: "String gauge and tension guide", href: "guides/string-gauge-guide.html" });
  links.push({ label: "Coated vs uncoated strings", href: "guides/coated-vs-uncoated-strings.html" });
  links.push({ label: "All buying guides", href: "guides/index.html" });

  return uniqueLinks(links).slice(0, 4);
}

function changeDayItems() {
  const instrument = state.answers.instrument;
  const tags = selectedTags();
  const items = [];

  if (instrument === "bass") {
    items.push({
      label: "Bass string winder and cutter",
      copy: "Makes heavier strings faster to remove, install, and trim.",
      search: "bass guitar string winder cutter"
    });
  } else if (instrument === "classical") {
    items.push({
      label: "Classical guitar string winder",
      copy: "Helpful for nylon strings, which take more wraps and retuning.",
      search: "classical guitar string winder"
    });
  } else {
    items.push({
      label: "String winder and cutter",
      copy: "Speeds up the change and trims string ends cleanly.",
      search: "guitar string winder cutter"
    });
  }

  items.push({
    label: instrument === "bass" ? "Clip-on bass tuner" : "Clip-on tuner",
    copy: "Useful while new strings stretch, settle, and need quick retuning.",
    search: instrument === "bass" ? "clip on bass tuner" : "clip on guitar tuner"
  });

  if (tags.includes("life-long")) {
    items.push({
      label: "String cleaner cloth",
      copy: "Wiping strings after playing helps long-life sets stay fresher.",
      search: "guitar string cleaner cloth"
    });
  } else if (instrument === "classical") {
    items.push({
      label: "Guitar microfiber cloth",
      copy: "Keeps the top, tuners, and strings clean without harsh treatment.",
      search: "guitar microfiber cloth"
    });
  } else {
    items.push({
      label: "Microfiber cloth",
      copy: "Wipe strings and hardware after playing to slow grime buildup.",
      search: "guitar microfiber cloth"
    });
  }

  return items;
}

function changeDayCard(item) {
  return `
    <a class="change-day-card" href="${amazonUrl(item.search)}" target="_blank" rel="sponsored nofollow noopener">
      <span>${escapeHtml(item.label)}</span>
      <small>${escapeHtml(item.copy)}</small>
    </a>
  `;
}

function getRecommendations() {
  const tags = selectedTags();
  const instrument = state.answers.instrument;
  const scored = products
    .filter((product) => product.instruments.includes(instrument))
    .filter((product) => passesSetupGuardrails(product, tags))
    .map((product) => ({ product, score: scoreProduct(product, tags) }))
    .sort((a, b) => b.score - a.score || b.product.base - a.product.base);

  const picks = scored.length ? [scored[0]] : [];
  while (picks.length < 3 && picks.length < scored.length) {
    const nextPick = scored
      .filter((item) => !picks.some((pick) => pick.product.id === item.product.id))
      .map((item) => ({ ...item, adjustedScore: diversityAdjustedScore(item, picks) }))
      .sort((a, b) => b.adjustedScore - a.adjustedScore || b.score - a.score)[0];

    picks.push(nextPick);
  }

  return picks.slice(0, 3);
}

function passesSetupGuardrails(product, tags) {
  const requiredExactTags = [
    "setup-7",
    "setup-8",
    "setup-4bass",
    "setup-5bass",
    "setup-short",
    "setup-12",
    "setup-baritone-b",
    "setup-acoustic-baritone",
    "setup-square"
  ];

  if (!requiredExactTags.every((tag) => !tags.includes(tag) || product.tags.includes(tag))) return false;

  const needsLowTuningSupport = tags.some((tag) => ["setup-low", "setup-down", "style-heavy", "style-slide"].includes(tag));
  if (needsLowTuningSupport && product.tags.includes("feel-light") && !tags.includes("feel-light")) return false;
  if (tags.includes("setup-low") && !product.tags.some((tag) => ["setup-low", "setup-down", "feel-firm"].includes(tag))) return false;
  if (tags.includes("style-slide") && product.tags.includes("feel-light")) return false;
  if (tags.includes("setup-square") && !product.tags.includes("feel-firm")) return false;

  return true;
}

function diversityAdjustedScore(item, picks) {
  const product = item.product;
  const sameBrandCount = picks.filter((pick) => pick.product.brand === product.brand).length;
  const signatures = picks.map((pick) => productSignature(pick.product));
  let adjusted = item.score;

  if (!sameBrandCount) adjusted += 10;
  if (sameBrandCount >= 2) adjusted -= 18;
  if (!signatures.includes(productSignature(product))) adjusted += 8;
  if (product.tags.includes("coated") && !picks.some((pick) => pick.product.tags.includes("coated"))) adjusted += 5;
  if (product.tags.includes("flatwound") && !picks.some((pick) => pick.product.tags.includes("flatwound"))) adjusted += 5;
  if (product.tags.includes("value") && !picks.some((pick) => pick.product.tags.includes("value"))) adjusted += 3;
  if (product.tags.includes("premium") && !picks.some((pick) => pick.product.tags.includes("premium"))) adjusted += 3;

  return adjusted;
}

function productSignature(product) {
  if (product.tags.includes("flatwound")) return "flatwound";
  if (product.tags.includes("coated")) return "coated";
  if (product.tags.includes("tone-warm")) return "warm";
  if (product.tags.includes("tone-bright")) return "bright";
  if (product.tags.includes("feel-light")) return "light";
  if (product.tags.includes("feel-firm")) return "firm";
  return "standard";
}

function scoreProduct(product, tags) {
  let score = product.base || 0;

  tags.forEach((tag) => {
    if (product.tags.includes(tag)) {
      score += tag.startsWith("setup-") ? 16 : 11;
    }
  });

  if (tags.includes("style-everyday") && product.tags.includes("value")) score += 4;
  if (tags.includes("style-beginner") && product.tags.includes("feel-light")) score += 12;
  if (tags.includes("style-beginner") && product.tags.includes("feel-firm") && !tags.includes("setup-low")) score -= 8;
  if (tags.includes("style-gigging") && product.tags.includes("life-long")) score += 14;
  if (tags.includes("style-recording") && product.tags.includes("premium")) score += 4;
  if (tags.includes("style-heavy") && product.tags.includes("feel-firm")) score += 10;
  if (tags.includes("style-jazz") && product.tags.includes("flatwound")) score += 14;
  if (tags.includes("style-slide") && product.tags.includes("feel-firm")) score += 10;
  if (tags.includes("feel-light") && product.tags.includes("feel-firm")) score -= 10;
  if (tags.includes("feel-firm") && product.tags.includes("feel-light")) score -= 8;
  if (tags.includes("setup-drop") && product.tags.includes("setup-drop")) score += 6;
  if (tags.includes("setup-down") && product.tags.includes("setup-down")) score += 8;
  if (tags.includes("setup-low") && product.tags.includes("setup-low")) score += 12;
  if (tags.includes("setup-low") && product.tags.includes("feel-light")) score -= 18;
  if (tags.includes("life-long") && product.tags.includes("coated")) score += 10;
  if (tags.includes("life-long") && !product.tags.includes("life-long")) score -= 6;
  if (tags.includes("buy-value") && product.tags.includes("value")) score += 12;
  if (tags.includes("buy-value") && product.tags.includes("premium")) score -= 8;
  if (tags.includes("buy-uncoated") && product.tags.includes("coated")) score -= 18;
  if (tags.includes("buy-uncoated") && !product.tags.includes("coated")) score += 5;
  if (tags.includes("buy-coated") && product.tags.includes("coated")) score += 18;
  if (tags.includes("buy-coated") && !product.tags.includes("life-long")) score -= 8;
  if (tags.includes("buy-durable") && product.tags.includes("life-long")) score += 12;
  if (tags.includes("buy-durable") && product.tags.includes("premium")) score += 4;
  if (tags.includes("buy-durable") && product.tags.includes("value") && !product.tags.includes("life-long")) score -= 3;
  if (tags.includes("setup-low") && !product.tags.includes("setup-low") && !product.tags.includes("feel-firm")) score -= 24;
  if (tags.includes("setup-5bass") && !product.tags.includes("setup-5bass")) score -= 36;
  if (tags.includes("setup-short") && !product.tags.includes("setup-short")) score -= 10;
  if (tags.includes("setup-8") && !product.tags.includes("setup-8")) score -= 34;
  if (tags.includes("setup-acoustic-baritone") && !product.tags.includes("setup-acoustic-baritone")) score -= 28;
  if (tags.includes("setup-flamenco") && !product.tags.includes("setup-flamenco")) score -= 16;
  if (tags.includes("setup-square") && !product.tags.includes("setup-square")) score -= 10;

  return score;
}

function fitExplanationText(product) {
  return `${gaugeFitText(product)} ${materialFitText(product)}`;
}

function toneFeelFitText(product) {
  const tags = selectedTags();
  if (product.tags.includes("flatwound")) {
    return "The smoother flatwound feel reduces finger noise and rounds off the attack, which is why it appears for warm or vintage-leaning answers.";
  }
  if (product.tags.includes("coated") || tags.includes("buy-coated") || tags.includes("life-long")) {
    return "The longer-life choice favors strings that resist dullness, with the tradeoff that coated strings can feel a little different.";
  }
  if (product.tags.includes("feel-light") || tags.includes("feel-light")) {
    return "The easier feel keeps fretting and bending more relaxed before chasing maximum volume or tension.";
  }
  if (product.tags.includes("feel-firm") || tags.includes("feel-firm") || tags.includes("setup-low")) {
    return "The firmer feel gives the strings more support for low tuning, stronger attack, or slide.";
  }
  if (product.tags.includes("tone-bright") || tags.includes("tone-bright")) {
    return "The brighter voice adds snap, shimmer, and pick definition without changing into a specialized set.";
  }
  if (product.tags.includes("tone-warm") || product.tags.includes("tone-vintage") || tags.includes("tone-warm")) {
    return "The warmer voice softens the top end and keeps the sound rounder under the fingers.";
  }
  return "The tone and feel stay near the practical middle, which is usually the safest first move when you are not chasing an extreme.";
}

function gaugeFitText(product) {
  const gauge = product.gauge;

  if (product.tags.includes("nylon")) {
    return `The ${gauge} tension choice fits classical-style guitars, where tension matters more than steel-string gauge numbers.`;
  }
  if (product.tags.includes("setup-12")) {
    return `The ${gauge} set keeps paired 12-string courses in a playable range.`;
  }
  if (product.tags.includes("setup-5bass")) {
    return `The ${gauge} set includes the low string a five-string bass needs.`;
  }
  if (product.tags.includes("setup-short")) {
    return `The ${gauge} set is meant for the shorter speaking length of a short-scale bass.`;
  }
  if (product.tags.includes("setup-8")) {
    return `The ${gauge} set is built around the extra low strings of an 8-string guitar.`;
  }
  if (product.tags.includes("setup-7")) {
    return `The ${gauge} set is built around the extra low string of a 7-string guitar.`;
  }
  if (product.tags.includes("setup-low") || product.tags.includes("feel-firm")) {
    return `The ${gauge} gauge gives more support for lower tuning, harder picking, or slide.`;
  }
  if (product.tags.includes("feel-light")) {
    return `The ${gauge} gauge keeps the feel easier for fretting, bending, or long practice sessions.`;
  }

  return `The ${gauge} gauge stays near a familiar middle for this instrument.`;
}

function materialFitText(product) {
  const material = product.material;

  if (product.tags.includes("coated")) {
    return `The ${material} material is the longer-life route, with a feel that can differ from uncoated strings.`;
  }
  if (product.tags.includes("flatwound")) {
    return `The ${material} construction points toward smoother feel, lower finger noise, and a warmer edge.`;
  }
  if (product.tags.includes("nylon")) {
    return `The ${material} construction is appropriate for nylon/classical guitars.`;
  }
  if (product.tags.includes("tone-warm") || product.tags.includes("tone-vintage")) {
    return `The ${material} material leans toward a warmer or rounder voice.`;
  }
  if (product.tags.includes("tone-bright")) {
    return `The ${material} material helps keep attack and clarity present.`;
  }

  return `The ${material} material is a familiar, broadly useful starting point.`;
}

function recommendationCard(product, score, index, topScore, topProduct) {
  const role = roleLabel(product, index);
  const reasons = buildReasons(product);
  const tags = displayTags(product);
  const visual = visualClass(product);
  const bestFor = bestForText(product, index);
  const chooseIf = chooseIfText(product, index);
  const tradeoff = tradeoffText(product, index);
  const alternate = alternateHintText(product, index, topProduct);
  const match = matchStrength(score, topScore, index);

  return `
    <article class="recommendation-card${index === 0 ? " is-featured" : ""}">
      <div class="product-visual ${escapeHtml(visual)}" aria-hidden="true">
        <span></span>
      </div>
      <p class="card-label">${escapeHtml(role)}</p>
      <div class="match-meter" aria-label="${escapeHtml(match.label)}">
        <span class="match-meter-text">${escapeHtml(match.label)}</span>
        <span class="match-meter-track"><span style="width: ${match.percent}%"></span></span>
      </div>
      <div>
        <h3>${escapeHtml(product.name)}</h3>
        <p class="product-meta">${escapeHtml(product.gauge)} | ${escapeHtml(product.material)}</p>
      </div>
      <div>
        <p class="fit-explanation"><strong>Why this gauge/material fits:</strong> ${escapeHtml(fitExplanationText(product))}</p>
        <p class="best-for"><strong>Best for:</strong> ${escapeHtml(bestFor)}</p>
        <p class="choose-if"><strong>Choose this if:</strong> ${escapeHtml(chooseIf)}</p>
        <p class="card-tradeoff"><strong>Tradeoff:</strong> ${escapeHtml(tradeoff)}</p>
        ${alternate ? `<p class="alternate-hint"><strong>Alternate:</strong> ${escapeHtml(alternate)}</p>` : ""}
        <ul class="why-list">
          ${reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </div>
      <a class="buy-link" href="${amazonUrl(product.search)}" target="_blank" rel="sponsored nofollow noopener" aria-label="Search Amazon for ${escapeHtml(product.name)}. Paid affiliate search link.">
        Search Amazon for this string set
      </a>
    </article>
  `;
}

function alternateHintText(product, index, topProduct) {
  if (index > 0 && topProduct && product.id !== topProduct.id) {
    return `Compare against ${topProduct.name} if you want the safest first stop instead.`;
  }

  return "";
}

function compareCard(product, index) {
  return `
    <div class="compare-item">
      <span>${escapeHtml(roleLabel(product, index))}</span>
      <strong>${escapeHtml(product.name)}</strong>
      <small>${escapeHtml(product.gauge)}. ${escapeHtml(sentenceCase(bestForText(product, index)))}.</small>
      <small><b>Tradeoff:</b> ${escapeHtml(tradeoffText(product, index))}</small>
    </div>
  `;
}

function tradeoffText(product, index) {
  if (index === 0) return topPickTradeoffText(product);
  if (product.tags.includes("coated")) return "Longer life, usually a different feel and higher price.";
  if (product.tags.includes("flatwound")) return "Smoother and warmer, with less bright edge.";
  if (product.tags.includes("feel-light")) return "Easier feel, but less tension for hard picking or low tuning.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "More control, but harder work for the fretting hand.";
  }
  if (product.tags.includes("tone-bright")) return "More snap and shimmer, but can sound sharp on bright guitars.";
  if (product.tags.includes("tone-warm")) return "Rounder voice, but less sparkle and bite.";
  if (product.tags.includes("premium")) return "Refined feel, but less budget-friendly.";
  return "Useful alternate if the top pick is unavailable.";
}

function topPickTradeoffText(product) {
  if (product.tags.includes("coated")) return "Longer life usually means a higher price and a slightly different feel.";
  if (product.tags.includes("flatwound")) return "Smoother and warmer, but less fresh-string snap.";
  if (product.tags.includes("feel-light")) return "Easier feel, but not the tightest option for hard picking or low tuning.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "More control, but more work for the fretting hand.";
  }
  if (product.tags.includes("premium")) return "More refined or stable, but less budget-friendly.";
  if (product.tags.includes("value")) return "Practical and easy to replace, but not the most specialized choice.";
  return "Safest first stop; not always the most specialized set.";
}

function matchStrength(score, topScore, index) {
  if (index === 0) return { label: "Strongest match", percent: 96 };

  const ratio = topScore > 0 ? score / topScore : 0.76;
  if (ratio >= 0.9) return { label: "Very close alternate", percent: 88 };
  if (ratio >= 0.78) return { label: "Good alternate", percent: 78 };
  return { label: "Specialty alternate", percent: 68 };
}

function bestForText(product, index) {
  if (index === 0) return bestAudienceText(product);
  if (product.tags.includes("coated")) return "longer string life and fewer string changes";
  if (product.tags.includes("flatwound")) return "smooth feel, lower noise, and a warmer attack";
  if (product.tags.includes("feel-light")) return "easier fretting, bends, or lighter touch";
  if (product.tags.includes("feel-firm")) return "lower tunings, heavier attack, or more control";
  if (product.tags.includes("tone-bright")) return "extra clarity, snap, shimmer, or pick definition";
  if (product.tags.includes("tone-warm")) return "a warmer, rounder, less sharp voice";
  if (product.tags.includes("premium")) return "players who want a more refined or durable set";
  return "a familiar alternate if the top pick is not available";
}

function bestAudienceText(product) {
  if (product.tags.includes("coated")) return "players who want fewer string changes and do not mind paying more";
  if (product.tags.includes("flatwound")) return "players who want smoother feel, lower noise, and a warmer attack";
  if (product.tags.includes("feel-light")) return "players who want easier fretting, bending, or a lighter touch";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "players who need low-tuning support, firmer tension, or stronger slide response";
  }
  if (product.tags.includes("tone-bright")) return "players who want extra clarity, snap, shimmer, or pick definition";
  if (product.tags.includes("tone-warm") || product.tags.includes("tone-vintage")) {
    return "players who want a warmer, rounder, less sharp voice";
  }
  if (product.tags.includes("premium")) return "players who value feel and stability over the lowest price";
  if (product.tags.includes("value")) return "players who want a practical, easy-to-replace starting set";
  return "players who want the safest first choice from these answers";
}

function chooseIfText(product, index) {
  if (index === 0) return "you want the lowest-risk first set for this guitar.";
  if (product.tags.includes("coated")) return "you would rather change strings less often.";
  if (product.tags.includes("flatwound")) return "you want a smoother feel with less finger noise.";
  if (product.tags.includes("feel-light")) return "your guitar feels stiff or your fingers get tired.";
  if (product.tags.includes("feel-firm") || product.tags.includes("setup-low")) {
    return "low tuning, slide, or hard picking feels too floppy.";
  }
  if (product.tags.includes("tone-bright")) return "your guitar sounds dark or needs more snap.";
  if (product.tags.includes("tone-warm")) return "your guitar sounds too bright or sharp.";
  if (product.tags.includes("premium")) return "feel and stability matter more than the lowest price.";
  return "the top pick is unavailable or you want another trusted route.";
}

function visualClass(product) {
  const instrument = product.instruments[0] || "guitar";
  const finish = product.tags.includes("coated")
    ? "visual-coated"
    : product.tags.includes("flatwound")
      ? "visual-smooth"
      : product.tags.includes("tone-warm")
        ? "visual-warm"
        : product.tags.includes("tone-bright")
          ? "visual-bright"
          : "visual-standard";

  return `visual-${instrument} ${finish}`;
}

function buildReasons(product) {
  const tags = selectedTags();
  const matched = tags
    .filter((tag) => product.tags.includes(tag) && tagReasons[tag])
    .map((tag) => tagReasons[tag]);

  return unique([product.blurb, ...matched]).slice(0, 2);
}

function displayTags(product) {
  const tags = [];
  if (product.tags.includes("coated")) tags.push("Long life");
  if (product.tags.includes("flatwound")) tags.push("Flatwound");
  if (product.tags.includes("feel-light")) tags.push("Easy feel");
  if (product.tags.includes("feel-firm")) tags.push("Firm feel");
  if (product.tags.includes("tone-bright")) tags.push("Bright");
  if (product.tags.includes("tone-warm")) tags.push("Warm");
  if (product.tags.includes("tone-vintage")) tags.push("Vintage");
  if (product.tags.includes("premium")) tags.push("Premium");
  if (product.tags.includes("value")) tags.push("Workhorse");
  return tags.slice(0, 4);
}

function resultTitle(instrumentChoice) {
  const titles = {
    electric: "Electric 6-string picks",
    extended: "Electric 7/8-string picks",
    acoustic: "Acoustic guitar string picks",
    twelve: "Acoustic 12-string picks",
    classical: "Classical / nylon string picks",
    bass: "Bass string picks",
    baritone: "Baritone guitar string picks",
    resonator: "Resonator / slide string picks"
  };

  return titles[instrumentChoice?.value] || "Your string picks";
}

function roleLabel(product, index) {
  if (index === 0) return "Best fit";
  if (product.tags.includes("life-long")) return "Long-life pick";
  if (product.tags.includes("flatwound")) return "Smooth option";
  if (product.tags.includes("feel-light")) return "Easier feel";
  if (product.tags.includes("tone-warm")) return "Warmer voice";
  if (product.tags.includes("tone-bright")) return "Brighter voice";
  if (product.tags.includes("premium")) return "Premium pick";
  return "Also try";
}

function amazonUrl(query) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(AFFILIATE_TAG)}`;
}

function resultUrl() {
  const url = new URL(window.location.href);
  questions.forEach((question) => {
    if (state.answers[question.id]) {
      url.searchParams.set(question.id, state.answers[question.id]);
    } else {
      url.searchParams.delete(question.id);
    }
  });
  url.hash = "results";
  return url.toString();
}

function updateResultUrl() {
  try {
    window.history.replaceState(null, "", resultUrl());
  } catch (error) {
    // Some local file previews restrict history updates; sharing still works from the copy button.
  }
}

function clearResultUrl() {
  try {
    const url = new URL(window.location.href);
    questions.forEach((question) => url.searchParams.delete(question.id));
    if (url.hash === "#results") url.hash = "";
    window.history.replaceState(null, "", url.toString());
  } catch (error) {
    // URL cleanup is a convenience only.
  }
}

function loadAnswersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const answers = {};

  for (const question of questions) {
    const value = params.get(question.id);
    if (!value) {
      if (question.id === "buying") {
        answers[question.id] = "value";
        continue;
      }
      return false;
    }

    const choices = question.getChoices ? question.getChoices(answers) : question.choices;
    if (!choices.some((choice) => choice.value === value)) return false;
    answers[question.id] = value;
  }

  state.answers = answers;
  state.stepIndex = questions.length - 1;
  return true;
}

function choiceForAnswers(question, answers) {
  const choices = question.getChoices ? question.getChoices(answers) : question.choices;
  return choices.find((choice) => choice.value === answers[question.id]);
}

function answersAreComplete(answers) {
  return questions.every((question) => Boolean(answers[question.id]) && Boolean(choiceForAnswers(question, answers)));
}

function readSavedSetup() {
  try {
    const raw = window.localStorage.getItem(SAVED_SETUP_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || !answersAreComplete(saved.answers || {})) return null;
    return saved;
  } catch (error) {
    return null;
  }
}

function writeSavedSetup(answers) {
  try {
    window.localStorage.setItem(SAVED_SETUP_KEY, JSON.stringify({
      answers,
      savedAt: Date.now()
    }));
    return true;
  } catch (error) {
    return false;
  }
}

function removeSavedSetup() {
  try {
    window.localStorage.removeItem(SAVED_SETUP_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

function savedSetupSummary(answers) {
  return ["instrument", "setup", "feel", "voice"]
    .map((id) => {
      const question = questions.find((item) => item.id === id);
      const choice = question ? choiceForAnswers(question, answers) : null;
      return choice ? cleanLabel(choice.label) : "";
    })
    .filter(Boolean)
    .join(" | ");
}

function renderSavedSetup() {
  const saved = readSavedSetup();
  if (!elements.savedSetup) return;

  elements.savedSetup.hidden = !saved;
  if (saved) {
    elements.savedSetupSummary.textContent = savedSetupSummary(saved.answers);
  }
}

function saveCurrentSetup() {
  if (!answersAreComplete(state.answers)) {
    setResultsStatus("Finish the picker before saving this setup.");
    return;
  }

  const saved = writeSavedSetup({ ...state.answers });
  renderSavedSetup();
  setResultsStatus(saved ? "Saved this setup on this device." : "This browser blocked saving, but you can still copy your picks.");
}

function useSavedSetup() {
  const saved = readSavedSetup();
  if (!saved) {
    renderSavedSetup();
    return;
  }

  state.answers = { ...saved.answers };
  state.stepIndex = questions.length - 1;
  renderQuestion({ focusTitle: true });
  renderResults({ behavior: "smooth" });
  setResultsStatus("Loaded your saved setup.");
}

function clearSavedSetup() {
  removeSavedSetup();
  renderSavedSetup();

  if (elements.results.hidden) {
    elements.questionHint.textContent = "Saved setup cleared. Choose the closest answer to start again.";
    return;
  }

  setResultsStatus("Saved setup cleared.");
}

async function copyResults() {
  const recommendations = getRecommendations();
  const text = resultCopyText(recommendations);
  const copied = await copyText(text);

  setResultsStatus(copied ? "Copied picks and shareable result link." : "Copy did not work here, but the shareable result link is in the address bar.");
}

function resultCopyText(recommendations) {
  const instrumentChoice = getChoice("instrument", state.answers.instrument);
  const answerLine = questions
    .map((question) => {
      const choice = getChoice(question.id, state.answers[question.id]);
      return choice ? `${question.title} ${cleanLabel(choice.label)}` : "";
    })
    .filter(Boolean)
    .join(" | ");

  const pickLines = recommendations.map((item, index) => {
    const product = item.product;
    return `${index + 1}. ${product.name} (${product.gauge}) - ${bestForText(product, index)}. Amazon search: ${amazonUrl(product.search)}`;
  });
  const checkLines = beforeBuyItems().map((item) => `- ${item}`);

  return [
    `String Counter picks for ${instrumentChoice ? instrumentChoice.label : "your guitar"}`,
    "",
    `Answers: ${answerLine}`,
    "",
    ...pickLines,
    "",
    "Before buying:",
    ...checkLines,
    "",
    `Result link: ${resultUrl()}`,
    "Paid Amazon search links may earn from qualifying purchases."
  ].join("\n");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fall back to the older copy path below.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }
  textarea.remove();
  return copied;
}

function setResultsStatus(message) {
  window.clearTimeout(statusTimer);
  elements.resultsStatus.textContent = message;
  if (message) {
    statusTimer = window.setTimeout(() => {
      elements.resultsStatus.textContent = "";
    }, 3600);
  }
}

function cleanLabel(label) {
  return String(label).replace(/\s*\/\s*Not sure$/i, "");
}

function sentenceCase(value) {
  const text = String(value);
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function uniqueLinks(links) {
  const seen = new Set();
  return links.filter(Boolean).filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

elements.next.addEventListener("click", nextStep);
elements.back.addEventListener("click", previousStep);
elements.reset.addEventListener("click", resetPicker);
elements.copyResults.addEventListener("click", copyResults);
elements.saveSetup.addEventListener("click", saveCurrentSetup);
elements.useSavedSetup.addEventListener("click", useSavedSetup);
elements.clearSavedSetup.addEventListener("click", clearSavedSetup);
elements.edit.addEventListener("click", () => editAnswersFromStep(0));
elements.answerSummary.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  editAnswersFromStep(Number(button.dataset.step));
});

const loadedSharedResult = loadAnswersFromUrl();
renderQuestion();
renderSavedSetup();
if (loadedSharedResult) {
  renderResults({ behavior: "auto" });
}
