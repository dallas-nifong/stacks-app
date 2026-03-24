import { useState, useEffect, useRef } from "react";

const BOOKS = [
  { id: 1, title: "The Midnight Library", author: "Matt Haig", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1602190253i/52578297.jpg", genre: "Fiction", mood: ["Reflective", "Hopeful"], pages: 288, rating: 4.2, synopsis: "Between life and death there is a library. When Nora Seed finds herself there, she gets to live alternate versions of her life." },
  { id: 2, title: "Project Hail Mary", author: "Andy Weir", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1597695864i/54493401.jpg", genre: "Sci-Fi", mood: ["Adventurous", "Funny"], pages: 476, rating: 4.5, synopsis: "Ryland Grace is the sole survivor on a desperate mission to save Earth — and he doesn't even remember his own name." },
  { id: 3, title: "Circe", author: "Madeline Miller", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1565909496i/35959740.jpg", genre: "Fantasy", mood: ["Dark", "Emotional"], pages: 393, rating: 4.3, synopsis: "In the house of Helios, god of the sun, a daughter is born. Circe is a strange child — not powerful like her father, nor fiercely alluring like her mother." },
  { id: 4, title: "Klara and the Sun", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1603206535i/54120408.jpg", genre: "Literary Fiction", mood: ["Reflective", "Melancholy"], pages: 303, rating: 3.8, synopsis: "Klara, an Artificial Friend with outstanding observational qualities, watches the customers who come in hoping to be chosen." },
  { id: 5, title: "The House in the Cerulean Sea", author: "TJ Klune", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1569514209i/45047384.jpg", genre: "Fantasy", mood: ["Hopeful", "Cozy"], pages: 396, rating: 4.4, synopsis: "Linus Baker is a caseworker at the Department in Charge of Magical Youth. When he's sent to an orphanage on a remote island, everything changes." },
  { id: 6, title: "Piranesi", author: "Susanna Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1609095173i/50202953.jpg", genre: "Fantasy", mood: ["Mysterious", "Reflective"], pages: 272, rating: 4.0, synopsis: "Piranesi lives in the House. Perhaps he always has. The beauty of the House is immeasurable; its Halls are endless." },
  { id: 7, title: "Anxious People", author: "Fredrik Backman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1602007635i/49127718.jpg", genre: "Fiction", mood: ["Funny", "Emotional"], pages: 341, rating: 4.1, synopsis: "A failed bank robber locks himself in a viewing of a house for sale — with a real estate agent, a pregnant couple, and an elderly woman." },
  { id: 8, title: "Dune", author: "Frank Herbert", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg", genre: "Sci-Fi", mood: ["Adventurous", "Dark"], pages: 688, rating: 4.3, synopsis: "Set on the desert planet Arrakis, the story of the Atreides family and the struggle for control of the most valuable substance in the universe." },
  { id: 9, title: "Mexican Gothic", author: "Silvia Moreno-Garcia", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1574066443i/53152636.jpg", genre: "Horror", mood: ["Dark", "Mysterious"], pages: 301, rating: 3.7, synopsis: "After receiving a frantic letter from her newly-wed cousin, Noemí Taboada heads to High Place, a decaying mansion in the Mexican countryside." },
  { id: 10, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1636978687i/58784475.jpg", genre: "Literary Fiction", mood: ["Emotional", "Reflective"], pages: 401, rating: 4.2, synopsis: "Two friends — often in love but never lovers — come together as creative partners in the world of video game design." },
  { id: 11, title: "The Invisible Life of Addie LaRue", author: "V.E. Schwab", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1584633091i/50623864.jpg", genre: "Fantasy", mood: ["Emotional", "Adventurous"], pages: 444, rating: 4.0, synopsis: "A girl makes a Faustian bargain to live forever — and is cursed to be forgotten by everyone she meets." },
  { id: 12, title: "Lessons in Chemistry", author: "Bonnie Garmus", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1634748496i/58065033.jpg", genre: "Fiction", mood: ["Funny", "Hopeful"], pages: 386, rating: 4.1, synopsis: "Chemist Elizabeth Zott is not your average woman. In fact, Elizabeth Zott would be the first to point out that there is no such thing." },
];

const MOODS = ["Adventurous", "Cozy", "Dark", "Emotional", "Funny", "Hopeful", "Melancholy", "Mysterious", "Reflective"];
const GENRES = ["Fiction", "Fantasy", "Sci-Fi", "Literary Fiction", "Horror"];
const SHELVES = { reading: "Currently Reading", want: "Want to Read", read: "Read", dnf: "Did Not Finish" };

const TALKS = [
  { id: 1, bookId: 1, user: "maya_reads", avatar: "🌙", duration: "0:47", type: "short", spoilerFree: true, rating: 4.5, likes: 342, caption: "This book WRECKED me in the best way. If you've ever wondered 'what if' about your life choices, read this immediately.", timestamp: "2h ago", color: "#6C3483" },
  { id: 2, bookId: 2, user: "scifi_sam", avatar: "🚀", duration: "3:12", type: "long", spoilerFree: true, rating: 5, likes: 891, caption: "The best sci-fi I've read in years. Andy Weir somehow makes orbital mechanics hilarious. Full breakdown no spoilers.", timestamp: "5h ago", color: "#2E86C1" },
  { id: 3, bookId: 3, user: "lit_witch", avatar: "🔮", duration: "1:23", type: "short", spoilerFree: false, rating: 4.5, likes: 567, caption: "Circe's transformation from powerless to powerful is one of the best character arcs in modern fantasy. SPOILERS ahead.", timestamp: "8h ago", color: "#8E44AD" },
  { id: 4, bookId: 5, user: "cozyreader", avatar: "☕", duration: "0:58", type: "short", spoilerFree: true, rating: 5, likes: 1203, caption: "If you need a book that feels like a warm hug, this is it. I'm BEGGING you to read this.", timestamp: "12h ago", color: "#1ABC9C" },
  { id: 5, bookId: 8, user: "dunehead42", avatar: "🏜️", duration: "4:45", type: "long", spoilerFree: true, rating: 4.5, likes: 2104, caption: "Why Dune is the most important sci-fi novel ever written — and why the movies only scratch the surface.", timestamp: "1d ago", color: "#D4AC0D" },
  { id: 6, bookId: 10, user: "bookish_kai", avatar: "🎮", duration: "2:08", type: "long", spoilerFree: true, rating: 4, likes: 445, caption: "A love letter to creativity, friendship, and video games. Here's why Tomorrow x3 deserves the hype.", timestamp: "1d ago", color: "#E74C3C" },
  { id: 7, bookId: 7, user: "laughing_pages", avatar: "😂", duration: "0:34", type: "short", spoilerFree: true, rating: 4, likes: 678, caption: "I was NOT ready for how funny and emotional this book would be at the same time. Backman is a genius.", timestamp: "2d ago", color: "#F39C12" },
  { id: 8, bookId: 6, user: "fantasy_fog", avatar: "🌊", duration: "1:45", type: "short", spoilerFree: false, rating: 4.5, likes: 321, caption: "The world-building in Piranesi is unlike anything I've ever read. Let me try to explain the unexplainable. SPOILERS.", timestamp: "2d ago", color: "#5DADE2" },
  { id: 9, bookId: 9, user: "horror_huntress", avatar: "🕸️", duration: "2:30", type: "long", spoilerFree: true, rating: 3.5, likes: 234, caption: "Mexican Gothic is atmospheric and creepy but I had some issues with the pacing. Honest review.", timestamp: "3d ago", color: "#641E16" },
  { id: 10, bookId: 11, user: "maya_reads", avatar: "🌙", duration: "1:15", type: "short", spoilerFree: true, rating: 4, likes: 556, caption: "300 years of being forgotten and she never stops fighting. Addie LaRue is the protagonist we needed.", timestamp: "3d ago", color: "#6C3483" },
  { id: 11, bookId: 12, user: "stem_reader", avatar: "🧪", duration: "3:40", type: "long", spoilerFree: true, rating: 4.5, likes: 892, caption: "Elizabeth Zott is the feminist icon I didn't know I needed. This book made me laugh, cry, and want to learn chemistry.", timestamp: "4d ago", color: "#27AE60" },
  { id: 12, bookId: 4, user: "lit_witch", avatar: "🔮", duration: "2:15", type: "long", spoilerFree: true, rating: 3.5, likes: 189, caption: "Ishiguro writes AI better than anyone. Klara's perspective is haunting and beautiful but the pacing is slow.", timestamp: "5d ago", color: "#8E44AD" },
];

const READERS = [
  { id: "maya_reads", avatar: "🌙", name: "Maya", color: "#6C3483", bio: "Fantasy & literary fiction addict. If it makes me cry, I'll rate it 5 stars.", booksRead: 147, matchScore: 94, topGenres: ["Fantasy", "Literary Fiction", "Fiction"], ratings: { 1: 4.5, 3: 4.5, 5: 5, 6: 4, 10: 4.5, 11: 4 } },
  { id: "scifi_sam", avatar: "🚀", name: "Sam", color: "#2E86C1", bio: "Hard sci-fi evangelist. If there's no physics, I'm not interested.", booksRead: 203, matchScore: 78, topGenres: ["Sci-Fi", "Fantasy"], ratings: { 2: 5, 4: 3.5, 8: 5, 6: 3.5 } },
  { id: "lit_witch", avatar: "🔮", name: "Luna", color: "#8E44AD", bio: "Mythology nerd. Feminist retellings are my entire personality.", booksRead: 89, matchScore: 87, topGenres: ["Fantasy", "Literary Fiction", "Horror"], ratings: { 3: 5, 4: 3.5, 6: 4.5, 9: 4, 11: 4.5 } },
  { id: "cozyreader", avatar: "☕", name: "Em", color: "#1ABC9C", bio: "Cozy reads only. Life is hard enough — books should feel like a hug.", booksRead: 112, matchScore: 91, topGenres: ["Fiction", "Fantasy"], ratings: { 1: 4, 5: 5, 7: 4.5, 12: 4.5 } },
  { id: "dunehead42", avatar: "🏜️", name: "Amir", color: "#D4AC0D", bio: "If the worldbuilding isn't 500 pages deep, I don't want it.", booksRead: 176, matchScore: 72, topGenres: ["Sci-Fi", "Fantasy"], ratings: { 2: 4.5, 3: 4, 8: 5, 6: 4 } },
  { id: "bookish_kai", avatar: "🎮", name: "Kai", color: "#E74C3C", bio: "Games, books, and the overlap between them. Story is everything.", booksRead: 64, matchScore: 83, topGenres: ["Literary Fiction", "Sci-Fi", "Fiction"], ratings: { 2: 4.5, 4: 4, 10: 5, 12: 4 } },
  { id: "laughing_pages", avatar: "😂", name: "Jess", color: "#F39C12", bio: "I read to laugh. If your book doesn't make me snort in public, we have a problem.", booksRead: 95, matchScore: 76, topGenres: ["Fiction", "Literary Fiction"], ratings: { 7: 4.5, 12: 5, 1: 3.5, 5: 4 } },
  { id: "horror_huntress", avatar: "🕸️", name: "Raven", color: "#641E16", bio: "Dark fiction, gothic horror, and anything that keeps me up at night.", booksRead: 134, matchScore: 65, topGenres: ["Horror", "Fantasy", "Fiction"], ratings: { 9: 4, 3: 3.5, 6: 4, 8: 3.5 } },
  { id: "stem_reader", avatar: "🧪", name: "Dr. Priya", color: "#27AE60", bio: "Scientist by day, reader by night. Love when fiction gets the science right.", booksRead: 88, matchScore: 80, topGenres: ["Sci-Fi", "Fiction", "Literary Fiction"], ratings: { 2: 5, 4: 4, 12: 5, 1: 4 } },
  { id: "fantasy_fog", avatar: "🌊", name: "Theo", color: "#5DADE2", bio: "Atmosphere > plot. Give me a vibe and I'll give you my entire evening.", booksRead: 71, matchScore: 88, topGenres: ["Fantasy", "Literary Fiction", "Horror"], ratings: { 3: 4, 5: 4.5, 6: 5, 9: 3.5, 4: 4 } },
];

const CLUBS = [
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

const StarRating = ({ rating, onRate, size = 18, interactive = false }) => {
  const [hover, setHover] = useState(0);
  const stars = [];
  for (let i = 0.5; i <= 5; i += 0.5) {
    const full = Math.floor(i);
    const isHalf = i % 1 !== 0;
    const filled = (hover || rating) >= i;
    stars.push(
      <span
        key={i}
        onClick={interactive ? () => onRate(i) : undefined}
        onMouseEnter={interactive ? () => setHover(i) : undefined}
        onMouseLeave={interactive ? () => setHover(0) : undefined}
        style={{
          cursor: interactive ? "pointer" : "default",
          display: "inline-block",
          width: isHalf ? size / 2 : 0,
          overflow: "hidden",
          fontSize: size,
          lineHeight: 1,
        }}
      >
        <span style={{ color: filled ? "#E8A838" : "#3a3a3a", display: "inline-block", width: size }}>{isHalf ? "★" : ""}</span>
      </span>
    );
    if (!isHalf) {
      stars.push(
        <span
          key={i + "f"}
          onClick={interactive ? () => onRate(i) : undefined}
          onMouseEnter={interactive ? () => setHover(i) : undefined}
          onMouseLeave={interactive ? () => setHover(0) : undefined}
          style={{
            cursor: interactive ? "pointer" : "default",
            display: "inline-block",
            width: size / 2,
            overflow: "hidden",
            direction: "rtl",
            fontSize: size,
            lineHeight: 1,
          }}
        >
          <span style={{ color: filled ? "#E8A838" : "#3a3a3a", display: "inline-block", width: size }}>{full > 0 ? "★" : ""}</span>
        </span>
      );
    }
  }
  return <div style={{ display: "flex", alignItems: "center", gap: 1 }}>{[1,2,3,4,5].map(s => (
    <span key={s} onClick={interactive ? () => onRate(s) : undefined} onMouseEnter={interactive ? () => setHover(s) : undefined} onMouseLeave={interactive ? () => setHover(0) : undefined}
      style={{ cursor: interactive ? "pointer" : "default", fontSize: size, color: (hover || rating) >= s ? "#E8A838" : "#3a3a3a", transition: "color 0.15s" }}>★</span>
  ))}{rating > 0 && <span style={{ marginLeft: 6, fontSize: size * 0.75, color: "#999", fontWeight: 500 }}>{rating.toFixed(1)}</span>}</div>;
};

export default function Stacks() {
  const [view, setView] = useState("discover");
  const [showWelcome, setShowWelcome] = useState(true);
  const [userBooks, setUserBooks] = useState({});
  const [selectedBook, setSelectedBook] = useState(null);
  const [moodFilter, setMoodFilter] = useState(null);
  const [genreFilter, setGenreFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [animateIn, setAnimateIn] = useState(true);
  const [userRatings, setUserRatings] = useState({});
  const [readingProgress, setReadingProgress] = useState({});
  const [talkFilter, setTalkFilter] = useState("all");
  const [playingTalk, setPlayingTalk] = useState(null);
  const [talkLikes, setTalkLikes] = useState({});
  const [followedReaders, setFollowedReaders] = useState([]);
  const [activeClub, setActiveClub] = useState(null);
  const [joinedClubs, setJoinedClubs] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: "Mason",
    handle: "mason_stacks",
    avatar: "📖",
    bio: "",
    favoriteGenres: [],
    joinDate: "March 2026",
    theme: "dark",
    spoilerDefault: "hide",
    privateProfile: false,
  });
  const [editingProfile, setEditingProfile] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
    const t = setTimeout(() => setAnimateIn(false), 600);
    return () => clearTimeout(t);
  }, [view]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const addToShelf = (bookId, shelf) => {
    setUserBooks(prev => {
      const next = { ...prev };
      Object.keys(SHELVES).forEach(s => { if (next[s]) next[s] = next[s].filter(id => id !== bookId); });
      if (!next[shelf]) next[shelf] = [];
      next[shelf] = [...next[shelf], bookId];
      return next;
    });
    showToast(`Added to ${SHELVES[shelf]}`);
  };

  const removeFromShelf = (bookId) => {
    setUserBooks(prev => {
      const next = { ...prev };
      Object.keys(SHELVES).forEach(s => { if (next[s]) next[s] = next[s].filter(id => id !== bookId); });
      return next;
    });
    showToast("Removed from shelves");
  };

  const getBookShelf = (bookId) => {
    for (const shelf of Object.keys(SHELVES)) {
      if (userBooks[shelf]?.includes(bookId)) return shelf;
    }
    return null;
  };

  const filteredBooks = BOOKS.filter(b => {
    if (moodFilter && !b.mood.includes(moodFilter)) return false;
    if (genreFilter && b.genre !== genreFilter) return false;
    if (searchQuery && !b.title.toLowerCase().includes(searchQuery.toLowerCase()) && !b.author.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const shelfCounts = Object.keys(SHELVES).reduce((acc, s) => { acc[s] = userBooks[s]?.length || 0; return acc; }, {});

  const BookCard = ({ book, index = 0, compact = false }) => {
    const shelf = getBookShelf(book.id);
    return (
      <div
        onClick={() => setSelectedBook(book)}
        style={{
          cursor: "pointer",
          borderRadius: 12,
          background: "linear-gradient(145deg, #1e1e1e, #252525)",
          border: "1px solid #2a2a2a",
          overflow: "hidden",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          animation: animateIn ? `fadeSlideUp 0.5s ease ${index * 0.06}s both` : "none",
          position: "relative",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,168,56,0.1)"; e.currentTarget.style.borderColor = "#E8A838"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#2a2a2a"; }}
      >
        {shelf && (
          <div style={{ position: "absolute", top: 8, right: 8, background: shelf === "reading" ? "#E8A838" : shelf === "read" ? "#4CAF50" : shelf === "dnf" ? "#e74c3c" : "#2E75B6", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, zIndex: 2, letterSpacing: 0.5, textTransform: "uppercase" }}>
            {SHELVES[shelf].split(" ").slice(0,2).join(" ")}
          </div>
        )}
        <div style={{ aspectRatio: "2/3", overflow: "hidden", position: "relative" }}>
          <img src={book.cover} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"} onMouseLeave={e => e.target.style.transform = "scale(1)"} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }} />
        </div>
        <div style={{ padding: compact ? "10px 12px" : "14px 16px" }}>
          <h3 style={{ margin: 0, fontSize: compact ? 13 : 14, fontWeight: 700, color: "#f0f0f0", lineHeight: 1.3, fontFamily: "'Playfair Display', Georgia, serif" }}>{book.title}</h3>
          <p style={{ margin: "4px 0 8px", fontSize: 12, color: "#888", fontWeight: 400 }}>{book.author}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <StarRating rating={book.rating} size={13} />
            <span style={{ fontSize: 10, color: "#666", fontWeight: 500 }}>{book.pages}p</span>
          </div>
          {!compact && (
            <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
              {book.mood.map(m => (
                <span key={m} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: "rgba(232,168,56,0.12)", color: "#E8A838", fontWeight: 600 }}>{m}</span>
              ))}
            </div>
          )}
          {!compact && followedReaders.length > 0 && (() => {
            const trustedWhoRated = READERS.filter(r => followedReaders.includes(r.id) && r.ratings[book.id]);
            if (trustedWhoRated.length === 0) return null;
            const avgRating = trustedWhoRated.reduce((s, r) => s + r.ratings[book.id], 0) / trustedWhoRated.length;
            return (
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, paddingTop: 8, borderTop: "1px solid #2a2a2a" }}>
                <div style={{ display: "flex" }}>
                  {trustedWhoRated.slice(0, 3).map((r, i) => (
                    <div key={r.id} style={{
                      width: 18, height: 18, borderRadius: "50%", background: `${r.color}33`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9,
                      border: "1.5px solid #1e1e1e", marginLeft: i > 0 ? -5 : 0, zIndex: 3 - i,
                    }}>{r.avatar}</div>
                  ))}
                </div>
                <span style={{ fontSize: 10, color: "#999" }}>
                  {trustedWhoRated.length === 1 ? `${trustedWhoRated[0].name} rated` : `${trustedWhoRated.length} trusted rated`}
                </span>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#E8A838" }}>{avgRating.toFixed(1)}★</span>
              </div>
            );
          })()}
        </div>
      </div>
    );
  };

  const BookModal = ({ book, onClose }) => {
    const shelf = getBookShelf(book.id);
    const progress = readingProgress[book.id] || 0;
    return (
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, animation: "fadeIn 0.25s ease" }}>
        <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(160deg, #1a1a1a, #222)", borderRadius: 20, maxWidth: 700, width: "100%", maxHeight: "90vh", overflow: "auto", border: "1px solid #333", animation: "scaleIn 0.3s ease" }}>
          <div style={{ display: "flex", gap: 24, padding: 28 }}>
            <img src={book.cover} alt={book.title} style={{ width: 180, borderRadius: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.5)", flexShrink: 0, objectFit: "cover", aspectRatio: "2/3" }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 style={{ margin: 0, fontSize: 26, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1.2 }}>{book.title}</h2>
              <p style={{ margin: "6px 0 12px", fontSize: 15, color: "#999" }}>by {book.author}</p>
              <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(46,117,182,0.15)", color: "#5BA3D9", fontSize: 12, fontWeight: 600 }}>{book.genre}</span>
                {book.mood.map(m => (
                  <span key={m} style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(232,168,56,0.12)", color: "#E8A838", fontSize: 12, fontWeight: 600 }}>{m}</span>
                ))}
                <span style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(255,255,255,0.06)", color: "#aaa", fontSize: 12 }}>{book.pages} pages</span>
              </div>
              <p style={{ fontSize: 14, color: "#bbb", lineHeight: 1.7, margin: "0 0 20px" }}>{book.synopsis}</p>
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 12, color: "#777", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Community Rating</p>
                <StarRating rating={book.rating} size={20} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, color: "#777", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Your Rating</p>
                <StarRating rating={userRatings[book.id] || 0} size={22} interactive onRate={r => setUserRatings(prev => ({ ...prev, [book.id]: r }))} />
              </div>
              {shelf === "reading" && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Progress</span>
                    <span style={{ fontSize: 12, color: "#E8A838", fontWeight: 600 }}>{progress} / {book.pages} pages</span>
                  </div>
                  <div style={{ position: "relative", height: 8, background: "#2a2a2a", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(progress / book.pages) * 100}%`, background: "linear-gradient(90deg, #E8A838, #F0C060)", borderRadius: 4, transition: "width 0.4s ease" }} />
                  </div>
                  <input type="range" min={0} max={book.pages} value={progress}
                    onChange={e => setReadingProgress(prev => ({ ...prev, [book.id]: parseInt(e.target.value) }))}
                    style={{ width: "100%", marginTop: 8, accentColor: "#E8A838" }} />
                </div>
              )}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {Object.entries(SHELVES).map(([key, label]) => (
                  <button key={key} onClick={() => addToShelf(book.id, key)}
                    style={{
                      padding: "8px 16px", borderRadius: 8, border: shelf === key ? "2px solid #E8A838" : "1px solid #444",
                      background: shelf === key ? "rgba(232,168,56,0.15)" : "rgba(255,255,255,0.04)",
                      color: shelf === key ? "#E8A838" : "#ccc", cursor: "pointer", fontSize: 13, fontWeight: 600,
                      transition: "all 0.2s",
                    }}
                  >{label}</button>
                ))}
                {shelf && (
                  <button onClick={() => removeFromShelf(book.id)}
                    style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #e74c3c33", background: "rgba(231,76,60,0.08)", color: "#e74c3c", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                    Remove
                  </button>
                )}
              </div>
              {/* Talks for this book */}
              {(() => {
                const bookTalks = TALKS.filter(t => t.bookId === book.id);
                if (bookTalks.length === 0) return null;
                return (
                  <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #2a2a2a" }}>
                    <p style={{ fontSize: 12, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
                      Talks ({bookTalks.length})
                    </p>
                    {bookTalks.map(talk => (
                      <div key={talk.id} style={{
                        display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10,
                        background: "rgba(255,255,255,0.02)", border: "1px solid #222", marginBottom: 8,
                        cursor: "pointer", transition: "border-color 0.2s",
                      }}
                        onClick={() => { onClose(); setView("talks"); }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = "#E8A83855"}
                        onMouseLeave={e => e.currentTarget.style.borderColor = "#222"}
                      >
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                          background: `${talk.color}33`, display: "flex",
                          alignItems: "center", justifyContent: "center", fontSize: 15,
                        }}>{talk.avatar}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: "#ddd" }}>{talk.user}</span>
                            <span style={{ fontSize: 10, color: "#555" }}>·</span>
                            <span style={{ fontSize: 10, color: talk.spoilerFree ? "#27AE60" : "#e74c3c", fontWeight: 600 }}>
                              {talk.spoilerFree ? "No Spoilers" : "Spoilers"}
                            </span>
                            <span style={{ fontSize: 10, color: "#555" }}>·</span>
                            <span style={{ fontSize: 10, color: "#666" }}>{talk.duration}</span>
                          </div>
                          <p style={{ fontSize: 12, color: "#999", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{talk.caption}</p>
                        </div>
                        <div style={{
                          width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                          background: "rgba(232,168,56,0.15)", display: "flex",
                          alignItems: "center", justifyContent: "center",
                        }}>
                          <span style={{ fontSize: 11, marginLeft: 2, color: "#E8A838" }}>▶</span>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const NavItem = ({ id, label, icon }) => (
    <button onClick={() => setView(id)}
      style={{
        display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 10,
        border: "none", background: view === id ? "rgba(232,168,56,0.12)" : "transparent",
        color: view === id ? "#E8A838" : "#888", cursor: "pointer", fontSize: 14, fontWeight: view === id ? 700 : 500,
        width: "100%", textAlign: "left", transition: "all 0.2s",
      }}
      onMouseEnter={e => { if (view !== id) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
      onMouseLeave={e => { if (view !== id) e.currentTarget.style.background = "transparent"; }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span> {label}
    </button>
  );

  const totalBooks = Object.values(userBooks).flat().length;
  const totalPages = Object.values(userBooks).flat().reduce((sum, id) => {
    const b = BOOKS.find(book => book.id === id);
    return sum + (b?.pages || 0);
  }, 0);
  const readCount = userBooks.read?.length || 0;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#121212", color: "#e0e0e0", fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        input[type="range"] { height: 4px; }
      `}</style>

      {/* Sidebar */}
      <aside style={{ width: 240, background: "linear-gradient(180deg, #161616, #1a1a1a)", borderRight: "1px solid #222", padding: "24px 16px", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36, padding: "0 8px" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #E8A838, #D4912A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#121212" }}>S</div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: -0.5 }}>Stacks</span>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
          <NavItem id="discover" label="Discover" icon="✦" />
          <NavItem id="talks" label="Talks" icon="▶" />
          <NavItem id="clubs" label="Book Clubs" icon="◎" />
          <NavItem id="voices" label="Trusted Voices" icon="♟" />
          <NavItem id="shelves" label="My Shelves" icon="📚" />
          <NavItem id="stats" label="Reading Stats" icon="📊" />
        </nav>

        {(userBooks.reading?.length > 0) && (
          <div style={{ padding: 16, background: "rgba(232,168,56,0.06)", borderRadius: 12, border: "1px solid rgba(232,168,56,0.1)", marginBottom: 12 }}>
            <p style={{ fontSize: 11, color: "#E8A838", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Currently Reading</p>
            {userBooks.reading.map(id => {
              const b = BOOKS.find(book => book.id === id);
              if (!b) return null;
              const prog = readingProgress[id] || 0;
              return (
                <div key={id} onClick={() => setSelectedBook(b)} style={{ display: "flex", gap: 10, marginBottom: 8, cursor: "pointer", padding: "4px 0" }}>
                  <img src={b.cover} alt={b.title} style={{ width: 32, height: 48, borderRadius: 4, objectFit: "cover" }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", margin: 0 }}>{b.title}</p>
                    <div style={{ height: 3, background: "#2a2a2a", borderRadius: 2, marginTop: 6, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${(prog / b.pages) * 100}%`, background: "linear-gradient(90deg, #E8A838, #F0C060)", borderRadius: 2, transition: "width 0.5s" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* User Profile Button */}
        <div
          onClick={() => setView("profile")}
          style={{
            display: "flex", alignItems: "center", gap: 10, padding: "12px 12px",
            borderRadius: 12, cursor: "pointer", transition: "all 0.2s",
            background: view === "profile" ? "rgba(232,168,56,0.08)" : "transparent",
            border: view === "profile" ? "1px solid rgba(232,168,56,0.15)" : "1px solid transparent",
          }}
          onMouseEnter={e => { if (view !== "profile") e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
          onMouseLeave={e => { if (view !== "profile") e.currentTarget.style.background = "transparent"; }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg, #E8A838, #D4912A)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, flexShrink: 0,
          }}>{userProfile.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#eee", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{userProfile.name}</p>
            <p style={{ fontSize: 11, color: "#666", margin: 0 }}>@{userProfile.handle}</p>
          </div>
          <span style={{ fontSize: 14, color: "#555" }}>⚙</span>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "28px 36px", overflowY: "auto", maxHeight: "100vh" }}>
        {/* DISCOVER VIEW */}
        {view === "discover" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Discover</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Find your next favorite book by mood, genre, or vibe.</p>
            </div>

            {/* Search */}
            <div style={{ position: "relative", marginBottom: 24 }}>
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search books or authors..."
                style={{ width: "100%", padding: "14px 20px 14px 48px", borderRadius: 14, border: "1px solid #2a2a2a", background: "#1a1a1a", color: "#e0e0e0", fontSize: 15, outline: "none", transition: "border-color 0.2s", fontFamily: "'DM Sans', sans-serif" }}
                onFocus={e => e.target.style.borderColor = "#E8A838"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
              <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: "#555" }}>⌕</span>
            </div>

            {/* Mood Filters */}
            <div style={{ marginBottom: 12 }}>
              <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Filter by Mood</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {MOODS.map(mood => (
                  <button key={mood} onClick={() => setMoodFilter(moodFilter === mood ? null : mood)}
                    style={{
                      padding: "6px 16px", borderRadius: 20, border: moodFilter === mood ? "1.5px solid #E8A838" : "1px solid #2a2a2a",
                      background: moodFilter === mood ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
                      color: moodFilter === mood ? "#E8A838" : "#999", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s",
                    }}>
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            {/* Genre Filters */}
            <div style={{ marginBottom: 28 }}>
              <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Filter by Genre</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {GENRES.map(genre => (
                  <button key={genre} onClick={() => setGenreFilter(genreFilter === genre ? null : genre)}
                    style={{
                      padding: "6px 16px", borderRadius: 20, border: genreFilter === genre ? "1.5px solid #5BA3D9" : "1px solid #2a2a2a",
                      background: genreFilter === genre ? "rgba(91,163,217,0.12)" : "rgba(255,255,255,0.03)",
                      color: genreFilter === genre ? "#5BA3D9" : "#999", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s",
                    }}>
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185, 1fr))", gap: 20 }}>
              {filteredBooks.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
            </div>
            {filteredBooks.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#555" }}>
                <p style={{ fontSize: 40, marginBottom: 12 }}>📖</p>
                <p style={{ fontSize: 16, fontWeight: 600 }}>No books match your filters</p>
                <p style={{ fontSize: 13, color: "#444", marginTop: 4 }}>Try adjusting your mood or genre selection</p>
              </div>
            )}
          </div>
        )}

        {/* TALKS VIEW */}
        {view === "talks" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Talks</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Video reviews from readers like you. Watch, discover, share.</p>
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {[
                { key: "all", label: "All Talks" },
                { key: "short", label: "Quick Takes (< 90s)" },
                { key: "long", label: "Deep Dives" },
                { key: "spoilerFree", label: "Spoiler Free" },
              ].map(f => (
                <button key={f.key} onClick={() => setTalkFilter(f.key)}
                  style={{
                    padding: "8px 18px", borderRadius: 10, border: talkFilter === f.key ? "1.5px solid #E8A838" : "1px solid #2a2a2a",
                    background: talkFilter === f.key ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
                    color: talkFilter === f.key ? "#E8A838" : "#999", cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                  }}>
                  {f.label}
                </button>
              ))}
            </div>

            {/* Record CTA */}
            <div style={{
              padding: "20px 24px", borderRadius: 16, marginBottom: 28,
              background: "linear-gradient(135deg, rgba(232,168,56,0.08), rgba(232,168,56,0.03))",
              border: "1px dashed rgba(232,168,56,0.3)", display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: "#f0f0f0", marginBottom: 4 }}>Share your take</p>
                <p style={{ fontSize: 13, color: "#888" }}>Record a quick review or deep dive on a book you've read</p>
              </div>
              <button style={{
                padding: "10px 24px", borderRadius: 10, border: "none",
                background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
                cursor: "pointer", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ fontSize: 16 }}>●</span> Record a Talk
              </button>
            </div>

            {/* Talks Feed */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
              {TALKS
                .filter(t => {
                  if (talkFilter === "short") return t.type === "short";
                  if (talkFilter === "long") return t.type === "long";
                  if (talkFilter === "spoilerFree") return t.spoilerFree;
                  return true;
                })
                .map((talk, i) => {
                  const book = BOOKS.find(b => b.id === talk.bookId);
                  if (!book) return null;
                  const isPlaying = playingTalk === talk.id;
                  const liked = talkLikes[talk.id];
                  return (
                    <div key={talk.id} style={{
                      borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                      border: "1px solid #2a2a2a", overflow: "hidden", transition: "all 0.3s",
                      animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.06}s both` : "none",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#444"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
                    >
                      {/* Video Thumbnail Area */}
                      <div
                        onClick={() => setPlayingTalk(isPlaying ? null : talk.id)}
                        style={{
                          position: "relative", aspectRatio: "16/9", cursor: "pointer",
                          background: `linear-gradient(135deg, ${talk.color}33, ${talk.color}11)`,
                          display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
                        }}>
                        {/* Book cover as background element */}
                        <img src={book.cover} alt="" style={{
                          position: "absolute", left: 16, bottom: -10, width: 70, height: 105,
                          objectFit: "cover", borderRadius: 6, boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                          transform: "rotate(-6deg)", opacity: 0.9,
                        }} />

                        {/* Play button / wave animation */}
                        {isPlaying ? (
                          <div style={{ display: "flex", alignItems: "end", gap: 3, height: 32 }}>
                            {[0, 1, 2, 3, 4].map(n => (
                              <div key={n} style={{
                                width: 4, borderRadius: 2, background: "#E8A838",
                                animation: `pulse 0.8s ease ${n * 0.15}s infinite`,
                                height: `${12 + Math.random() * 20}px`,
                              }} />
                            ))}
                          </div>
                        ) : (
                          <div style={{
                            width: 52, height: 52, borderRadius: "50%",
                            background: "rgba(232,168,56,0.9)", display: "flex",
                            alignItems: "center", justifyContent: "center",
                            boxShadow: "0 4px 20px rgba(232,168,56,0.3)",
                            transition: "transform 0.2s",
                          }}>
                            <span style={{ fontSize: 20, marginLeft: 3, color: "#121212" }}>▶</span>
                          </div>
                        )}

                        {/* Duration badge */}
                        <span style={{
                          position: "absolute", bottom: 8, right: 8,
                          background: "rgba(0,0,0,0.7)", color: "#fff",
                          padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                          backdropFilter: "blur(4px)",
                        }}>{talk.duration}</span>

                        {/* Spoiler tag */}
                        {!talk.spoilerFree && (
                          <span style={{
                            position: "absolute", top: 8, left: 8,
                            background: "rgba(231,76,60,0.85)", color: "#fff",
                            padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: 0.5,
                          }}>Spoilers</span>
                        )}
                        {talk.spoilerFree && (
                          <span style={{
                            position: "absolute", top: 8, left: 8,
                            background: "rgba(39,174,96,0.85)", color: "#fff",
                            padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: 0.5,
                          }}>No Spoilers</span>
                        )}

                        {/* Type badge */}
                        <span style={{
                          position: "absolute", top: 8, right: 8,
                          background: talk.type === "short" ? "rgba(232,168,56,0.85)" : "rgba(91,163,217,0.85)",
                          color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                          textTransform: "uppercase", letterSpacing: 0.5,
                        }}>{talk.type === "short" ? "Quick Take" : "Deep Dive"}</span>
                      </div>

                      {/* Talk Info */}
                      <div style={{ padding: "14px 16px" }}>
                        {/* User row */}
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: "50%",
                            background: `${talk.color}33`, display: "flex",
                            alignItems: "center", justifyContent: "center", fontSize: 14,
                          }}>{talk.avatar}</div>
                          <span style={{ fontSize: 13, fontWeight: 700, color: "#ddd" }}>{talk.user}</span>
                          <span style={{ fontSize: 11, color: "#555" }}>·</span>
                          <span style={{ fontSize: 11, color: "#666" }}>{talk.timestamp}</span>
                          <div style={{ marginLeft: "auto" }}>
                            <StarRating rating={talk.rating} size={11} />
                          </div>
                        </div>

                        {/* Caption */}
                        <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.5, margin: "0 0 12px" }}>{talk.caption}</p>

                        {/* Book reference */}
                        <div
                          onClick={() => setSelectedBook(book)}
                          style={{
                            display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                            borderRadius: 10, background: "rgba(255,255,255,0.03)",
                            border: "1px solid #2a2a2a", cursor: "pointer", transition: "border-color 0.2s",
                          }}
                          onMouseEnter={e => e.currentTarget.style.borderColor = "#E8A838"}
                          onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
                        >
                          <img src={book.cover} alt={book.title} style={{ width: 28, height: 42, borderRadius: 4, objectFit: "cover" }} />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: 12, fontWeight: 700, color: "#eee", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{book.title}</p>
                            <p style={{ fontSize: 11, color: "#777", margin: 0 }}>{book.author}</p>
                          </div>
                          <button
                            onClick={e => { e.stopPropagation(); addToShelf(book.id, "want"); }}
                            style={{
                              padding: "5px 12px", borderRadius: 6, border: "1px solid #E8A83855",
                              background: getBookShelf(book.id) ? "rgba(232,168,56,0.15)" : "transparent",
                              color: "#E8A838", cursor: "pointer", fontSize: 11, fontWeight: 700, flexShrink: 0,
                            }}>
                            {getBookShelf(book.id) ? "✓ Stacked" : "+ Stack"}
                          </button>
                        </div>

                        {/* Engagement row */}
                        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12, paddingTop: 10, borderTop: "1px solid #222" }}>
                          <button
                            onClick={() => setTalkLikes(prev => ({ ...prev, [talk.id]: !prev[talk.id] }))}
                            style={{
                              display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                              color: liked ? "#E8A838" : "#666", cursor: "pointer", fontSize: 13, fontWeight: 600,
                              transition: "color 0.2s",
                            }}>
                            <span style={{ fontSize: 15 }}>{liked ? "♥" : "♡"}</span>
                            {talk.likes + (liked ? 1 : 0)}
                          </button>
                          <button style={{
                            display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                            color: "#666", cursor: "pointer", fontSize: 13, fontWeight: 600,
                          }}>
                            <span style={{ fontSize: 14 }}>💬</span> Reply
                          </button>
                          <button style={{
                            display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                            color: "#666", cursor: "pointer", fontSize: 13, fontWeight: 600, marginLeft: "auto",
                          }}>
                            <span style={{ fontSize: 14 }}>↗</span> Share
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* BOOK CLUBS VIEW */}
        {view === "clubs" && !activeClub && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Book Clubs</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Read together, discuss chapter by chapter, no spoilers.</p>
            </div>

            {/* Create Club CTA */}
            <div style={{
              padding: "20px 24px", borderRadius: 16, marginBottom: 28,
              background: "linear-gradient(135deg, rgba(232,168,56,0.08), rgba(232,168,56,0.03))",
              border: "1px dashed rgba(232,168,56,0.3)", display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: "#f0f0f0", marginBottom: 4 }}>Start a club</p>
                <p style={{ fontSize: 13, color: "#888" }}>Pick a book, invite readers or go public, and start discussing</p>
              </div>
              <button onClick={() => showToast("Club creation coming soon!")} style={{
                padding: "10px 24px", borderRadius: 10, border: "none",
                background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
                cursor: "pointer", fontSize: 13, fontWeight: 700,
              }}>+ New Club</button>
            </div>

            {/* Club filters */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              <button style={{ padding: "8px 18px", borderRadius: 10, border: "1.5px solid #E8A838", background: "rgba(232,168,56,0.12)", color: "#E8A838", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>All Clubs</button>
              <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>My Clubs</button>
              <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Public</button>
              <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Private</button>
            </div>

            {/* Club Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
              {CLUBS.map((club, i) => {
                const book = BOOKS.find(b => b.id === club.bookId);
                const host = READERS.find(r => r.id === club.host);
                const isJoined = joinedClubs.includes(club.id);
                const totalComments = club.chapters.reduce((s, ch) => s + ch.comments.length, 0);
                const activeChapter = club.chapters.find(ch => ch.comments.length > 0 && club.chapters.indexOf(ch) === club.chapters.filter(c => c.comments.length > 0).length - 1) || club.chapters[0];
                if (!book || !host) return null;
                return (
                  <div key={club.id} style={{
                    borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                    border: isJoined ? `1px solid ${club.color}44` : "1px solid #2a2a2a",
                    overflow: "hidden", transition: "all 0.3s", cursor: "pointer",
                    animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.08}s both` : "none",
                  }}
                    onClick={() => setActiveClub(club)}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = club.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = isJoined ? `${club.color}44` : "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
                  >
                    {/* Club header with book cover */}
                    <div style={{ display: "flex", gap: 16, padding: "18px 18px 0" }}>
                      <img src={book.cover} alt={book.title} style={{ width: 64, height: 96, borderRadius: 8, objectFit: "cover", boxShadow: "0 4px 16px rgba(0,0,0,0.4)", flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                          <h3 style={{ fontSize: 17, fontWeight: 700, color: "#f0f0f0", margin: 0, fontFamily: "'Playfair Display', serif" }}>{club.name}</h3>
                          {!club.isPublic && <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Private</span>}
                        </div>
                        <p style={{ fontSize: 12, color: "#999", margin: "0 0 6px" }}>
                          <span style={{ color: "#bbb", fontWeight: 600 }}>{book.title}</span> by {book.author}
                        </p>
                        <p style={{ fontSize: 12, color: "#777", lineHeight: 1.5, margin: 0 }}>{club.desc}</p>
                      </div>
                    </div>

                    <div style={{ padding: "14px 18px 18px" }}>
                      {/* Host & members */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${host.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{host.avatar}</div>
                          <span style={{ fontSize: 11, color: "#888" }}>Hosted by <span style={{ color: "#bbb", fontWeight: 600 }}>{host.name}</span></span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <div style={{ display: "flex" }}>
                            {club.members.slice(0, 4).map((mId, mi) => {
                              const m = READERS.find(r => r.id === mId);
                              if (!m) return null;
                              return (
                                <div key={mId} style={{
                                  width: 20, height: 20, borderRadius: "50%", background: `${m.color}33`,
                                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10,
                                  border: "1.5px solid #1e1e1e", marginLeft: mi > 0 ? -6 : 0, zIndex: 4 - mi,
                                }}>{m.avatar}</div>
                              );
                            })}
                          </div>
                          <span style={{ fontSize: 11, color: "#666" }}>{club.members.length + 1}</span>
                        </div>
                      </div>

                      {/* Progress & activity */}
                      <div style={{ display: "flex", gap: 16, paddingTop: 12, borderTop: "1px solid #222" }}>
                        <div>
                          <p style={{ fontSize: 16, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{club.chapters.filter(c => c.comments.length > 0).length}/{club.chapters.length}</p>
                          <p style={{ fontSize: 10, color: "#666", fontWeight: 600, textTransform: "uppercase", margin: 0 }}>Sections</p>
                        </div>
                        <div>
                          <p style={{ fontSize: 16, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{totalComments}</p>
                          <p style={{ fontSize: 10, color: "#666", fontWeight: 600, textTransform: "uppercase", margin: 0 }}>Comments</p>
                        </div>
                        <div style={{ marginLeft: "auto" }}>
                          <button onClick={e => {
                            e.stopPropagation();
                            if (isJoined) {
                              setJoinedClubs(prev => prev.filter(id => id !== club.id));
                              showToast(`Left ${club.name}`);
                            } else {
                              setJoinedClubs(prev => [...prev, club.id]);
                              showToast(`Joined ${club.name}!`);
                            }
                          }} style={{
                            padding: "8px 20px", borderRadius: 10, border: "none",
                            background: isJoined ? `${club.color}20` : "linear-gradient(135deg, #E8A838, #D4912A)",
                            color: isJoined ? club.color : "#121212",
                            cursor: "pointer", fontSize: 12, fontWeight: 700,
                          }}>
                            {isJoined ? "✓ Joined" : "Join Club"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVE CLUB DETAIL VIEW */}
        {view === "clubs" && activeClub && (() => {
          const book = BOOKS.find(b => b.id === activeClub.bookId);
          const host = READERS.find(r => r.id === activeClub.host);
          const isJoined = joinedClubs.includes(activeClub.id);
          if (!book || !host) return null;
          return (
            <div>
              {/* Back button */}
              <button onClick={() => setActiveClub(null)} style={{
                display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                color: "#888", cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 20, padding: 0,
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#E8A838"}
                onMouseLeave={e => e.currentTarget.style.color = "#888"}
              >← Back to clubs</button>

              {/* Club header */}
              <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
                <img src={book.cover} alt={book.title} style={{ width: 100, height: 150, borderRadius: 10, objectFit: "cover", boxShadow: "0 6px 24px rgba(0,0,0,0.5)", flexShrink: 0 }} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <h1 style={{ fontSize: 30, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", margin: 0 }}>{activeClub.name}</h1>
                    {!activeClub.isPublic && <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "#888", fontWeight: 600, textTransform: "uppercase" }}>Private</span>}
                  </div>
                  <p style={{ fontSize: 14, color: "#999", margin: "4px 0 10px" }}>
                    Reading <span style={{ color: "#bbb", fontWeight: 600 }}>{book.title}</span> by {book.author}
                  </p>
                  <p style={{ fontSize: 13, color: "#777", lineHeight: 1.6, margin: "0 0 14px" }}>{activeClub.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${host.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{host.avatar}</div>
                      <span style={{ fontSize: 12, color: "#999" }}>Hosted by <span style={{ color: "#ddd", fontWeight: 600 }}>{host.name}</span></span>
                    </div>
                    <span style={{ color: "#333" }}>·</span>
                    <span style={{ fontSize: 12, color: "#888" }}>{activeClub.members.length + 1} members</span>
                    {!isJoined && (
                      <button onClick={() => { setJoinedClubs(prev => [...prev, activeClub.id]); showToast(`Joined ${activeClub.name}!`); }}
                        style={{ padding: "6px 16px", borderRadius: 8, border: "none", background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212", cursor: "pointer", fontSize: 12, fontWeight: 700, marginLeft: 4 }}>
                        Join Club
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Chapter-by-chapter discussions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {activeClub.chapters.map((chapter, ci) => {
                  const hasComments = chapter.comments.length > 0;
                  const isFuture = !hasComments && ci > 0 && activeClub.chapters[ci - 1].comments.length === 0;
                  return (
                    <div key={ci} style={{
                      borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                      border: `1px solid ${hasComments ? '#2a2a2a' : '#222'}`,
                      overflow: "hidden", opacity: isFuture ? 0.5 : 1,
                    }}>
                      {/* Chapter header */}
                      <div style={{
                        padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
                        background: hasComments ? `${activeClub.color}08` : "transparent",
                        borderBottom: hasComments ? "1px solid #2a2a2a" : "none",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: 8,
                            background: hasComments ? `${activeClub.color}20` : "#222",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 12, fontWeight: 800, color: hasComments ? activeClub.color : "#555",
                          }}>{chapter.num}</div>
                          <span style={{ fontSize: 15, fontWeight: 600, color: hasComments ? "#eee" : "#666" }}>{chapter.title}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          {hasComments && <span style={{ fontSize: 12, color: "#888" }}>{chapter.comments.length} comment{chapter.comments.length !== 1 ? "s" : ""}</span>}
                          {!hasComments && !isFuture && <span style={{ fontSize: 12, color: "#555", fontStyle: "italic" }}>No discussion yet</span>}
                        </div>
                      </div>

                      {/* Comments */}
                      {hasComments && (
                        <div style={{ padding: "12px 20px" }}>
                          {chapter.comments.map((comment, cmi) => (
                            <div key={cmi} style={{
                              display: "flex", gap: 10, padding: "10px 0",
                              borderBottom: cmi < chapter.comments.length - 1 ? "1px solid #1a1a1a" : "none",
                            }}>
                              <div style={{
                                width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                                background: `${READERS.find(r => r.id === comment.user)?.color || '#555'}25`,
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                              }}>{comment.avatar}</div>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                                  <span style={{ fontSize: 12, fontWeight: 700, color: "#ddd" }}>
                                    {READERS.find(r => r.id === comment.user)?.name || comment.user}
                                  </span>
                                  <span style={{ fontSize: 10, color: "#555" }}>{comment.time}</span>
                                </div>
                                <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.6, margin: 0 }}>{comment.text}</p>
                              </div>
                            </div>
                          ))}

                          {/* Reply input */}
                          {isJoined && (
                            <div style={{ display: "flex", gap: 10, marginTop: 12, paddingTop: 12, borderTop: "1px solid #222" }}>
                              <div style={{
                                width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                                background: "linear-gradient(135deg, #E8A838, #D4912A)",
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                              }}>{userProfile.avatar}</div>
                              <input
                                placeholder="Share your thoughts on this section..."
                                style={{
                                  flex: 1, padding: "8px 14px", borderRadius: 10, border: "1px solid #333",
                                  background: "#161616", color: "#eee", fontSize: 13, outline: "none",
                                  fontFamily: "'DM Sans', sans-serif",
                                }}
                                onFocus={e => e.target.style.borderColor = activeClub.color}
                                onBlur={e => e.target.style.borderColor = "#333"}
                                onKeyDown={e => { if (e.key === "Enter" && e.target.value) { showToast("Comment posted!"); e.target.value = ""; } }}
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* TRUSTED VOICES VIEW */}
        {view === "voices" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Trusted Voices</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Readers who share your taste. Their picks shape your Discover feed.</p>
            </div>

            {/* How it works */}
            <div style={{
              padding: "20px 24px", borderRadius: 16, marginBottom: 28,
              background: "linear-gradient(135deg, rgba(91,163,217,0.06), rgba(91,163,217,0.02))",
              border: "1px solid rgba(91,163,217,0.15)",
            }}>
              <p style={{ fontSize: 14, color: "#bbb", lineHeight: 1.7, margin: 0 }}>
                <span style={{ color: "#5BA3D9", fontWeight: 700 }}>How Taste Matching works:</span> Stacks analyzes how you and other readers rate the same books. The higher the match score, the more likely you'll love their recommendations. When you trust a voice, their ratings influence your Discover page and their Talks appear first in your feed.
              </p>
            </div>

            {/* Following summary */}
            {followedReaders.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Your Trusted Circle ({followedReaders.length})</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {followedReaders.map(rid => {
                    const r = READERS.find(x => x.id === rid);
                    if (!r) return null;
                    return (
                      <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px", borderRadius: 20, background: `${r.color}15`, border: `1px solid ${r.color}33` }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: `${r.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{r.avatar}</div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#ddd" }}>{r.name}</span>
                        <span style={{ fontSize: 10, color: "#E8A838", fontWeight: 700 }}>{r.matchScore}%</span>
                        <button onClick={() => setFollowedReaders(prev => prev.filter(id => id !== r.id))}
                          style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 14, padding: 0, marginLeft: 2 }}>×</button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reader Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
              {READERS
                .sort((a, b) => b.matchScore - a.matchScore)
                .map((reader, i) => {
                  const isFollowed = followedReaders.includes(reader.id);
                  const readerTalks = TALKS.filter(t => t.user === reader.id);
                  return (
                    <div key={reader.id} style={{
                      borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                      border: isFollowed ? `1px solid ${reader.color}55` : "1px solid #2a2a2a",
                      overflow: "hidden", transition: "all 0.3s",
                      animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.05}s both` : "none",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = reader.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = isFollowed ? `${reader.color}55` : "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
                    >
                      {/* Match Score Banner */}
                      <div style={{
                        padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
                        background: `linear-gradient(90deg, ${reader.color}15, transparent)`,
                        borderBottom: "1px solid #2a2a2a",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 11, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Taste Match</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 80, height: 6, background: "#2a2a2a", borderRadius: 3, overflow: "hidden" }}>
                            <div style={{
                              height: "100%", borderRadius: 3, transition: "width 0.6s ease",
                              width: `${reader.matchScore}%`,
                              background: reader.matchScore >= 90 ? "#27AE60" : reader.matchScore >= 80 ? "#E8A838" : reader.matchScore >= 70 ? "#F39C12" : "#E74C3C",
                            }} />
                          </div>
                          <span style={{
                            fontSize: 16, fontWeight: 800, fontFamily: "'Playfair Display', serif",
                            color: reader.matchScore >= 90 ? "#27AE60" : reader.matchScore >= 80 ? "#E8A838" : reader.matchScore >= 70 ? "#F39C12" : "#E74C3C",
                          }}>{reader.matchScore}%</span>
                        </div>
                      </div>

                      <div style={{ padding: "16px 18px" }}>
                        {/* Profile row */}
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                          <div style={{
                            width: 44, height: 44, borderRadius: "50%",
                            background: `${reader.color}25`, border: `2px solid ${reader.color}44`,
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                          }}>{reader.avatar}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <span style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0" }}>{reader.name}</span>
                              <span style={{ fontSize: 11, color: "#666" }}>@{reader.id}</span>
                            </div>
                            <span style={{ fontSize: 12, color: "#888" }}>{reader.booksRead} books read</span>
                          </div>
                          <button
                            onClick={() => {
                              setFollowedReaders(prev =>
                                prev.includes(reader.id)
                                  ? prev.filter(id => id !== reader.id)
                                  : [...prev, reader.id]
                              );
                              showToast(isFollowed ? `Removed ${reader.name} from trusted voices` : `Added ${reader.name} to trusted voices`);
                            }}
                            style={{
                              padding: "8px 18px", borderRadius: 10, border: "none",
                              background: isFollowed ? `${reader.color}25` : "linear-gradient(135deg, #E8A838, #D4912A)",
                              color: isFollowed ? reader.color : "#121212",
                              cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.2s",
                            }}
                          >
                            {isFollowed ? "✓ Trusted" : "Trust"}
                          </button>
                        </div>

                        {/* Bio */}
                        <p style={{ fontSize: 13, color: "#999", lineHeight: 1.5, margin: "0 0 14px" }}>{reader.bio}</p>

                        {/* Top genres */}
                        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                          {reader.topGenres.map(g => (
                            <span key={g} style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.04)", color: "#888", fontWeight: 600 }}>{g}</span>
                          ))}
                        </div>

                        {/* Books they've rated that you might like */}
                        <div style={{ marginBottom: 10 }}>
                          <p style={{ fontSize: 10, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Their Top Rated</p>
                          <div style={{ display: "flex", gap: 6 }}>
                            {Object.entries(reader.ratings)
                              .sort((a, b) => b[1] - a[1])
                              .slice(0, 5)
                              .map(([bookId, rating]) => {
                                const book = BOOKS.find(b => b.id === parseInt(bookId));
                                if (!book) return null;
                                return (
                                  <div key={bookId} onClick={() => setSelectedBook(book)} style={{ cursor: "pointer", position: "relative" }}
                                    title={`${book.title} — ${rating}★`}>
                                    <img src={book.cover} alt={book.title} style={{
                                      width: 40, height: 60, borderRadius: 4, objectFit: "cover",
                                      border: "1px solid #333", transition: "transform 0.2s",
                                    }}
                                      onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
                                      onMouseLeave={e => e.target.style.transform = "scale(1)"} />
                                    <span style={{
                                      position: "absolute", bottom: -4, right: -4,
                                      background: "#1a1a1a", border: "1px solid #333",
                                      borderRadius: 6, padding: "1px 4px", fontSize: 9, fontWeight: 700, color: "#E8A838",
                                    }}>{rating}★</span>
                                  </div>
                                );
                              })}
                          </div>
                        </div>

                        {/* Recent talks count */}
                        {readerTalks.length > 0 && (
                          <div style={{ paddingTop: 10, borderTop: "1px solid #222", display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 12, color: "#666" }}>▶</span>
                            <span style={{ fontSize: 12, color: "#888" }}>{readerTalks.length} Talk{readerTalks.length > 1 ? "s" : ""}</span>
                            <button onClick={() => setView("talks")} style={{ marginLeft: "auto", background: "none", border: "none", color: "#E8A838", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                              Watch →
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* SHELVES VIEW */}
        {view === "shelves" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>My Shelves</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Your personal library, organized your way.</p>
            </div>

            {totalBooks === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 20px", color: "#555" }}>
                <p style={{ fontSize: 56, marginBottom: 16 }}>📚</p>
                <p style={{ fontSize: 20, fontWeight: 700, color: "#888", marginBottom: 8 }}>Your shelves are empty</p>
                <p style={{ fontSize: 14, color: "#555", marginBottom: 24 }}>Head over to Discover to start building your stack</p>
                <button onClick={() => setView("discover")}
                  style={{ padding: "12px 28px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
                  Discover Books
                </button>
              </div>
            ) : (
              Object.entries(SHELVES).map(([key, label]) => {
                const books = (userBooks[key] || []).map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
                if (books.length === 0) return null;
                return (
                  <div key={key} style={{ marginBottom: 36 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f0f0f0", fontFamily: "'Playfair Display', serif" }}>{label}</h2>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#E8A838", background: "rgba(232,168,56,0.12)", padding: "2px 10px", borderRadius: 20 }}>{books.length}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
                      {books.map((book, i) => <BookCard key={book.id} book={book} index={i} compact />)}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* STATS VIEW */}
        {view === "stats" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Reading Stats</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Your reading journey at a glance.</p>
            </div>

            {/* Stats Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 36 }}>
              {[
                { label: "Books Tracked", value: totalBooks, icon: "📚" },
                { label: "Books Read", value: readCount, icon: "✓" },
                { label: "Total Pages", value: totalPages.toLocaleString(), icon: "📄" },
                { label: "Books Rated", value: Object.keys(userRatings).length, icon: "★" },
              ].map((stat, i) => (
                <div key={i} style={{
                  padding: 24, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a",
                  animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.1}s both` : "none",
                }}>
                  <span style={{ fontSize: 28 }}>{stat.icon}</span>
                  <p style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: "8px 0 4px" }}>{stat.value}</p>
                  <p style={{ fontSize: 12, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Genre Breakdown */}
            <div style={{ padding: 28, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a", marginBottom: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0", marginBottom: 20, fontFamily: "'Playfair Display', serif" }}>Genre Breakdown</h3>
              {totalBooks === 0 ? (
                <p style={{ color: "#555", fontSize: 14 }}>Add books to your shelves to see genre stats</p>
              ) : (
                (() => {
                  const genreCounts = {};
                  Object.values(userBooks).flat().forEach(id => {
                    const b = BOOKS.find(book => book.id === id);
                    if (b) genreCounts[b.genre] = (genreCounts[b.genre] || 0) + 1;
                  });
                  const maxCount = Math.max(...Object.values(genreCounts));
                  const colors = { "Fiction": "#E8A838", "Fantasy": "#9B59B6", "Sci-Fi": "#3498DB", "Literary Fiction": "#1ABC9C", "Horror": "#E74C3C" };
                  return Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).map(([genre, count]) => (
                    <div key={genre} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <span style={{ fontSize: 13, color: "#bbb", width: 120, flexShrink: 0, fontWeight: 500 }}>{genre}</span>
                      <div style={{ flex: 1, height: 24, background: "#1a1a1a", borderRadius: 6, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${(count / maxCount) * 100}%`, background: colors[genre] || "#E8A838", borderRadius: 6, transition: "width 0.6s ease", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{count}</span>
                        </div>
                      </div>
                    </div>
                  ));
                })()
              )}
            </div>

            {/* Mood Map */}
            <div style={{ padding: 28, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0", marginBottom: 20, fontFamily: "'Playfair Display', serif" }}>Your Mood Map</h3>
              {totalBooks === 0 ? (
                <p style={{ color: "#555", fontSize: 14 }}>Add books to your shelves to see your reading mood profile</p>
              ) : (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {(() => {
                    const moodCounts = {};
                    Object.values(userBooks).flat().forEach(id => {
                      const b = BOOKS.find(book => book.id === id);
                      if (b) b.mood.forEach(m => moodCounts[m] = (moodCounts[m] || 0) + 1);
                    });
                    const maxMood = Math.max(...Object.values(moodCounts));
                    return Object.entries(moodCounts).sort((a, b) => b[1] - a[1]).map(([mood, count]) => (
                      <div key={mood} style={{
                        padding: "10px 20px", borderRadius: 12, background: `rgba(232, 168, 56, ${0.05 + (count / maxMood) * 0.2})`,
                        border: `1px solid rgba(232, 168, 56, ${0.1 + (count / maxMood) * 0.3})`,
                        textAlign: "center",
                      }}>
                        <p style={{ fontSize: 20, fontWeight: 800, color: "#E8A838", fontFamily: "'Playfair Display', serif" }}>{count}</p>
                        <p style={{ fontSize: 11, color: "#999", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{mood}</p>
                      </div>
                    ));
                  })()}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROFILE VIEW */}
        {view === "profile" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Your Profile</h1>
              <p style={{ fontSize: 15, color: "#777" }}>Manage your identity and preferences on Stacks.</p>
            </div>

            {/* Profile Card */}
            <div style={{
              borderRadius: 20, background: "linear-gradient(145deg, #1e1e1e, #252525)",
              border: "1px solid #2a2a2a", overflow: "hidden", marginBottom: 24,
            }}>
              {/* Banner */}
              <div style={{ height: 100, background: "linear-gradient(135deg, #E8A83822, #D4912A11, #1a1a1a)", position: "relative" }}>
                <div style={{
                  position: "absolute", bottom: -30, left: 28,
                  width: 68, height: 68, borderRadius: "50%",
                  background: "linear-gradient(135deg, #E8A838, #D4912A)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 32, border: "4px solid #1e1e1e",
                }}>{userProfile.avatar}</div>
              </div>

              <div style={{ padding: "44px 28px 24px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f5f5f5", margin: 0, fontFamily: "'Playfair Display', serif" }}>{userProfile.name}</h2>
                    <p style={{ fontSize: 14, color: "#777", margin: "2px 0 0" }}>@{userProfile.handle}</p>
                  </div>
                  <button
                    onClick={() => setEditingProfile(!editingProfile)}
                    style={{
                      padding: "8px 20px", borderRadius: 10, border: "1px solid #444",
                      background: editingProfile ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.04)",
                      color: editingProfile ? "#E8A838" : "#ccc", cursor: "pointer", fontSize: 13, fontWeight: 600,
                    }}
                  >
                    {editingProfile ? "Done" : "Edit Profile"}
                  </button>
                </div>

                {editingProfile ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Display Name</label>
                      <input value={userProfile.name} onChange={e => setUserProfile(p => ({ ...p, name: e.target.value }))}
                        style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "#eee", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }}
                        onFocus={e => e.target.style.borderColor = "#E8A838"} onBlur={e => e.target.style.borderColor = "#333"} />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Username</label>
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span style={{ padding: "10px 0 10px 14px", background: "#1a1a1a", border: "1px solid #333", borderRight: "none", borderRadius: "10px 0 0 10px", color: "#666", fontSize: 14 }}>@</span>
                        <input value={userProfile.handle} onChange={e => setUserProfile(p => ({ ...p, handle: e.target.value.replace(/[^a-z0-9_]/g, "") }))}
                          style={{ flex: 1, padding: "10px 14px", borderRadius: "0 10px 10px 0", border: "1px solid #333", borderLeft: "none", background: "#1a1a1a", color: "#eee", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>Bio</label>
                      <textarea value={userProfile.bio} onChange={e => setUserProfile(p => ({ ...p, bio: e.target.value }))}
                        placeholder="Tell other readers about yourself..."
                        rows={3}
                        style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #333", background: "#1a1a1a", color: "#eee", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "'DM Sans', sans-serif" }}
                        onFocus={e => e.target.style.borderColor = "#E8A838"} onBlur={e => e.target.style.borderColor = "#333"} />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 8 }}>Avatar Emoji</label>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {["📖", "📚", "🌙", "🔮", "☕", "🎭", "🦉", "🌿", "🪶", "✨", "🐉", "🌊"].map(emoji => (
                          <button key={emoji} onClick={() => setUserProfile(p => ({ ...p, avatar: emoji }))}
                            style={{
                              width: 40, height: 40, borderRadius: 10, border: userProfile.avatar === emoji ? "2px solid #E8A838" : "1px solid #333",
                              background: userProfile.avatar === emoji ? "rgba(232,168,56,0.12)" : "#1a1a1a",
                              fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                            }}>{emoji}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    {userProfile.bio && <p style={{ fontSize: 14, color: "#bbb", lineHeight: 1.6, margin: "0 0 16px" }}>{userProfile.bio}</p>}
                    {!userProfile.bio && <p style={{ fontSize: 14, color: "#555", fontStyle: "italic", margin: "0 0 16px" }}>No bio yet — click Edit Profile to add one</p>}
                    <div style={{ display: "flex", gap: 24 }}>
                      <div>
                        <p style={{ fontSize: 24, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{totalBooks}</p>
                        <p style={{ fontSize: 11, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Books Tracked</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 24, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{readCount}</p>
                        <p style={{ fontSize: 11, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Read</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 24, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{Object.keys(userRatings).length}</p>
                        <p style={{ fontSize: 11, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Rated</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 24, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{followedReaders.length}</p>
                        <p style={{ fontSize: 11, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Trusted</p>
                      </div>
                    </div>
                    <p style={{ fontSize: 12, color: "#555", marginTop: 16 }}>Member since {userProfile.joinDate}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Settings */}
            <div style={{
              borderRadius: 20, background: "linear-gradient(145deg, #1e1e1e, #252525)",
              border: "1px solid #2a2a2a", padding: 28,
            }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f0f0f0", marginBottom: 24, fontFamily: "'Playfair Display', serif" }}>Settings</h3>

              {/* Spoiler Preference */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 10 }}>Spoiler Preference</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {[
                    { key: "hide", label: "Hide spoilers by default" },
                    { key: "warn", label: "Show with warning" },
                    { key: "show", label: "Show all content" },
                  ].map(opt => (
                    <button key={opt.key} onClick={() => setUserProfile(p => ({ ...p, spoilerDefault: opt.key }))}
                      style={{
                        padding: "8px 16px", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer",
                        border: userProfile.spoilerDefault === opt.key ? "1.5px solid #E8A838" : "1px solid #333",
                        background: userProfile.spoilerDefault === opt.key ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
                        color: userProfile.spoilerDefault === opt.key ? "#E8A838" : "#999", transition: "all 0.2s",
                      }}>{opt.label}</button>
                  ))}
                </div>
              </div>

              {/* Profile Visibility */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 10 }}>Profile Visibility</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {[
                    { key: false, label: "Public", desc: "Anyone can see your shelves and ratings" },
                    { key: true, label: "Private", desc: "Only you can see your activity" },
                  ].map(opt => (
                    <button key={String(opt.key)} onClick={() => setUserProfile(p => ({ ...p, privateProfile: opt.key }))}
                      style={{
                        padding: "12px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: "pointer",
                        border: userProfile.privateProfile === opt.key ? "1.5px solid #E8A838" : "1px solid #333",
                        background: userProfile.privateProfile === opt.key ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
                        color: userProfile.privateProfile === opt.key ? "#E8A838" : "#999", transition: "all 0.2s",
                        textAlign: "left", flex: 1,
                      }}>
                      <span style={{ display: "block", marginBottom: 2 }}>{opt.label}</span>
                      <span style={{ fontSize: 11, color: "#666", fontWeight: 400 }}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Import */}
              <div style={{ marginBottom: 24, paddingTop: 20, borderTop: "1px solid #2a2a2a" }}>
                <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 10 }}>Import Your Library</label>
                <p style={{ fontSize: 13, color: "#888", marginBottom: 12, lineHeight: 1.5 }}>Bring your reading history from other platforms. Your data, your shelves, nothing left behind.</p>
                <div style={{ display: "flex", gap: 8 }}>
                  {["Goodreads", "StoryGraph", "LibraryThing", "CSV File"].map(src => (
                    <button key={src} onClick={() => showToast(`${src} import coming soon!`)}
                      style={{
                        padding: "10px 18px", borderRadius: 10, border: "1px solid #333",
                        background: "rgba(255,255,255,0.03)", color: "#bbb", cursor: "pointer",
                        fontSize: 12, fontWeight: 600, transition: "all 0.2s",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#E8A838"; e.currentTarget.style.color = "#E8A838"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#bbb"; }}
                    >{src}</button>
                  ))}
                </div>
              </div>

              {/* Connected Accounts */}
              <div style={{ paddingTop: 20, borderTop: "1px solid #2a2a2a" }}>
                <label style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 10 }}>Connected Accounts</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { name: "Kindle", desc: "Sync reading progress automatically", connected: false },
                    { name: "Libby", desc: "See library availability on book pages", connected: false },
                    { name: "Bookshop.org", desc: "Support indie bookstores when you buy", connected: false },
                  ].map(acct => (
                    <div key={acct.name} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "12px 16px", borderRadius: 12, background: "rgba(255,255,255,0.02)", border: "1px solid #222",
                    }}>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#ddd" }}>{acct.name}</span>
                        <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>{acct.desc}</p>
                      </div>
                      <button onClick={() => showToast(`${acct.name} integration coming soon!`)}
                        style={{
                          padding: "6px 14px", borderRadius: 8, border: "1px solid #333",
                          background: "transparent", color: "#999", cursor: "pointer", fontSize: 12, fontWeight: 600,
                        }}>Connect</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Book Modal */}
      {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
          background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
          padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700,
          boxShadow: "0 8px 30px rgba(232,168,56,0.3)", zIndex: 2000,
          animation: "toastIn 0.3s ease",
        }}>
          {toast}
        </div>
      )}

      {/* Welcome Overlay */}
      {showWelcome && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(8,8,8,0.95)",
          backdropFilter: "blur(20px)", zIndex: 3000,
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "fadeIn 0.5s ease",
        }}>
          <div style={{
            maxWidth: 560, width: "100%", textAlign: "center", padding: "40px 32px",
            animation: "scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            {/* Logo */}
            <div style={{
              width: 72, height: 72, borderRadius: 18, margin: "0 auto 28px",
              background: "linear-gradient(135deg, #E8A838, #D4912A)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, fontWeight: 900, color: "#121212",
              boxShadow: "0 12px 40px rgba(232,168,56,0.3)",
            }}>S</div>

            <h1 style={{
              fontSize: 44, fontWeight: 800, color: "#f5f5f5",
              fontFamily: "'Playfair Display', Georgia, serif",
              margin: "0 0 8px", letterSpacing: -1,
            }}>Stacks</h1>

            <p style={{
              fontSize: 17, color: "#999", margin: "0 0 32px", lineHeight: 1.6,
              fontFamily: "'DM Sans', sans-serif",
            }}>Where your next favorite book finds you.</p>

            {/* Feature highlights */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12,
              marginBottom: 36, textAlign: "center",
            }}>
              {[
                { icon: "✦", label: "Mood-Based Discovery" },
                { icon: "▶", label: "Video Reviews (Talks)" },
                { icon: "♟", label: "Taste-Match System" },
                { icon: "◎", label: "Spoiler-Safe Book Clubs" },
                { icon: "📚", label: "Smart Shelving & DNF" },
                { icon: "📊", label: "Reading Analytics" },
              ].map((f, i) => (
                <div key={i} style={{
                  padding: "14px 8px", borderRadius: 12,
                  background: "rgba(255,255,255,0.03)", border: "1px solid #222",
                }}>
                  <span style={{ fontSize: 20, display: "block", marginBottom: 6 }}>{f.icon}</span>
                  <span style={{ fontSize: 11, color: "#888", fontWeight: 600 }}>{f.label}</span>
                </div>
              ))}
            </div>

            {/* Context line */}
            <div style={{
              padding: "14px 20px", borderRadius: 12, marginBottom: 28,
              background: "rgba(232,168,56,0.06)", border: "1px solid rgba(232,168,56,0.12)",
            }}>
              <p style={{ fontSize: 13, color: "#aaa", margin: 0, lineHeight: 1.6 }}>
                <span style={{ color: "#E8A838", fontWeight: 700 }}>Product Concept by Dallas Nifong</span>
                <span style={{ color: "#555" }}> · </span>
                Market research, competitive analysis, and interactive prototype for a social reading platform positioned as a Goodreads alternative.
              </p>
            </div>

            <button
              onClick={() => setShowWelcome(false)}
              style={{
                padding: "14px 40px", borderRadius: 14, border: "none",
                background: "linear-gradient(135deg, #E8A838, #D4912A)",
                color: "#121212", cursor: "pointer", fontSize: 16, fontWeight: 800,
                boxShadow: "0 8px 30px rgba(232,168,56,0.3)",
                transition: "all 0.3s", letterSpacing: 0.3,
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,168,56,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(232,168,56,0.3)"; }}
            >
              Start Exploring
            </button>

            <p style={{ fontSize: 12, color: "#444", marginTop: 16 }}>Interactive demo — click through all features</p>
          </div>
        </div>
      )}
    </div>
  );
}
