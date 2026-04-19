import { useState } from "react";

const STRIPE_PUBLISHABLE_KEY = "pk_live_51Rbie9Cu3tqBw55HPer6SyTqorgnL4nG3NRnt9tFlOWracLfawnMjEJe1qckwSgGgRiYVkBwMCwm0Pz0myv5rmnS00gOYpAUr7";
const MONTHLY_PRICE_ID = "price_1TO1HACu3tqBw55HvvrsYx14";
const YEARLY_PRICE_ID  = "price_1TO1I2Cu3tqBw55HlEkPAa17";

export default function PaywallModal({ onClose, onSubscribe, userEmail }) {
  const [plan, setPlan]       = useState("monthly");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handleSubscribe = async () => {
    setLoading(true);
    setError("");
    try {
      const priceId = plan === "monthly" ? MONTHLY_PRICE_ID : YEARLY_PRICE_ID;
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, email: userEmail }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        <button style={s.closeBtn} onClick={onClose}>✕</button>
        <div style={s.logoMark}>MF</div>
        <div style={s.headline}>Unlock Mini Fitness</div>
        <div style={s.sub}>Join women building strength, confidence and consistency.</div>

        {/* Plan selector */}
        <div style={s.planRow}>
          <div style={{ ...s.planCard, ...(plan === "monthly" ? s.planCardOn : {}) }} onClick={() => setPlan("monthly")}>
            <div style={s.planName}>Monthly</div>
            <div style={s.planPrice}>£9.99<span style={s.planPer}>/mo</span></div>
            {plan === "monthly" && <div style={s.planCheck}>✓</div>}
          </div>
          <div style={{ ...s.planCard, ...(plan === "yearly" ? s.planCardOn : {}) }} onClick={() => setPlan("yearly")}>
            <div style={s.planSaveBadge}>SAVE 34%</div>
            <div style={s.planName}>Annual</div>
            <div style={s.planPrice}>£79<span style={s.planPer}>/yr</span></div>
            <div style={s.planEquiv}>£6.58/mo</div>
            {plan === "yearly" && <div style={s.planCheck}>✓</div>}
          </div>
        </div>

        {/* Features */}
        <div style={s.compareGrid}>
          <div style={s.compareCol}>
            <div style={s.compareHeader}>Free</div>
            {["4 taster workouts","Read community","Streak tracker"].map(f => (
              <div key={f} style={s.compareRow}><span style={s.tick}>✓</span><span style={s.compareText}>{f}</span></div>
            ))}
          </div>
          <div style={{ ...s.compareCol, ...s.compareColPaid }}>
            <div style={s.compareHeaderPaid}>Member</div>
            {["Full video library","Stats & lift tracker","Competitions & badges","Bookwhen class booking","Win free months 🎉"].map(f => (
              <div key={f} style={s.compareRow}><span style={s.tickPaid}>✓</span><span style={s.compareTextPaid}>{f}</span></div>
            ))}
          </div>
        </div>

        {/* Reward callout */}
        <div style={s.rewardBanner}>
          🏆 <strong>Weekly leaderboard winners get 1 month free!</strong>
        </div>

        {error && <div style={s.errorBox}>{error}</div>}

        <button style={{ ...s.primaryBtn, ...(loading ? s.primaryBtnLoading : {}) }} onClick={handleSubscribe} disabled={loading}>
          {loading ? "Redirecting to payment..." : `Subscribe ${plan === "monthly" ? "· £9.99/mo" : "· £79/yr"}`}
        </button>
        <div style={s.trialNote}>Secure payment via Stripe · Cancel anytime</div>
        <button style={s.ghostBtn} onClick={onClose}>Continue with free access</button>
      </div>
    </div>
  );
}

const s = {
  overlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100 },
  modal: { background: "#fff", width: "100%", borderRadius: "24px 24px 0 0", padding: "28px 20px 32px", position: "relative", maxHeight: "92%", overflowY: "auto", scrollbarWidth: "none" },
  closeBtn: { position: "absolute", top: "16px", right: "16px", background: "#f5f5f5", border: "none", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer", fontSize: "11px", color: "#888", display: "flex", alignItems: "center", justifyContent: "center" },
  logoMark: { width: "44px", height: "44px", borderRadius: "50%", background: "#111", fontFamily: "'Montserrat',sans-serif", fontWeight: "800", fontSize: "14px", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" },
  headline: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#111", textAlign: "center", marginBottom: "6px" },
  sub: { fontSize: "13px", color: "#999", textAlign: "center", marginBottom: "20px", lineHeight: "1.5" },
  planRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "16px" },
  planCard: { padding: "16px 12px", border: "1.5px solid #f0dde5", borderRadius: "12px", textAlign: "center", cursor: "pointer", position: "relative" },
  planCardOn: { border: "2px solid #111", background: "#fafafa" },
  planSaveBadge: { position: "absolute", top: "-10px", left: "50%", transform: "translateX(-50%)", background: "#111", color: "#fff", fontSize: "8px", fontFamily: "'Montserrat',sans-serif", fontWeight: "800", padding: "3px 8px", borderRadius: "10px", letterSpacing: "0.5px", whiteSpace: "nowrap" },
  planName: { fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: "700", color: "#999", marginBottom: "4px", textTransform: "uppercase" },
  planPrice: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#111" },
  planPer: { fontSize: "12px", fontWeight: "400", color: "#999" },
  planEquiv: { fontSize: "10px", color: "#c9a8b5", marginTop: "2px" },
  planCheck: { position: "absolute", top: "8px", right: "8px", fontSize: "12px", color: "#111", fontWeight: "800" },
  compareGrid: { display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: "10px", marginBottom: "14px" },
  compareCol: { background: "#f9f9f9", borderRadius: "12px", padding: "14px 12px" },
  compareColPaid: { background: "#fff0f5", border: "1.5px solid #e8b4c8" },
  compareHeader: { fontFamily: "'Montserrat',sans-serif", fontSize: "10px", fontWeight: "800", color: "#999", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" },
  compareHeaderPaid: { fontFamily: "'Montserrat',sans-serif", fontSize: "10px", fontWeight: "800", color: "#c2185b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" },
  compareRow: { display: "flex", alignItems: "flex-start", gap: "6px", marginBottom: "7px" },
  tick: { fontSize: "10px", color: "#bbb", flexShrink: 0, marginTop: "1px" },
  tickPaid: { fontSize: "10px", color: "#c2185b", flexShrink: 0, marginTop: "1px" },
  compareText: { fontSize: "11px", color: "#aaa", lineHeight: "1.4" },
  compareTextPaid: { fontSize: "11px", color: "#333", lineHeight: "1.4" },
  rewardBanner: { background: "#fffbea", border: "1px solid #fde68a", borderRadius: "10px", padding: "10px 14px", fontSize: "12px", color: "#92400e", marginBottom: "16px", lineHeight: "1.5" },
  errorBox: { background: "#fff0f5", border: "1px solid #f0b8cd", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#c2185b", marginBottom: "12px" },
  primaryBtn: { width: "100%", background: "#111", color: "#fff", border: "none", borderRadius: "12px", padding: "15px", fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "700", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "8px" },
  primaryBtnLoading: { opacity: 0.6 },
  trialNote: { fontSize: "11px", color: "#bbb", textAlign: "center", marginBottom: "12px" },
  ghostBtn: { width: "100%", background: "none", border: "none", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "600", color: "#bbb", cursor: "pointer", padding: "8px" },
};
