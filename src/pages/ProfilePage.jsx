import { useAppState } from "../state/appStateContext";

export default function ProfilePage() {
  const { userProfile, setUserProfile, editingProfile, setEditingProfile, totalBooks, readCount, userRatings, followedReaders, showToast } = useAppState();
  return (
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
  );
}

