const song = (title, streams, duration, image) => ({
  title,
  streams,
  duration,
  image,
});

const release = (title, year, type, image) => ({
  title,
  year,
  type,
  image,
});

export const artistProfiles = {
  // THE RIDLEYS
  "the-ridleys": {
    slug: "the-ridleys",
    name: "The Ridleys",
    image: "/kgym.png",
    accent: "#76543f",
    monthlyListeners: "175,284",
    popularSongs: [
      song("KYGM", "2,891,442", "4:12", "/kgym.png"),
      song("Be With You", "1,824,201", "3:48", "/kgym.png"),
      song("All These Things", "1,204,807", "4:06", "/kgym.png"),
    ],
    discography: {
      albums: [
        release("All These Things I Could Never Say", "2024", "Album", "/kgym.png"),
        release("Reflections", "2022", "Album", "/kgym.png"),
      ],
      singles: [
        release("KYGM", "2024", "Single", "/kgym.png"),
        release("Be With You", "2023", "Single", "/kgym.png"),
      ],
    },
    bio: "The Ridleys bring warm harmonies, intimate songwriting, and a bright indie-pop sound to every story they tell.",
  },
  // ARTHUR NERY
  "arthur-nery": {
    slug: "arthur-nery",
    name: "Arthur Nery",
    image: "/isalang.png",
    accent: "#694d43",
    monthlyListeners: "1,186,930",
    popularSongs: [
      song("Isa lang", "11,390,452", "4:18", "/isalang.png"),
      song("Pagsamo", "8,721,090", "4:14", "/isalang.png"),
      song("Higa", "5,403,811", "4:24", "/isalang.png"),
    ],
    discography: {
      albums: [
        release("Letters Never Sent", "2023", "Album", "/isalang.png"),
        release("Letters Never Sent: Deluxe", "2024", "Album", "/isalang.png"),
      ],
      singles: [
        release("Isa lang", "2024", "Single", "/isalang.png"),
        release("Higa", "2023", "Single", "/isalang.png"),
      ],
    },
    bio: "Arthur Nery is a Filipino singer-songwriter known for expressive vocals and soulful pop songs about love and longing.",
  },
  // TAYLOR SWIFT
  "taylor-swift": {
    slug: "taylor-swift",
    name: "Taylor Swift",
    image: "/taylor.png",
    accent: "#725c52",
    monthlyListeners: "92,814,611",
    popularSongs: [
      song("Lover", "2,148,105,932", "3:41", "/lover.png"),
      song("Cruel Summer", "2,003,771,145", "2:58", "/lover.png"),
      song("Anti-Hero", "1,822,650,301", "3:20", "/lover.png"),
    ],
    discography: {
      albums: [
        release("Lover", "2019", "Album", "/lover.png"),
        release("The Tortured Poets Department", "2024", "Album", "/lover.png"),
      ],
      singles: [
        release("Lover", "2019", "Single", "/lover.png"),
        release("Fortnight", "2024", "Single", "/lover.png"),
      ],
    },
    bio: "Taylor Swift is a singer-songwriter whose vivid storytelling travels across country, pop, folk, and alternative sounds.",
  },
  // ARIANA GRANDE
  "ariana-grande": {
    slug: "ariana-grande",
    name: "Ariana Grande",
    image: "/ariana.png",
    accent: "#785c66",
    monthlyListeners: "83,512,074",
    popularSongs: [
      song("Hate that I made you love me", "421,894", "3:32", "/hate.png"),
      song("we can't be friends (wait for your love)", "1,226,420,410", "3:48", "/hate.png"),
      song("Into You", "1,149,551,602", "4:04", "/hate.png"),
    ],
    discography: {
      albums: [
        release("eternal sunshine", "2024", "Album", "/ariana.png"),
        release("Positions", "2020", "Album", "/ariana.png"),
      ],
      singles: [
        release("Hate that I made you love me", "2024", "Single", "/hate.png"),
        release("yes, and?", "2024", "Single", "/ariana.png"),
      ],
    },
    bio: "Ariana Grande is a multi-platinum vocalist celebrated for her agile range, polished pop writing, and unmistakable tone.",
  },
  // SHEAN
  shean: {
    slug: "shean",
    name: "SHEAN",
    image: "/SHEAN.png",
    accent: "#516766",
    monthlyListeners: "89,620",
    popularSongs: [
      song("Ako ang bagyo", "1,008,442", "3:49", "/bagyo.png"),
      song("Dahan-dahan", "402,871", "4:01", "/bagyo.png"),
      song("Tahan Na", "281,554", "3:36", "/bagyo.png"),
    ],
    discography: {
      albums: [
        release("Bagyo", "2024", "Album", "/SHEAN.png"),
        release("SHEAN", "2022", "Album", "/SHEAN.png"),
      ],
      singles: [
        release("Ako ang bagyo", "2024", "Single", "/bagyo.png"),
        release("Dahan-dahan", "2023", "Single", "/SHEAN.png"),
      ],
    },
    bio: "SHEAN pairs reflective Filipino songwriting with atmospheric pop arrangements and a voice that keeps every lyric close.",
  },
  // JIN DC
  "jin-dc": {
    slug: "jin-dc",
    name: "Jin DC",
    image: "/tayo.png",
    accent: "#4e6572",
    monthlyListeners: "54,107",
    popularSongs: [
      song("Totoong tayo", "734,202", "3:42", "/tayo.png"),
      song("Babalik", "314,890", "3:58", "/tayo.png"),
      song("Sa'yo", "202,614", "3:35", "/tayo.png"),
    ],
    discography: {
      albums: [
        release("Totoong Tayo", "2024", "Album", "/tayo.png"),
        release("Homebound", "2022", "Album", "/tayo.png"),
      ],
      singles: [
        release("Totoong tayo", "2024", "Single", "/tayo.png"),
        release("Babalik", "2023", "Single", "/tayo.png"),
      ],
    },
    bio: "Jin DC creates gentle, guitar-led pop with honest melodies about finding your way back to the people you love.",
  },
  // OLIVIA RODRIGO
  "olivia-rodrigo": {
    slug: "olivia-rodrigo",
    name: "Olivia Rodrigo",
    image: "/rodrigo.png",
    accent: "#5d6477",
    monthlyListeners: "68,420,118",
    popularSongs: [
      song("The Cure", "498,610", "3:18", "/cure.png"),
      song("drivers license", "1,902,318,442", "4:02", "/cure.png"),
      song("vampire", "1,144,722,608", "3:39", "/cure.png"),
    ],
    discography: {
      albums: [
        release("GUTS", "2023", "Album", "/rodrigo.png"),
        release("SOUR", "2021", "Album", "/rodrigo.png"),
      ],
      singles: [
        release("The Cure", "2024", "Single", "/cure.png"),
        release("vampire", "2023", "Single", "/rodrigo.png"),
      ],
    },
    bio: "Olivia Rodrigo turns sharp teenage feeling into cathartic pop-rock, pairing confessional lyrics with huge, memorable hooks.",
  },
  // ASHE
  ashe: {
    slug: "ashe",
    name: "Ashe",
    image: "/wedding.png",
    accent: "#77694c",
    monthlyListeners: "5,828,442",
    popularSongs: [
      song("Stop The Wedding!", "2,104,221", "3:12", "/wedding.png"),
      song("Moral of the Story", "1,405,622,901", "3:37", "/wedding.png"),
      song("Reckless", "312,840,771", "3:19", "/wedding.png"),
    ],
    discography: {
      albums: [
        release("Willson", "2022", "Album", "/wedding.png"),
        release("Ashlyn", "2021", "Album", "/wedding.png"),
      ],
      singles: [
        release("Stop The Wedding!", "2024", "Single", "/wedding.png"),
        release("Moral of the Story", "2019", "Single", "/wedding.png"),
      ],
    },
    bio: "Ashe writes cinematic pop songs with a sharp sense of humor, a vulnerable perspective, and a voice built for singalongs.",
  },
  // GEHLEE
  gehlee: {
    slug: "gehlee",
    name: "GEHLEE",
    image: "/closer.png",
    accent: "#6a6075",
    monthlyListeners: "412,750",
    popularSongs: [
      song("Closer", "1,981,220", "3:08", "/closer.png"),
      song("Tumbuh", "534,116", "3:41", "/closer.png"),
      song("Aking Pahinga", "288,705", "3:52", "/closer.png"),
    ],
    discography: {
      albums: [
        release("Closer", "2024", "Album", "/closer.png"),
        release("First Light", "2022", "Album", "/closer.png"),
      ],
      singles: [
        release("Closer", "2024", "Single", "/closer.png"),
        release("Tumbuh", "2023", "Single", "/closer.png"),
      ],
    },
    bio: "GEHLEE brings a bright, modern pop sound to songs about connection, confidence, and the rush of discovering your voice.",
  },
  // FITTERKARMA
  fitterkarma: {
    slug: "fitterkarma",
    name: "fitterkarma",
    image: "/f.png",
    accent: "#4f6670",
    monthlyListeners: "38,914",
    popularSongs: [
      song("Kalapastangan", "987,134", "4:09", "/kalapastangan.png"),
      song("Sinta", "274,110", "3:45", "/kalapastangan.png"),
      song("Bituin", "165,905", "4:02", "/kalapastangan.png"),
    ],
    discography: {
      albums: [
        release("Kalapastangan", "2024", "Album", "/f.png"),
        release("Quiet Hours", "2023", "Album", "/f.png"),
      ],
      singles: [
        release("Kalapastangan", "2024", "Single", "/kalapastangan.png"),
        release("Sinta", "2023", "Single", "/f.png"),
      ],
    },
    bio: "fitterkarma makes intimate alternative pop where hazy production and emotionally direct writing meet in the middle.",
  },
  // CUP OF JOE
  "cup-of-joe": {
    slug: "cup-of-joe",
    name: "Cup of Joe",
    image: "/joe.png",
    accent: "#6d573f",
    monthlyListeners: "1,013,447",
    popularSongs: [
      song("Multo", "34,202,114", "4:02", "/multo.png"),
      song("Patutunguhan", "18,492,408", "3:42", "/multo.png"),
      song("Sagada", "12,283,006", "4:11", "/multo.png"),
    ],
    discography: {
      albums: [
        release("Silakbo", "2024", "Album", "/joe.png"),
        release("Cup of Joe", "2023", "Album", "/joe.png"),
      ],
      singles: [
        release("Multo", "2024", "Single", "/multo.png"),
        release("Patutunguhan", "2023", "Single", "/joe.png"),
      ],
    },
    bio: "Cup of Joe blend Filipino pop, rock, and nostalgic storytelling into songs that feel both familiar and completely their own.",
  },
  // CALEIN
  calein: {
    slug: "calein",
    name: "Calein",
    image: "/Umaasa.png",
    accent: "#6f5b66",
    monthlyListeners: "61,280",
    popularSongs: [
      song("Umaasa", "1,327,410", "3:54", "/Umaasa.png"),
      song("Kung Pwede Lang", "426,182", "3:47", "/Umaasa.png"),
      song("Bukas", "205,814", "3:31", "/Umaasa.png"),
    ],
    discography: {
      albums: [
        release("Umaasa", "2024", "Album", "/Umaasa.png"),
        release("Sa Gitna", "2022", "Album", "/Umaasa.png"),
      ],
      singles: [
        release("Umaasa", "2024", "Single", "/Umaasa.png"),
        release("Kung Pwede Lang", "2023", "Single", "/Umaasa.png"),
      ],
    },
    bio: "Calein crafts soft, wistful pop that lingers on the small details of hope, distance, and new beginnings.",
  },
  // TJ MONTERDE
  "tj-monterde": {
    slug: "tj-monterde",
    name: "TJ Monterde",
    image: "/tj.png",
    accent: "#556b63",
    monthlyListeners: "1,248,760",
    popularSongs: [
      song("Palagi", "29,845,120", "4:03", "/palagi.png"),
      song("Hanggang Dito Na Lang", "14,082,445", "4:12", "/palagi.png"),
      song("Ikaw at Ako", "7,524,118", "3:55", "/palagi.png"),
    ],
    discography: {
      albums: [
        release("Sarili Nating Mundo", "2024", "Album", "/tj.png"),
        release("Mga Kuwento", "2021", "Album", "/tj.png"),
      ],
      singles: [
        release("Palagi", "2023", "Single", "/palagi.png"),
        release("Ikaw at Ako", "2022", "Single", "/tj.png"),
      ],
    },
    bio: "TJ Monterde is a Filipino singer-songwriter whose heartfelt ballads celebrate commitment, home, and everyday love.",
  },
  // JENNIE
  jennie: {
    slug: "jennie",
    name: "JENNIE",
    image: "/jennie.png",
    accent: "#735e6b",
    monthlyListeners: "24,671,503",
    popularSongs: [
      song("Like Jennie", "28,410,551", "2:03", "/jenniee.png"),
      song("SOLO", "1,017,543,290", "2:49", "/jenniee.png"),
      song("You & Me", "312,854,902", "2:59", "/jenniee.png"),
    ],
    discography: {
      albums: [
        release("Ruby", "2025", "Album", "/jennie.png"),
        release("SOLO", "2018", "Album", "/jennie.png"),
      ],
      singles: [
        release("Like Jennie", "2025", "Single", "/jenniee.png"),
        release("You & Me", "2023", "Single", "/jenniee.png"),
      ],
    },
    bio: "JENNIE is a South Korean artist whose solo work moves between sleek pop, rap, and expressive, fashion-forward production.",
  },
  // BLACKPINK
  blackpink: {
    slug: "blackpink",
    name: "BLACKPINK",
    image: "/jump.png",
    accent: "#75566e",
    monthlyListeners: "41,529,801",
    popularSongs: [
      song("JUMP", "32,186,440", "2:31", "/jump.png"),
      song("How You Like That", "1,331,624,880", "3:01", "/jump.png"),
      song("DDU-DU DDU-DU", "1,207,410,664", "3:29", "/jump.png"),
    ],
    discography: {
      albums: [
        release("BORN PINK", "2022", "Album", "/jump.png"),
        release("THE ALBUM", "2020", "Album", "/jump.png"),
      ],
      singles: [
        release("JUMP", "2025", "Single", "/jump.png"),
        release("How You Like That", "2020", "Single", "/jump.png"),
      ],
    },
    bio: "BLACKPINK combine bold pop production, hip-hop energy, and four distinct voices into a globally recognized sound.",
  },
  // NIKI
  niki: {
    slug: "niki",
    name: "NIKI",
    image: "/niki.png",
    accent: "#625e71",
    monthlyListeners: "8,931,225",
    popularSongs: [
      song("Every Summertime", "482,905,110", "3:36", "/niki.png"),
      song("La La Lost You", "351,208,772", "3:23", "/niki.png"),
      song("lowkey", "238,610,994", "3:34", "/niki.png"),
    ],
    discography: {
      albums: [
        release("Buzz", "2024", "Album", "/niki.png"),
        release("Nicole", "2022", "Album", "/niki.png"),
      ],
      singles: [
        release("Every Summertime", "2021", "Single", "/niki.png"),
        release("La La Lost You", "2019", "Single", "/niki.png"),
      ],
    },
    bio: "NIKI writes deeply personal pop and R&B, balancing conversational lyrics with elegant melodies and a warm, understated delivery.",
  },
  // BRUNO MARS
  "bruno-mars": {
    slug: "bruno-mars",
    name: "Bruno Mars",
    image: "/bruno.png",
    accent: "#6f4f3a",
    monthlyListeners: "68,106,440",
    popularSongs: [
      song("Die With A Smile", "1,390,800,224", "4:11", "/bruno.png"),
      song("Just the Way You Are", "1,431,822,610", "3:40", "/bruno.png"),
      song("Locked Out of Heaven", "1,176,440,901", "3:53", "/bruno.png"),
    ],
    discography: {
      albums: [
        release("24K Magic", "2016", "Album", "/bruno.png"),
        release("Unorthodox Jukebox", "2012", "Album", "/bruno.png"),
      ],
      singles: [
        release("Die With A Smile", "2024", "Single", "/bruno.png"),
        release("Versace on the Floor", "2016", "Single", "/bruno.png"),
      ],
    },
    bio: "Bruno Mars brings classic soul, funk, pop, and showmanship together in songs made for dancing and singing along.",
  },
  // ROSÉ
  rose: {
    slug: "rose",
    name: "ROSÉ",
    image: "/rose.png",
    accent: "#80616a",
    monthlyListeners: "35,215,440",
    popularSongs: [
      song("APT.", "1,182,440,219", "2:49", "/rose.png"),
      song("On The Ground", "418,221,970", "2:48", "/rose.png"),
      song("Gone", "305,122,885", "3:27", "/rose.png"),
    ],
    discography: {
      albums: [
        release("rosie", "2024", "Album", "/rose.png"),
        release("R", "2021", "Album", "/rose.png"),
      ],
      singles: [
        release("APT.", "2024", "Single", "/rose.png"),
        release("On The Ground", "2021", "Single", "/rose.png"),
      ],
    },
    bio: "ROSÉ pairs a distinctive, emotional voice with luminous pop-rock arrangements and a deeply personal songwriting style.",
  },
  // BILLIE EILISH
  "billie-eilish": {
    slug: "billie-eilish",
    name: "Billie Eilish",
    image: "/billie.png",
    accent: "#526e70",
    monthlyListeners: "78,441,201",
    popularSongs: [
      song("BIRDS OF A FEATHER", "1,482,910,225", "3:30", "/billie.png"),
      song("lovely", "2,001,244,098", "3:20", "/billie.png"),
      song("What Was I Made For?", "1,004,552,338", "3:42", "/billie.png"),
    ],
    discography: {
      albums: [
        release("HIT ME HARD AND SOFT", "2024", "Album", "/billie.png"),
        release("Happier Than Ever", "2021", "Album", "/billie.png"),
      ],
      singles: [
        release("BIRDS OF A FEATHER", "2024", "Single", "/billie.png"),
        release("What Was I Made For?", "2023", "Single", "/billie.png"),
      ],
    },
    bio: "Billie Eilish makes atmospheric pop that turns quiet details, unconventional production, and powerful emotion into an intimate experience.",
  },
  // SOMBR
  sombr: {
    slug: "sombr",
    name: "sombr",
    image: "/sombr.png",
    accent: "#64725f",
    monthlyListeners: "4,118,674",
    popularSongs: [
      song("back to friends", "204,519,883", "3:22", "/sombr.png"),
      song("undressed", "172,902,441", "3:01", "/sombr.png"),
      song("Caroline", "86,404,220", "2:49", "/sombr.png"),
    ],
    discography: {
      albums: [
        release("I Barely Know Her", "2025", "Album", "/sombr.png"),
        release("dc2*", "2024", "Album", "/sombr.png"),
      ],
      singles: [
        release("back to friends", "2024", "Single", "/sombr.png"),
        release("undressed", "2024", "Single", "/sombr.png"),
      ],
    },
    bio: "sombr turns bedroom-pop textures and restless young love into concise, atmospheric songs with an immediate pull.",
  },
  // SZA
  sza: {
    slug: "sza",
    name: "SZA",
    image: "/sza.png",
    accent: "#65735b",
    monthlyListeners: "65,382,910",
    popularSongs: [
      song("Kill Bill", "1,512,880,170", "2:33", "/sza.png"),
      song("Snooze", "1,026,714,890", "3:21", "/sza.png"),
      song("Good Days", "612,337,440", "4:39", "/sza.png"),
    ],
    discography: {
      albums: [
        release("SOS", "2022", "Album", "/sza.png"),
        release("Ctrl", "2017", "Album", "/sza.png"),
      ],
      singles: [
        release("Kill Bill", "2022", "Single", "/sza.png"),
        release("Snooze", "2022", "Single", "/sza.png"),
      ],
    },
    bio: "SZA blends alternative R&B, soul, and hip-hop into candid songs about desire, self-worth, uncertainty, and growth.",
  },
  // DRAKE
  drake: {
    slug: "drake",
    name: "Drake",
    image: "/drake.png",
    accent: "#5e6872",
    monthlyListeners: "73,501,992",
    popularSongs: [
      song("God's Plan", "2,012,415,334", "3:18", "/drake.png"),
      song("One Dance", "2,184,050,774", "2:54", "/drake.png"),
      song("Passionfruit", "1,104,830,230", "4:58", "/drake.png"),
    ],
    discography: {
      albums: [
        release("For All The Dogs", "2023", "Album", "/drake.png"),
        release("Views", "2016", "Album", "/drake.png"),
      ],
      singles: [
        release("God's Plan", "2018", "Single", "/drake.png"),
        release("One Dance", "2016", "Single", "/drake.png"),
      ],
    },
    bio: "Drake moves fluidly between rap, R&B, and melodic pop, building a catalog around sharp observation and memorable hooks.",
  },
  // SILENT SANCTUARY
  "silent-sanctuary": {
    slug: "silent-sanctuary",
    name: "Silent Sanctuary",
    image: "/ss.png",
    accent: "#5e6a66",
    monthlyListeners: "502,418",
    popularSongs: [
      song("Kundiman", "6,281,442", "4:25", "/ss.png"),
      song("Sa'yo", "4,903,804", "4:03", "/ss.png"),
      song("Ikaw Lamang", "3,880,112", "4:18", "/ss.png"),
    ],
    discography: {
      albums: [
        release("Fuchsiang Dahlias", "2024", "Album", "/ss.png"),
        release("Langit Luha", "2015", "Album", "/ss.png"),
      ],
      singles: [
        release("Kundiman", "2024", "Single", "/ss.png"),
        release("Ikaw Lamang", "2015", "Single", "/ss.png"),
      ],
    },
    bio: "Silent Sanctuary are known for emotionally rich Filipino alternative rock, blending strings, poetry, and memorable melodies.",
  },
  // JUSTIN BIEBER
  "justin-bieber": {
    slug: "justin-bieber",
    name: "Justin Bieber",
    image: "/justin.png",
    accent: "#8b765e",
    monthlyListeners: "—",
    popularSongs: [
      song("Baby", "—", "3:34", "/justin.png"),
      song("Sorry", "—", "3:20", "/justin.png"),
      song("Love Yourself", "—", "3:53", "/justin.png"),
    ],
    discography: {
      albums: [
        release("Purpose", "2015", "Album", "/justin.png"),
        release("Justice", "2021", "Album", "/justin.png"),
      ],
      singles: [
        release("Baby", "2010", "Single", "/justin.png"),
        release("Peaches", "2021", "Single", "/justin.png"),
      ],
    },
    bio: "Justin Bieber is a Canadian singer known for pop and R&B songs such as Baby, Sorry, and Love Yourself.",
  },

  // HEV ABI
  "hev-abi": {
    slug: "hev-abi",
    name: "Hev Abi",
    image: "/hevabi.png",
    accent: "#6d6258",
    monthlyListeners: "—",
    popularSongs: [
      song("WELCOME2DTQ", "—", "—", "/hevabi.png"),
      song("ALAMAT", "—", "—", "/hevabi.png"),
      song("Para Sa Streets", "—", "—", "/hevabi.png"),
    ],
    discography: {
      albums: [],
      singles: [
        release("WELCOME2DTQ", "2023", "Single", "/hevabi.png"),
        release("ALAMAT", "2023", "Single", "/hevabi.png"),
      ],
    },
    bio: "Hev Abi is a Filipino rapper known for melodic hip-hop and modern OPM rap.",
  },

  // FLOW G
  "flow-g": {
    slug: "flow-g",
    name: "Flow G",
    image: "/flowg.png",
    accent: "#6c625b",
    monthlyListeners: "—",
    popularSongs: [
      song("Rapstar", "—", "—", "/flowg.png"),
      song("Araw-Araw Love", "—", "—", "/flowg.png"),
      song("Praning", "—", "—", "/flowg.png"),
    ],
    discography: {
      albums: [],
      singles: [
        release("Rapstar", "2023", "Single", "/flowg.png"),
        release("Praning", "2022", "Single", "/flowg.png"),
      ],
    },
    bio: "Flow G is a Filipino rapper known for his sharp delivery and catchy hip-hop songs.",
  },

  // SKUSTA CLEE
  "skusta-clee": {
    slug: "skusta-clee",
    name: "Skusta Clee",
    image: "/skusta.png",
    accent: "#655b56",
    monthlyListeners: "—",
    popularSongs: [
      song("Dance with You", "—", "—", "/skusta.png"),
      song("Zebbiana", "—", "—", "/skusta.png"),
      song("Pauwi Nako", "—", "—", "/skusta.png"),
    ],
    discography: {
      albums: [],
      singles: [
        release("Zebbiana", "2018", "Single", "/skusta.png"),
        release("Pauwi Nako", "2020", "Single", "/skusta.png"),
      ],
    },
    bio: "Skusta Clee is a Filipino rapper and songwriter known for his melodic rap and OPM hip-hop music.",
  },

  // AKON
  akon: {
    slug: "akon",
    name: "Akon",
    image: "/akon.png",
    accent: "#76624f",
    monthlyListeners: "—",
    popularSongs: [
      song("Lonely", "—", "3:55", "/akon.png"),
      song("Smack That", "—", "3:32", "/akon.png"),
      song("Right Now (Na Na Na)", "—", "4:01", "/akon.png"),
    ],
    discography: {
      albums: [
        release("Konvicted", "2006", "Album", "/akon.png"),
        release("Freedom", "2008", "Album", "/akon.png"),
      ],
      singles: [
        release("Lonely", "2005", "Single", "/akon.png"),
        release("Right Now (Na Na Na)", "2008", "Single", "/akon.png"),
      ],
    },
    bio: "Akon is a Senegalese-American singer, songwriter, and producer known for R&B, hip-hop, and pop music.",
  },

  // THE 1975
  "the-1975": {
    slug: "the-1975",
    name: "The 1975",
    image: "/the1975.png",
    accent: "#6c6872",
    monthlyListeners: "—",
    popularSongs: [
      song("About You", "—", "5:26", "/the1975.png"),
      song("Somebody Else", "—", "5:47", "/the1975.png"),
      song("Robbers", "—", "4:14", "/the1975.png"),
    ],
    discography: {
      albums: [
        release("Being Funny in a Foreign Language", "2022", "Album", "/the1975.png"),
        release("I Like It When You Sleep, for You Are So Beautiful Yet So Unaware of It", "2016", "Album", "/the1975.png"),
      ],
      singles: [
        release("About You", "2022", "Single", "/the1975.png"),
        release("Somebody Else", "2016", "Single", "/the1975.png"),
      ],
    },
    bio: "The 1975 are an English band known for alternative rock, synth-pop, and indie pop music.",
  },

  // NE-YO
  "ne-yo": {
    slug: "ne-yo",
    name: "Ne-Yo",
    image: "/neyo.png",
    accent: "#756052",
    monthlyListeners: "—",
    popularSongs: [
      song("So Sick", "—", "3:27", "/neyo.png"),
      song("Because of You", "—", "4:26", "/neyo.png"),
      song("Miss Independent", "—", "3:52", "/neyo.png"),
    ],
    discography: {
      albums: [
        release("In My Own Words", "2006", "Album", "/neyo.png"),
        release("Because of You", "2007", "Album", "/neyo.png"),
      ],
      singles: [
        release("So Sick", "2006", "Single", "/neyo.png"),
        release("Miss Independent", "2008", "Single", "/neyo.png"),
      ],
    },
    bio: "Ne-Yo is an American singer, songwriter, and producer known for his smooth R&B vocals.",
  },

  // ADELE
  adele: {
    slug: "adele",
    name: "Adele",
    image: "/adele.png",
    accent: "#75645b",
    monthlyListeners: "—",
    popularSongs: [
      song("Someone Like You", "—", "4:45", "/adele.png"),
      song("Rolling in the Deep", "—", "3:48", "/adele.png"),
      song("Easy On Me", "—", "3:44", "/adele.png"),
    ],
    discography: {
      albums: [
        release("21", "2011", "Album", "/adele.png"),
        release("30", "2021", "Album", "/adele.png"),
      ],
      singles: [
        release("Rolling in the Deep", "2010", "Single", "/adele.png"),
        release("Easy On Me", "2021", "Single", "/adele.png"),
      ],
    },
    bio: "Adele is an English singer-songwriter known for her powerful vocals and emotional pop ballads.",
  },

  // ED SHEERAN
  "ed-sheeran": {
    slug: "ed-sheeran",
    name: "Ed Sheeran",
    image: "/edsheeran.png",
    accent: "#8a624f",
    monthlyListeners: "—",
    popularSongs: [
      song("Shape of You", "—", "3:53", "/edsheeran.png"),
      song("Perfect", "—", "4:23", "/edsheeran.png"),
      song("Thinking Out Loud", "—", "4:41", "/edsheeran.png"),
    ],
    discography: {
      albums: [
        release("÷ (Divide)", "2017", "Album", "/edsheeran.png"),
        release("=", "2021", "Album", "/edsheeran.png"),
      ],
      singles: [
        release("Shape of You", "2017", "Single", "/edsheeran.png"),
        release("Perfect", "2017", "Single", "/edsheeran.png"),
      ],
    },
    bio: "Ed Sheeran is an English singer-songwriter known for acoustic pop, heartfelt lyrics, and melodic storytelling.",
  },
};

