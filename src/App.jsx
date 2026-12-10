import { Navigate, Route, Routes } from "react-router";
import AppStateProvider from "./state/AppStateProvider";
import { useAppState } from "./state/appStateContext";
import AuthProvider from "./auth/AuthProvider";
import { useAuth } from "./auth/authContext";
import { supabaseConfigured } from "./lib/supabase";
import GlobalStyles from "./components/GlobalStyles";
import Sidebar from "./components/Sidebar";
import BookModal from "./components/BookModal";
import Toast from "./components/Toast";
import StatusScreen from "./components/StatusScreen";
import DiscoverPage from "./pages/DiscoverPage";
import TalksPage from "./pages/TalksPage";
import ClubsPage from "./pages/ClubsPage";
import ClubDetailPage from "./pages/ClubDetailPage";
import TrustedVoicesPage from "./pages/TrustedVoicesPage";
import ShelvesPage from "./pages/ShelvesPage";
import StatsPage from "./pages/StatsPage";
import ProfilePage from "./pages/ProfilePage";
import LandingPage from "./pages/auth/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// The signed-in app: sidebar plus one page at a time.
function Layout() {
  const { selectedBook, setSelectedBook } = useAppState();
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#121212", color: "#e0e0e0", fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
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
    </div>
  );
}

function Screens() {
  const { loading, user, profile, signOut } = useAuth();

  if (loading) return <StatusScreen />;

  return (
    <Routes>
      {/* Reached from the password-reset email, signed in or not. */}
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {!user ? (
        // Signed out: only the welcome and account screens. Nothing else.
        <>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      ) : !profile ? (
        <Route path="*" element={
          <StatusScreen title="We couldn't load your profile" message="Please try again in a moment.">
            <button onClick={signOut} style={{ marginTop: 20, background: "none", border: "none", color: "#E8A838", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>Log out</button>
          </StatusScreen>
        } />
      ) : (
        <>
          <Route path="/login" element={<Navigate to="/discover" replace />} />
          <Route path="/signup" element={<Navigate to="/discover" replace />} />
          <Route path="*" element={
            // Fresh state per account, so nothing carries over between readers on one computer.
            <AppStateProvider key={user.id}>
              <Layout />
            </AppStateProvider>
          } />
        </>
      )}
    </Routes>
  );
}

export default function App() {
  if (!supabaseConfigured) {
    return (
      <>
        <GlobalStyles />
        <StatusScreen
          title="Stacks isn't connected yet"
          message="This copy of Stacks doesn't have its Supabase settings. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY, then reload."
        />
      </>
    );
  }
  return (
    <AuthProvider>
      <GlobalStyles />
      <Screens />
    </AuthProvider>
  );
}
