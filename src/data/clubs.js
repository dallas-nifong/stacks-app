// Sample clubs used by the demo until real clubs arrive (Phase 5).
export const CLUBS = [
  {
    id: 1, name: "Mythic Retellings", bookId: 3, host: "lit_witch", color: "#8E44AD", isPublic: true,
    desc: "Reading Circe together and discussing how Miller reinvents mythology for modern readers.",
    members: ["maya_reads", "fantasy_fog", "horror_huntress", "cozyreader"],
    chapters: [
      { num: 1, title: "Chapters 1–5", comments: [
        { user: "lit_witch", avatar: "🔮", text: "The way Miller writes Circe's childhood isolation — you feel it in your bones. She's invisible in a house full of gods.", time: "3d ago" },
        { user: "maya_reads", avatar: "🌙", text: "Already obsessed with how she's set up as 'lesser' by everyone around her. The tension between her and Helios is so well done.", time: "3d ago" },
        { user: "fantasy_fog", avatar: "🌊", text: "The prose style is doing so much heavy lifting here. Every sentence about the halls of the sun feels heavy and golden.", time: "2d ago" },
      ]},
      { num: 2, title: "Chapters 6–10", comments: [
        { user: "lit_witch", avatar: "🔮", text: "The Daedalus scenes! Finally someone who sees Circe for who she actually is.", time: "2d ago" },
        { user: "horror_huntress", avatar: "🕸️", text: "The transformation magic is genuinely unsettling when you think about what it implies about power in this world.", time: "1d ago" },
      ]},
      { num: 3, title: "Chapters 11–15", comments: [
        { user: "maya_reads", avatar: "🌙", text: "I'm not ready to talk about the Odysseus chapters yet. I need a moment.", time: "12h ago" },
      ]},
      { num: 4, title: "Chapters 16–20", comments: [] },
      { num: 5, title: "Chapters 21–End", comments: [] },
    ],
  },
  {
    id: 2, name: "First Contact", bookId: 2, host: "scifi_sam", color: "#2E86C1", isPublic: true,
    desc: "Project Hail Mary read-along for anyone who loves hard sci-fi with heart.",
    members: ["dunehead42", "bookish_kai", "stem_reader"],
    chapters: [
      { num: 1, title: "Chapters 1–8", comments: [
        { user: "scifi_sam", avatar: "🚀", text: "The amnesia opening is such a smart narrative device. You're learning the science alongside Ryland.", time: "5d ago" },
        { user: "stem_reader", avatar: "🧪", text: "The biology is surprisingly accurate for a sci-fi novel. Weir clearly did his homework on extremophiles.", time: "4d ago" },
      ]},
      { num: 2, title: "Chapters 9–16", comments: [
        { user: "dunehead42", avatar: "🏜️", text: "ROCKY. That's it. That's the comment.", time: "2d ago" },
        { user: "bookish_kai", avatar: "🎮", text: "The communication barrier scenes are some of the most creative problem-solving I've ever read in fiction.", time: "2d ago" },
        { user: "scifi_sam", avatar: "🚀", text: "Weir turned a linguistics puzzle into the most emotional part of a hard sci-fi book. Wild.", time: "1d ago" },
      ]},
      { num: 3, title: "Chapters 17–24", comments: [] },
      { num: 4, title: "Chapters 25–End", comments: [] },
    ],
  },
  {
    id: 3, name: "Cozy Corner", bookId: 5, host: "cozyreader", color: "#1ABC9C", isPublic: false,
    desc: "A private club for readers who want gentle, hopeful stories. Currently reading The House in the Cerulean Sea.",
    members: ["maya_reads", "laughing_pages"],
    chapters: [
      { num: 1, title: "Part One", comments: [
        { user: "cozyreader", avatar: "☕", text: "Linus Baker is every anxious person who just wants to do their job well and be left alone. I feel seen.", time: "4d ago" },
        { user: "laughing_pages", avatar: "😂", text: "The DICOMY inspection scenes are hilarious. Klune writes bureaucracy as comedy so well.", time: "3d ago" },
      ]},
      { num: 2, title: "Part Two", comments: [
        { user: "maya_reads", avatar: "🌙", text: "The moment Linus starts to actually see the children as children and not case files... my heart.", time: "1d ago" },
      ]},
      { num: 3, title: "Part Three", comments: [] },
    ],
  },
  {
    id: 4, name: "Dark Pages Society", bookId: 9, host: "horror_huntress", color: "#641E16", isPublic: true,
    desc: "Gothic horror enthusiasts. Currently dissecting Mexican Gothic chapter by chapter.",
    members: ["lit_witch", "fantasy_fog"],
    chapters: [
      { num: 1, title: "Chapters 1–7", comments: [
        { user: "horror_huntress", avatar: "🕸️", text: "Noemí walking into High Place is one of the best gothic entrances I've read. The house is a character.", time: "6d ago" },
        { user: "fantasy_fog", avatar: "🌊", text: "The contrast between Noemí's Mexico City glamour and the decaying mansion is doing so much atmospheric work.", time: "5d ago" },
      ]},
      { num: 2, title: "Chapters 8–15", comments: [] },
      { num: 3, title: "Chapters 16–End", comments: [] },
    ],
  },
];
