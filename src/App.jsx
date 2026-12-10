import { Navigate, Route, Routes } from "react-router";
import AppStateProvider from "./state/AppStateProvider";
import { useAppState } from "./state/appStateContext";
import GlobalStyles from "./components/GlobalStyles";
import Sidebar from "./components/Sidebar";
import BookModal from "./components/BookModal";
import Toast from "./components/Toast";
import WelcomeOverlay from "./components/WelcomeOverlay";
import DiscoverPage from "./pages/DiscoverPage";
import TalksPage from "./pages/TalksPage";
import ClubsPage from "./pages/ClubsPage";
import ClubDetailPage from "./pages/ClubDetailPage";
import TrustedVoicesPage from "./pages/TrustedVoicesPage";
import ShelvesPage from "./pages/ShelvesPage";
import StatsPage from "./pages/StatsPage";
import ProfilePage from "./pages/ProfilePage";

function Layout() {
  const { selectedBook, setSelectedBook } = useAppState();
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#121212", color: "#e0e0e0", fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <GlobalStyles />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main style={{ flex: 1, padding: "28px 36px", overflowY: "auto", maxHeight: "100vh" }}>
        <Routes>
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/talks" element={<TalksPage />} />
          <Route path="/clubs" element={<ClubsPage />} />
          <Route path="/clubs/:clubId" element={<ClubDetailPage />} />
          <Route path="/voices" element={<TrustedVoicesPage />} />
          <Route path="/shelves" element={<ShelvesPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/discover" replace />} />
        </Routes>
      </main>

      {/* Book Modal */}
      {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}

      {/* Toast */}
      <Toast />

      {/* Welcome Overlay */}
      <WelcomeOverlay />
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <Layout />
    </AppStateProvider>
  );
}