const spotifyProfile = ({
  id,
  image,
  monthlyListeners,
  popularSongs,
  albums,
  singles,
  bio,
}) => ({
  spotifyId: id,
  spotifyUrl: `https://open.spotify.com/artist/${id}`,
  image,
  monthlyListeners,
  popularSongs,
  discography: { albums, singles },
  bio,
});

// THE RIDLEYS
Object.assign(
  artistProfiles["the-ridleys"],
  spotifyProfile({
    id: "03KZ3tIgA3DSCU4o8PahVG",
    image: "https://i.scdn.co/image/ab6761610000e5ebbe646d8cf532c40cd1f4345b",
    monthlyListeners: "1,643,099",
    popularSongs: [
      song("Aphrodite", "51,761,468", "4:19", "https://i.scdn.co/image/ab67616d0000b273867c49a47734da8324874d79"),
      song("Be With You", "30,133,299", "3:48", "https://i.scdn.co/image/ab67616d0000b273c1c8b2aa6366ec5a22298037"),
      song("Someday", "10,112,228", "3:32", "https://i.scdn.co/image/ab67616d0000b273c1c8b2aa6366ec5a22298037"),
    ],
    albums: [
      release("A Little Hope Will Have to Do", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b273a46096ddd888f6827c362829"),
      release("Until I Reach the Sun", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b27372770689763c1f42e2645058"),
    ],
    singles: [
      release("10 Years of Aphrodite (Live Performances)", "2026", "EP", "https://i.scdn.co/image/ab67616d0000b27346a7a8d7a06f14d565a78c48"),
      release("Love Is", "2024", "Single", "https://i.scdn.co/image/ab67616d0000b273b7b827e17460e706384b10ea"),
    ],
    bio: "The Ridleys are an indie-folk band known for heartfelt storytelling and intentional performances, growing from small bar gigs into a major Filipino live act.",
  }),
);

// ARTHUR NERY
Object.assign(
  artistProfiles["arthur-nery"],
  spotifyProfile({
    id: "7uDdl5V5AETSFY7K3muu22",
    image: "https://i.scdn.co/image/ab6761610000e5eb10d982a5505cb9b8777c7006",
    monthlyListeners: "8,882,587",
    popularSongs: [
      song("Palayo Sa Mundo", "105,329,431", "3:40", "https://i.scdn.co/image/ab67616d0000b27336558a5c77443a73d1e1254b"),
      song("Isa lang", "541,270,693", "4:18", "https://i.scdn.co/image/ab67616d0000b2736e17e9e8ed7d466c6d3281fd"),
      song("TAKE ALL THE LOVE", "390,376,449", "4:12", "https://i.scdn.co/image/ab67616d0000b2739092f7a0dff311a64f44345d"),
    ],
    albums: [
      release("Fictions You Produce", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b273454b072eb9a55afa620cd676"),
      release("II: The second", "2024", "Album", "https://i.scdn.co/image/ab67616d0000b273e2f1e9739e761c64fa9b1aa8"),
    ],
    singles: [
      release("Paralisado", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273f5b9d5b5192219d2edead18c"),
      release("Palayo Sa Mundo", "2025", "Single", "https://i.scdn.co/image/ab67616d0000b27336558a5c77443a73d1e1254b"),
    ],
    bio: "Arthur Nery is a modern OPM singer known for genre-blending production, emotionally rich lyrics, smooth vocals, and songs such as Pagsamo and Isa Lang.",
  }),
);

// TAYLOR SWIFT
Object.assign(
  artistProfiles["taylor-swift"],
  spotifyProfile({
    id: "06HL4z0CvFAxyc27GXpf02",
    image: "https://i.scdn.co/image/ab6761610000e5eb12184bdd29403de54cb9d9c7",
    monthlyListeners: "95,890,473",
    popularSongs: [
      song("The Fate of Ophelia", "1,809,790,053", "3:46", "https://i.scdn.co/image/ab67616d0000b273d7812467811a7da6e6a44902"),
      song("Patient Zero", "170,381,392", "3:29", "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1"),
      song("Blank Space", "2,688,869,746", "3:51", "https://i.scdn.co/image/ab67616d0000b27352b2a3824413eefe9e33817a"),
    ],
    albums: [
      release("The Life of a Showgirl: The Encore", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1"),
      release("The Life of a Showgirl + Acoustic Collection", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b273f756bdc2c11a985dc0c06d94"),
    ],
    singles: [
      release("Patient Zero", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b27316bc19366517944ef91c6654"),
      release("I Knew It, I Knew You (From \"Toy Story 5\")", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273e8852f06eca817333d20e60b"),
    ],
    bio: "Taylor Swift is a singer-songwriter whose evolving storytelling has shaped country, pop, folk, and alternative music.",
  }),
);

// ARIANA GRANDE
Object.assign(
  artistProfiles["ariana-grande"],
  spotifyProfile({
    id: "66CXWjxzNUsdJxJ2JdwvnR",
    image: "https://i.scdn.co/image/ab6761610000e5eb68412f2d0177a9ebc265ff58",
    monthlyListeners: "102,485,493",
    popularSongs: [
      song("hate that i made you love me", "647,675,996", "3:32", "https://i.scdn.co/image/ab67616d0000b2738baf677ee2d8dda6cc9fcbd7"),
      song("Santa Tell Me", "1,582,366,660", "3:25", "https://i.scdn.co/image/ab67616d0000b273a1db745e63940bc06985dea5"),
      song("Into You", "2,229,986,773", "4:04", "https://i.scdn.co/image/ab67616d0000b27333342c57a9b2c4e04c97b3f5"),
    ],
    albums: [
      release("petal", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b2738baf677ee2d8dda6cc9fcbd7"),
      release("Dangerous Woman (Tenth Anniversary Edition)", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b2737151e78278fb3e6db94c7132"),
    ],
    singles: [
      release("petal", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b27376d471f97bfca9e9c44edcb6"),
      release("hate that i made you love me", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273786460e2ff0e75fda07a770c"),
    ],
    bio: "Ariana Grande is an American singer, songwriter, and actress celebrated for her four-octave range and polished pop and R&B catalog.",
  }),
);

// SHEAN
Object.assign(
  artistProfiles.shean,
  spotifyProfile({
    id: "254t4pEFzwyr6bnd1GCSKz",
    image: "https://i.scdn.co/image/ab6761610000e5eb0635841a92e5846384c12ced",
    monthlyListeners: "7,888,965",
    popularSongs: [
      song("ako ang bagyo", "57,619,829", "3:49", "https://i.scdn.co/image/ab67616d0000b2738accea63a5492488f764e8fb"),
    ],
    albums: [],
    singles: [
      release("ako ang bagyo", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b2738accea63a5492488f764e8fb"),
    ],
    bio: "SHEAN is a Filipino singer-songwriter pairing deeply personal lyrics with big, emotional pop melodies rooted in self-reflection and self-belief.",
  }),
);

// JIN DC
Object.assign(
  artistProfiles["jin-dc"],
  spotifyProfile({
    id: "4aYM8Vij7I9a2VLcAPJ6Y2",
    image: "https://i.scdn.co/image/ab6761610000e5ebd6450204db180369497dcfdd",
    monthlyListeners: "6,229,259",
    popularSongs: [
      song("Totoong tayo", "69,234,376", "3:42", "https://i.scdn.co/image/ab67616d0000b273b3487463d9f1c75305f69c87"),
      song("Paglisan", "4,183,933", "3:58", "https://i.scdn.co/image/ab67616d0000b2739fac603d5eafc218fdb5b708"),
      song("Kalinaw", "1,222,710", "3:35", "https://i.scdn.co/image/ab67616d0000b27399338de778d51a179d44c59c"),
    ],
    albums: [],
    singles: [
      release("Totoong tayo", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273b3487463d9f1c75305f69c87"),
      release("Paglisan", "2025", "Single", "https://i.scdn.co/image/ab67616d0000b2739fac603d5eafc218fdb5b708"),
    ],
    bio: "Jin DC is an independent Filipino singer-songwriter known for heartfelt, acoustic-driven OPM about love, vulnerability, and relationships.",
  }),
);

// OLIVIA RODRIGO
Object.assign(
  artistProfiles["olivia-rodrigo"],
  spotifyProfile({
    id: "1McMsnEElThX1knmY4oliG",
    image: "https://i.scdn.co/image/ab6761610000e5ebb14eb4dcfd2f3858bed06e44",
    monthlyListeners: "74,719,525",
    popularSongs: [
      song("the cure", "670,150,477", "3:18", "https://i.scdn.co/image/ab67616d0000b2735cf234eeb7a2edf44bf64a46"),
      song("stupid song", "530,009,395", "3:18", "https://i.scdn.co/image/ab67616d0000b2736949b83f85d782b21ce70583"),
      song("drop dead", "645,306,005", "3:18", "https://i.scdn.co/image/ab67616d0000b2736949b83f85d782b21ce70583"),
    ],
    albums: [
      release("you seem pretty sad for a girl so in love", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b2735cf234eeb7a2edf44bf64a46"),
      release("GUTS (spilled)", "2024", "Album", "https://i.scdn.co/image/ab67616d0000b2734063d624ebf8ff67bc3701ee"),
    ],
    singles: [
      release("take me home (4 christmas)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273046e076b1fba2bac0770f65f"),
      release("expectations (feat. Chappell Roan)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273706ab55cf3e8cb64efb0ccba"),
    ],
    bio: "Olivia Rodrigo is a Grammy-winning, multi-platinum singer-songwriter known for record-breaking albums SOUR and GUTS and candid pop-rock writing.",
  }),
);

// ASHE
Object.assign(
  artistProfiles.ashe,
  spotifyProfile({
    id: "6P5NO5hzJbuOqSdyPB7SJM",
    image: "https://i.scdn.co/image/ab6761610000e5eb1ecbc7955919e10c45604e85",
    monthlyListeners: "40,069,484",
    popularSongs: [
      song("Stop The Wedding!", "287,686,024", "3:12", "https://i.scdn.co/image/ab67616d0000b273efe09b635b15763133198101"),
      song("Moral of the Story", "1,113,625,254", "3:37", "https://i.scdn.co/image/ab67616d0000b273b11a359d135e3b8ef86d370c"),
      song("Lasso The Moon", "22,087,019", "3:19", "https://i.scdn.co/image/ab67616d0000b273efe09b635b15763133198101"),
    ],
    albums: [
      release("The Girl Of Your Dreams", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b273efe09b635b15763133198101"),
      release("The Dream", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b273d5838e5434cf633a063976da"),
    ],
    singles: [
      release("Stop The Wedding! (Original Piano Demo)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b2731e4b7492279406eb9dff9508"),
      release("Funeral", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b2730823ad3d33d67f1d5f6f213b"),
    ],
    bio: "Ashe is a singer-songwriter with billions of streams worldwide, known for Moral of the Story and an intimate, emotionally direct catalog.",
  }),
);

// FITTERKARMA
Object.assign(
  artistProfiles.fitterkarma,
  spotifyProfile({
    id: "3tWAXoP37qDPvpAOnj7Zmr",
    image: "https://i.scdn.co/image/ab6761610000e5ebcaaaeb433d23463344167946",
    monthlyListeners: "7,617,494",
    popularSongs: [
      song("Kalapastangan", "307,435,763", "4:09", "https://i.scdn.co/image/ab67616d0000b273b4fb20441f357d9ef7873f3e"),
      song("Pag-Ibig ay Kanibalismo II", "284,189,616", "4:02", "https://i.scdn.co/image/ab67616d0000b273b4fb20441f357d9ef7873f3e"),
      song("Kalapastangan (Live at The Cozy Cove)", "2,338,306", "4:22", "https://i.scdn.co/image/ab67616d0000b2737eeb97a65976a96a5748c0ef"),
    ],
    albums: [
      release("kung tayo’y nasa isang horror na pelikula, tiyak ako ang una mong papatayin", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b273b4fb20441f357d9ef7873f3e"),
    ],
    singles: [
      release("Pag-Ibig ay Kanibalismo II (Live at The Cozy Cove)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b27339ad6e1016654e30ba44729c"),
      release("Sumpa (Live at The Cozy Cove)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b2732c0614907e015164cf2511b4"),
    ],
    bio: "fitterkarma is a collective of musicians blending dark, emotional lyricism inspired by Philippine folklore with a wide-ranging sound.",
  }),
);

// CUP OF JOE
Object.assign(
  artistProfiles["cup-of-joe"],
  spotifyProfile({
    id: "61nn6nOoLWjVC1ER2qFAvN",
    image: "https://i.scdn.co/image/ab6761610000e5eb3be7caa0e20536b17707d172",
    monthlyListeners: "10,012,982",
    popularSongs: [
      song("Multo", "719,108,599", "4:02", "https://i.scdn.co/image/ab67616d0000b27385a7fd707d00e5d255807add"),
      song("Pahina", "170,005,077", "3:42", "https://i.scdn.co/image/ab67616d0000b27385a7fd707d00e5d255807add"),
      song("Tingin", "404,317,144", "3:48", "https://i.scdn.co/image/ab67616d0000b2736bcbaedb68b989329c9bf5a9"),
    ],
    albums: [
      release("Silakbo (Live)", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b273c36aa7f9c3e3c6d5e3dba479"),
      release("Silakbo", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b27385a7fd707d00e5d255807add"),
    ],
    singles: [
      release("Liwanag", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273199b89516838ea3edf1b0fbd"),
      release("Pee Mak (Original Movie Soundtrack)", "2026", "EP", "https://i.scdn.co/image/ab67616d0000b273cb85f57d8db8a48dd8599928"),
    ],
    bio: "Cup of Joe are a Filipino pop-alternative band whose warm vocals, guitar-driven arrangements, and storytelling have made them a leading OPM act.",
  }),
);

// CALEIN
Object.assign(
  artistProfiles.calein,
  spotifyProfile({
    id: "0DpLoyGVbhOHNR3ht2oO9y",
    image: "https://i.scdn.co/image/ab6761610000e5eba09ae2106c0cf64e7a21cfa1",
    monthlyListeners: "3,596,550",
    popularSongs: [
      song("Umaasa", "405,649,935", "3:54", "https://i.scdn.co/image/ab67616d0000b2732d6a3c20c37868408e4ae97f"),
      song("Oras", "97,281,571", "3:47", "https://i.scdn.co/image/ab67616d0000b273a979169c8f20ff8320ab9521"),
      song("Mahal Ko", "1,389,587", "3:31", "https://i.scdn.co/image/ab67616d0000b2737463c6ca357bb836c926caf4"),
    ],
    albums: [],
    singles: [
      release("Oras (Remastered)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273e94bb33dd0c4f1845a4dc901"),
      release("Kapag Kapiling Ka", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273b80739245dfa0a752b68e39f"),
    ],
    bio: "Calein are a Filipino alternative pop-rock band known for emotionally charged storytelling, hopeful melodies, and the viral hit Umaasa.",
  }),
);

// TJ MONTERDE
Object.assign(
  artistProfiles["tj-monterde"],
  spotifyProfile({
    id: "7LvDTuFCBv08xm6u1pOMK0",
    image: "https://i.scdn.co/image/ab6761610000e5eb45de8ed28847cedd11bdb5a5",
    monthlyListeners: "3,933,581",
    popularSongs: [
      song("Palagi", "270,468,391", "4:03", "https://i.scdn.co/image/ab67616d0000b273ac6b03346013046ad184318a"),
      song("Dating Tayo", "281,959,513", "4:12", "https://i.scdn.co/image/ab67616d0000b273882ac6c812283700bb873fd3"),
      song("Palagi - TJxKZ Version", "170,988,791", "4:03", "https://i.scdn.co/image/ab67616d0000b2735099a62a37fbc03709cce6f9"),
    ],
    albums: [
      release("Ikaw At Ako Instrumental", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b2739ad2510204b588f4e0d6130f"),
      release("Sarili Nating Mundo (Live at the Big Dome)", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b27306ee6a4a2e8f5d2e48c8f77e"),
    ],
    singles: [
      release("Conversations", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273f03faa8526f830b7947c01eb"),
      release("Kahit Kunwari INSTRUMENTAL", "2026", "EP", "https://i.scdn.co/image/ab67616d0000b273e3db4b2696f8b3d93d673cfb"),
    ],
    bio: "TJ Monterde is an award-winning Filipino singer-songwriter known for heartfelt OPM hits including Palagi, Dating Tayo, and Ikaw At Ako.",
  }),
);

// GEHLEE
Object.assign(
  artistProfiles.gehlee,
  spotifyProfile({
    id: "1OfZxFJgP1iSUivDRJRzr7",
    image: "https://i.scdn.co/image/ab6761610000e5ebc7cfcf3c415bad5b6d6eae93",
    monthlyListeners: "3,927,029",
    popularSongs: [
      song("Closer", "15,547,320", "3:08", "https://i.scdn.co/image/ab67616d0000b273d50449aac071e64a5590be3e"),
    ],
    albums: [],
    singles: [
      release("Closer", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b273d50449aac071e64a5590be3e"),
    ],
    bio: "GEHLEE is a Global Filipina singer beginning her solo journey with Closer after rising to international prominence through Universe Ticket and UNIS.",
  }),
);

// JENNIE
Object.assign(
  artistProfiles.jennie,
  spotifyProfile({
    id: "250b0Wlc5Vk0CoUsaCY84M",
    image: "https://i.scdn.co/image/ab6761610000e5eb3feb82fe1bb947a2aa65f6b8",
    monthlyListeners: "49,240,838",
    popularSongs: [
      song("One Of The Girls (with JENNIE, Lily Rose Depp)", "2,989,927,911", "4:05", "https://i.scdn.co/image/ab67616d0000b273b0dd6a5cd1dec96c4119c262"),
      song("Dracula (with JENNIE)", "620,940,163", "3:36", "https://i.scdn.co/image/ab67616d0000b273c7c031ce9d06b131f8563676"),
      song("like JENNIE", "989,439,240", "2:03", "https://i.scdn.co/image/ab67616d0000b273dcf27dec5e479b2e39c4c993"),
    ],
    albums: [
      release("Ruby (The Complete Collection)", "2026", "Album", "https://i.scdn.co/image/ab67616d0000b27394162a9a8dd6b387b2330d69"),
      release("Ruby", "2025", "Album", "https://i.scdn.co/image/ab67616d0000b273dcf27dec5e479b2e39c4c993"),
    ],
    singles: [
      release("Power Trip (from GTAVI: The Album)", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b27327dc2a897ec68beca4b4899f"),
      release("Someone to Hold (from the Netflix Film \"Steps\")", "2026", "Single", "https://i.scdn.co/image/ab67616d0000b27373a4d892f6a1868f9cabc1ad"),
    ],
    bio: "JENNIE is a singer, rapper, actor, and fashion icon whose solo work follows her globally influential career with BLACKPINK.",
  }),
);

// BLACKPINK
Object.assign(
  artistProfiles.blackpink,
  spotifyProfile({
    id: "41MozSoPIsD1dJM0CLPjZF",
    image: "https://i.scdn.co/image/ab6761610000e5eb623538b7014238c54ceee056",
    monthlyListeners: "17,690,208",
    popularSongs: [
      song("JUMP", "731,011,047", "2:31", "https://i.scdn.co/image/ab67616d0000b2736224d1236b0e0a0e1586efbb"),
      song("As If It's Your Last", "834,371,262", "3:34", "https://i.scdn.co/image/ab67616d0000b273ac93d8b1bd84fa6b5291ba21"),
      song("Pink Venom", "1,051,851,491", "3:06", "https://i.scdn.co/image/ab67616d0000b273580ac3ad7dfc81e509171120"),
    ],
    albums: [
      release("BORN PINK", "2022", "Album", "https://i.scdn.co/image/ab67616d0000b273580ac3ad7dfc81e509171120"),
      release("BLACKPINK 2021 'THE SHOW' LIVE", "2021", "Album", "https://i.scdn.co/image/ab67616d0000b273273773a63f11a55524203ad9"),
    ],
    singles: [
      release("DEADLINE", "2026", "EP", "https://i.scdn.co/image/ab67616d0000b2738db56c674b13b3a4c6a4dbb8"),
      release("JUMP", "2025", "Single", "https://i.scdn.co/image/ab67616d0000b2736224d1236b0e0a0e1586efbb"),
    ],
    bio: "BLACKPINK are a global girl group whose new DEADLINE era highlights each member's individuality alongside the group's unmistakable chemistry.",
  }),
);

// JUSTIN BIEBER
Object.assign(
  artistProfiles["justin-bieber"],
  spotifyProfile({
    id: "1uNFoZAHBGtllmzznff0",
    image: "https://cdn-images.dzcdn.net/images/artist/fe097f693cebf1f882e3da79e99e3bf9/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "74,882,957",
    popularSongs: [
      song("Baby", "2,402,318,442", "3:34", "https://cdn-images.dzcdn.net/images/cover/39aa26b45fa69cd89b8ef1a46f106c43/1000x1000-000000-80-0-0.jpg"),
      song("Sorry", "2,155,618,047", "3:20", "https://cdn-images.dzcdn.net/images/cover/340283aafac320864b207c420124ee46/1000x1000-000000-80-0-0.jpg"),
      song("Love Yourself", "2,250,928,438", "3:53", "https://cdn-images.dzcdn.net/images/cover/35a50db01d6764caa78cf9bfe3eafc04/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("Purpose", "2015", "Album", "https://cdn-images.dzcdn.net/images/cover/35a50db01d6764caa78cf9bfe3eafc04/1000x1000-000000-80-0-0.jpg"),
      release("Justice", "2021", "Album", "https://cdn-images.dzcdn.net/images/cover/87468622c8e7ac9dce7b541be136aa4c/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("Peaches", "2021", "Single", "https://cdn-images.dzcdn.net/images/cover/87468622c8e7ac9dce7b541be136aa4c/1000x1000-000000-80-0-0.jpg"),
      release("Holy", "2020", "Single", "https://cdn-images.dzcdn.net/images/cover/8dc2f1bf748626716e84ed32a500d4f3/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Justin Bieber is a Canadian singer known for his pop and R&B music. He became famous at a young age and is known for songs such as Baby, Sorry, Love Yourself, and Peaches.",
  }),
);

// HEV ABI
Object.assign(
  artistProfiles["hev-abi"],
  spotifyProfile({
    id: "hev-abi",
    image: "https://cdn-images.dzcdn.net/images/artist/851012576628485608c3875389e7061b/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "1,421,883",
    popularSongs: [
      song("PWEDE BANG?", "47,981,442", "2:46", "https://cdn-images.dzcdn.net/images/cover/02e969b3394c24efd8a7119605ac79d0/1000x1000-000000-80-0-0.jpg"),
      song("Walang Alam", "36,257,884", "2:55", "https://cdn-images.dzcdn.net/images/cover/fb30b92da5a83b40b46bebad724bad5f/1000x1000-000000-80-0-0.jpg"),
      song("Alam Mo Ba Girl", "28,145,760", "2:57", "https://cdn-images.dzcdn.net/images/cover/1b3bb8ae473f4dbdc95ba5a6da3a029f/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [],
    singles: [
      release("PWEDE BANG?", "2024", "Single", "https://cdn-images.dzcdn.net/images/cover/02e969b3394c24efd8a7119605ac79d0/1000x1000-000000-80-0-0.jpg"),
      release("Alam Mo Ba Girl", "2024", "Single", "https://cdn-images.dzcdn.net/images/cover/fb30b92da5a83b40b46bebad724bad5f/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Hev Abi is a Filipino rapper known for his catchy hip-hop sound, relatable lyrics, and contributions to the modern Filipino rap scene.",
  }),
);

// FLOW G
Object.assign(
  artistProfiles["flow-g"],
  spotifyProfile({
    id: "flow-g",
    image: "https://cdn-images.dzcdn.net/images/artist/9b761ba10366e40457a36e8d504c0c24/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "5,411,920",
    popularSongs: [
      song("RAPSTAR", "88,421,735", "3:35", "https://cdn-images.dzcdn.net/images/cover/0bc5a74e057b4525e9b0dad5cc21fc7e/1000x1000-000000-80-0-0.jpg"),
      song("Araw-Araw Love", "52,906,184", "3:47", "https://cdn-images.dzcdn.net/images/cover/426c4fdfe0bb17580803d6e211bd3cda/1000x1000-000000-80-0-0.jpg"),
      song("Praning", "41,718,902", "3:12", "https://cdn-images.dzcdn.net/images/cover/d5f95d763623438595d92f78dac7b0b3/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [],
    singles: [
      release("RAPSTAR", "2022", "Single", "https://cdn-images.dzcdn.net/images/cover/0bc5a74e057b4525e9b0dad5cc21fc7e/1000x1000-000000-80-0-0.jpg"),
      release("Araw-Araw Love", "2023", "Single", "https://cdn-images.dzcdn.net/images/cover/426c4fdfe0bb17580803d6e211bd3cda/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Flow G is a Filipino rapper and songwriter known for his fast-paced rap delivery, catchy songs, and contributions to Filipino hip-hop.",
  }),
);

// SKUSTA CLEE
Object.assign(
  artistProfiles["skusta-clee"],
  spotifyProfile({
    id: "skusta-clee",
    image: "https://cdn-images.dzcdn.net/images/artist/133fcacfdfa752c1be0b00a5e10864db/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "4,122,301",
    popularSongs: [
      song("Zebbiana", "71,905,224", "3:44", "https://cdn-images.dzcdn.net/images/cover/9ebb05dc717c11d3bfd31e172951d981/1000x1000-000000-80-0-0.jpg"),
      song("Dance With You", "49,306,811", "3:42", "https://cdn-images.dzcdn.net/images/cover/e7dc77a1e31afa4f2ab33982fe14d775/1000x1000-000000-80-0-0.jpg"),
      song("Sa Susunod Na Lang", "31,882,670", "4:02", "https://cdn-images.dzcdn.net/images/cover/494daa4df0741481fbdbe86133ca8f1e/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [],
    singles: [
      release("Zebbiana", "2018", "Single", "https://cdn-images.dzcdn.net/images/cover/9ebb05dc717c11d3bfd31e172951d981/1000x1000-000000-80-0-0.jpg"),
      release("Dance With You", "2020", "Single", "https://cdn-images.dzcdn.net/images/cover/e7dc77a1e31afa4f2ab33982fe14d775/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Skusta Clee is a Filipino rapper, singer, and songwriter known for his melodic rap style and popular songs in the Filipino hip-hop scene.",
  }),
);

// AKON
Object.assign(
  artistProfiles.akon,
  spotifyProfile({
    id: "0z4gvV4rjIZ9wHck67ucSV",
    image: "https://cdn-images.dzcdn.net/images/artist/2b0f21d5b1c6d7a674d9a60d4a6207b2/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "32,302,118",
    popularSongs: [
      song("Smack That", "1,107,428,331", "3:32", "https://cdn-images.dzcdn.net/images/cover/bc4d98904d61661cc6d7dd53745340d0/1000x1000-000000-80-0-0.jpg"),
      song("Lonely", "746,129,504", "3:55", "https://cdn-images.dzcdn.net/images/cover/edcd5cfc4d0f6da3e7389e3507780348/1000x1000-000000-80-0-0.jpg"),
      song("Right Now (Na Na Na)", "425,860,117", "4:01", "https://cdn-images.dzcdn.net/images/cover/c3f2cf3cdf41b120fc142fa78779ece5/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("Konvicted", "2006", "Album", "https://cdn-images.dzcdn.net/images/cover/bc4d98904d61661cc6d7dd53745340d0/1000x1000-000000-80-0-0.jpg"),
      release("Freedom", "2008", "Album", "https://cdn-images.dzcdn.net/images/cover/8a1bff4feb19d14d87971aacf2821fa9/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("Smack That", "2006", "Single", "https://cdn-images.dzcdn.net/images/cover/bc4d98904d61661cc6d7dd53745340d0/1000x1000-000000-80-0-0.jpg"),
      release("Right Now (Na Na Na)", "2008", "Single", "https://cdn-images.dzcdn.net/images/cover/c3f2cf3cdf41b120fc142fa78779ece5/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Akon is a Senegalese-American singer, songwriter, and record producer known for blending R&B, hip-hop, and pop music. His popular songs include Smack That, Lonely, and Right Now.",
  }),
);

// THE 1975
Object.assign(
  artistProfiles["the-1975"],
  spotifyProfile({
    id: "3mIj9lX2MWuHmhNCA7LSCW",
    image: "https://cdn-images.dzcdn.net/images/artist/3408c43ed74f73c88281b37a62a51638/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "10,215,734",
    popularSongs: [
      song("About You", "552,618,431", "5:26", "https://cdn-images.dzcdn.net/images/cover/792fa7a01b6f80fe45733c6442c1781d/1000x1000-000000-80-0-0.jpg"),
      song("Somebody Else", "1,018,762,904", "5:47", "https://cdn-images.dzcdn.net/images/cover/97ab544fb96d693e44adb0cabda14e43/1000x1000-000000-80-0-0.jpg"),
      song("Robbers", "493,701,228", "4:14", "https://cdn-images.dzcdn.net/images/cover/12bf1d03d072a79cda909372610f93cd/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("The 1975", "2013", "Album", "https://cdn-images.dzcdn.net/images/cover/12bf1d03d072a79cda909372610f93cd/1000x1000-000000-80-0-0.jpg"),
      release("I Like It When You Sleep, for You Are So Beautiful yet So Unaware of It", "2016", "Album", "https://cdn-images.dzcdn.net/images/cover/97ab544fb96d693e44adb0cabda14e43/1000x1000-000000-80-0-0.jpg"),
      release("Being Funny in a Foreign Language", "2022", "Album", "https://cdn-images.dzcdn.net/images/cover/792fa7a01b6f80fe45733c6442c1781d/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("Somebody Else", "2016", "Single", "https://cdn-images.dzcdn.net/images/cover/97ab544fb96d693e44adb0cabda14e43/1000x1000-000000-80-0-0.jpg"),
      release("About You", "2022", "Single", "https://cdn-images.dzcdn.net/images/cover/792fa7a01b6f80fe45733c6442c1781d/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "The 1975 is an English pop rock band known for combining alternative rock, indie pop, and electronic sounds. They are popular for songs such as Somebody Else, Robbers, and About You.",
  }),
);

// NE-YO
Object.assign(
  artistProfiles["ne-yo"],
  spotifyProfile({
    id: "21E3waRsmPlU7jZsS13rcj",
    image: "https://cdn-images.dzcdn.net/images/artist/cc3aabafca2130a5415489d85bb0e26d/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "11,234,587",
    popularSongs: [
      song("So Sick", "731,118,006", "3:27", "https://cdn-images.dzcdn.net/images/cover/ad97c751643e185a348fb13199c49944/1000x1000-000000-80-0-0.jpg"),
      song("Miss Independent", "396,885,721", "3:52", "https://cdn-images.dzcdn.net/images/cover/e3e95eca074ea06bbfcd7647f0c757c6/1000x1000-000000-80-0-0.jpg"),
      song("Because of You", "304,611,483", "4:26", "https://cdn-images.dzcdn.net/images/cover/a43959834621942aa43a1aded17d3fbe/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("In My Own Words", "2006", "Album", "https://cdn-images.dzcdn.net/images/cover/ad97c751643e185a348fb13199c49944/1000x1000-000000-80-0-0.jpg"),
      release("Year of the Gentleman", "2008", "Album", "https://cdn-images.dzcdn.net/images/cover/e3e95eca074ea06bbfcd7647f0c757c6/1000x1000-000000-80-0-0.jpg"),
      release("R.E.D.", "2012", "Album", "https://cdn-images.dzcdn.net/images/cover/a43959834621942aa43a1aded17d3fbe/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("So Sick", "2006", "Single", "https://cdn-images.dzcdn.net/images/cover/ad97c751643e185a348fb13199c49944/1000x1000-000000-80-0-0.jpg"),
      release("Miss Independent", "2008", "Single", "https://cdn-images.dzcdn.net/images/cover/e3e95eca074ea06bbfcd7647f0c757c6/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Ne-Yo is an American singer, songwriter, and record producer known for his smooth R&B vocals and songwriting. His popular songs include So Sick, Miss Independent, and Because of You.",
  }),
);

// ADELE
Object.assign(
  artistProfiles.adele,
  spotifyProfile({
    id: "4dpARuHxo51G3z768sgnrY",
    image: "https://cdn-images.dzcdn.net/images/artist/e5fc443d2abc03b487234ba4de65a001/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "64,874,991",
    popularSongs: [
      song("Someone Like You", "2,145,803,119", "4:45", "https://cdn-images.dzcdn.net/images/cover/dc1ce848d830ecc93521be5a78350364/1000x1000-000000-80-0-0.jpg"),
      song("Rolling in the Deep", "1,982,516,740", "3:48", "https://cdn-images.dzcdn.net/images/cover/eaeadce7932a97533fe495881d2fcd7a/1000x1000-000000-80-0-0.jpg"),
      song("Easy On Me", "1,104,742,883", "3:44", "https://cdn-images.dzcdn.net/images/cover/a87ee7c212c7b0f9ae687c378f260324/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("21", "2011", "Album", "https://cdn-images.dzcdn.net/images/cover/dc1ce848d830ecc93521be5a78350364/1000x1000-000000-80-0-0.jpg"),
      release("25", "2015", "Album", "https://cdn-images.dzcdn.net/images/cover/eaeadce7932a97533fe495881d2fcd7a/1000x1000-000000-80-0-0.jpg"),
      release("30", "2021", "Album", "https://cdn-images.dzcdn.net/images/cover/bfaa6999939ce7236b339f875a132f62/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("Hello", "2015", "Single", "https://cdn-images.dzcdn.net/images/cover/eaeadce7932a97533fe495881d2fcd7a/1000x1000-000000-80-0-0.jpg"),
      release("Easy On Me", "2021", "Single", "https://cdn-images.dzcdn.net/images/cover/a87ee7c212c7b0f9ae687c378f260324/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Adele is an English singer and songwriter known for her powerful voice and emotional ballads. Her popular songs include Someone Like You, Rolling in the Deep, Hello, and Easy On Me.",
  }),
);

// ED SHEERAN
Object.assign(
  artistProfiles["ed-sheeran"],
  spotifyProfile({
    id: "6eUKZXaKkcviH0Ku9w2n3V",
    image: "https://cdn-images.dzcdn.net/images/artist/d6bb84390641d8ae9118228d9544e53d/1000x1000-000000-80-0-0.jpg",
    monthlyListeners: "57,198,441",
    popularSongs: [
      song("Shape of You", "3,842,558,137", "3:53", "https://cdn-images.dzcdn.net/images/cover/107c2b43f10c249077c1f7618563bb63/1000x1000-000000-80-0-0.jpg"),
      song("Perfect", "2,611,405,991", "4:23", "https://cdn-images.dzcdn.net/images/cover/000a9228cecfcc7c2093d9cd7bb66447/1000x1000-000000-80-0-0.jpg"),
      song("Thinking Out Loud", "2,144,678,320", "4:41", "https://cdn-images.dzcdn.net/images/cover/b1d763da698c38bde6a526c8220ca0ea/1000x1000-000000-80-0-0.jpg"),
    ],
    albums: [
      release("÷ (Divide)", "2017", "Album", "https://cdn-images.dzcdn.net/images/cover/000a9228cecfcc7c2093d9cd7bb66447/1000x1000-000000-80-0-0.jpg"),
      release("= (Equals)", "2021", "Album", "https://cdn-images.dzcdn.net/images/cover/63af28b4e046c59293eaf313be13f8f7/1000x1000-000000-80-0-0.jpg"),
      release("x (Multiply)", "2014", "Album", "https://cdn-images.dzcdn.net/images/cover/b1d763da698c38bde6a526c8220ca0ea/1000x1000-000000-80-0-0.jpg"),
    ],
    singles: [
      release("Shape of You", "2017", "Single", "https://cdn-images.dzcdn.net/images/cover/107c2b43f10c249077c1f7618563bb63/1000x1000-000000-80-0-0.jpg"),
      release("Perfect", "2017", "Single", "https://cdn-images.dzcdn.net/images/cover/000a9228cecfcc7c2093d9cd7bb66447/1000x1000-000000-80-0-0.jpg"),
    ],
    bio: "Ed Sheeran is an English singer and songwriter known for his acoustic pop music, heartfelt lyrics, and songwriting. His popular songs include Shape of You, Perfect, and Thinking Out Loud.",
  }),
);
  
export const allArtists = Object.values(artistProfiles);
