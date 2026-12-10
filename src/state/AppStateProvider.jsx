import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AppStateContext } from "./appStateContext";
import { BOOKS } from "../data/books";
import { SHELVES } from "../data/shelves";
import { useAuth } from "../auth/authContext";

// Holds the state that used to live at the top of the single App component.
// It stays in one place so it survives moving between pages, as before.
export default function AppStateProvider({ children }) {
  const [userBooks, setUserBooks] = useState({});
  const [selectedBook, setSelectedBook] = useState(null);
  const [moodFilter, setMoodFilter] = useState(null);
  const [genreFilter, setGenreFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [animateIn, setAnimateIn] = useState(true);
  const [userRatings, setUserRatings] = useState({});
  const [readingProgress, setReadingProgress] = useState({});
  const [followedReaders, setFollowedReaders] = useState([]);
  const [joinedClubs, setJoinedClubs] = useState([]);
  // The signed-in reader's real profile, in the shape the screens expect.
  const { profile } = useAuth();
  const userProfile = {
    name: profile.display_name || profile.handle,
    handle: profile.handle,
    avatar: profile.avatar,
    bio: profile.bio,
    joinDate: new Date(profile.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    spoilerDefault: profile.spoiler_default,
    privateProfile: profile.is_private,
  };

  // Replay the entrance animation when moving to a different section
  // (Discover, Clubs, ...). Opening a club stays inside the Clubs section.
  const section = useLocation().pathname.split("/")[1];
  const [animatedSection, setAnimatedSection] = useState(section);
  if (section !== animatedSection) {
    setAnimatedSection(section);
    setAnimateIn(true);
  }
  useEffect(() => {
    if (!animateIn) return;
    const t = setTimeout(() => setAnimateIn(false), 600);
    return () => clearTimeout(t);
  }, [animateIn, section]);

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

  const totalBooks = Object.values(userBooks).flat().length;
  const totalPages = Object.values(userBooks).flat().reduce((sum, id) => {
    const b = BOOKS.find(book => book.id === id);
    return sum + (b?.pages || 0);
  }, 0);
  const readCount = userBooks.read?.length || 0;

  const value = {
    userBooks, setUserBooks,
    selectedBook, setSelectedBook,
    moodFilter, setMoodFilter,
    genreFilter, setGenreFilter,
    searchQuery, setSearchQuery,
    toast, showToast,
    animateIn,
    userRatings, setUserRatings,
    readingProgress, setReadingProgress,
    followedReaders, setFollowedReaders,
    joinedClubs, setJoinedClubs,
    userProfile,
    addToShelf, removeFromShelf, getBookShelf,
    totalBooks, totalPages, readCount,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}
