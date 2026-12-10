import { useAppState } from "../state/appStateContext";

export default function Toast() {
  const { toast } = useAppState();
  if (!toast) return null;
  return (
    <div style={{
      position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
      background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
      padding: "12px 28px", borderRadius: 12, fontSize: 14, fontWeight: 700,
      boxShadow: "0 8px 30px rgba(232,168,56,0.3)", zIndex: 2000,
      animation: "toastIn 0.3s ease",
    }}>
      {toast}
    </div>
  );
}

