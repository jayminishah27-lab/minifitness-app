export default function PaywallModal({ onClose, onSubscribe }) {
  return (
    <div style={s.overlay}>
      <div style={s.modal}>
        <button style={s.closeBtn} onClick={onClose}>✕</button>

        <div style={s.logoMark}>MF</div>
        <div style={s.headline}>Unlock Mini Fitness</div>
        <div style={s.sub}>Join hundreds of women building strength, confidence and consistency.</div>

        {/* Free vs Paid comparison */}
        <div style={s.compareGrid}>
          <div style={s.compareCol}>
            <div style={s.compareHeader}>Free</div>
            {["4 taster workouts","Read community chat","See leaderboard","Basic streak tracker"].map(f => (
              <div key={f} style={s.compareRow}><span style={s.tick}>✓</span><span style={s.compareText}>{f}</span></div>
            ))}
          </div>
          <div style={{ ...s.compareCol, ...s.compareColPaid }}>
            <div style={s.compareHeaderPaid}>Member · £9.99/mo</div>
            {["Full video library","Live community chat","Compete on leaderboard","Stats & lift tracker","Challenges & badges","Apple Health sync","Win free months! 🎉"].map(f => (
              <div key={f} style={s.compareRow}><span style={s.tickPaid}>✓</span><span style={s.compareTextPaid}>{f}</span></div>
            ))}
          </div>
        </div>

        {/* Reward callout */}
        <div style={s.rewardBanner}>
          🏆 <strong>Weekly leaderboard winners get a free month</strong> — just for showing up!
        </div>

        <button style={s.primaryBtn} onClick={onSubscribe}>
          Start free 7-day trial
        </button>
        <div style={s.trialNote}>Then £9.99/month · Cancel anytime · Or save 34% with annual plan</div>

        <button style={s.ghostBtn} onClick={onClose}>Continue with free access</button>
      </div>
    </div>
  );
}

const s = {
  overlay: {
    position: "absolute", inset: 0,
    background: "rgba(0,0,0,0.55)",
    display: "flex", alignItems: "flex-end", justifyContent: "center",
    zIndex: 100,
  },
  modal: {
    background: "#fff", width: "100%", borderRadius: "24px 24px 0 0",
    padding: "28px 20px 32px", position: "relative",
    maxHeight: "90%", overflowY: "auto", scrollbarWidth: "none",
  },
  closeBtn: {
    position: "absolute", top: "16px", right: "16px",
    background: "#f5f5f5", border: "none", borderRadius: "50%",
    width: "28px", height: "28px", cursor: "pointer",
    fontFamily: "'Montserrat',sans-serif", fontSize: "11px", color: "#888",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  logoMark: {
    width: "44px", height: "44px", borderRadius: "50%", background: "#111",
    fontFamily: "'Montserrat',sans-serif", fontWeight: "800", fontSize: "14px",
    color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 12px",
  },
  headline: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#111", textAlign: "center", marginBottom: "6px" },
  sub: { fontSize: "13px", color: "#999", textAlign: "center", marginBottom: "20px", lineHeight: "1.5" },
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
  rewardBanner: {
    background: "#fffbea", border: "1px solid #fde68a", borderRadius: "10px",
    padding: "10px 14px", fontSize: "12px", color: "#92400e",
    marginBottom: "16px", lineHeight: "1.5",
  },
  primaryBtn: {
    width: "100%", background: "#111", color: "#fff", border: "none",
    borderRadius: "12px", padding: "15px",
    fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "700",
    cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.8px",
    marginBottom: "8px",
  },
  trialNote: { fontSize: "11px", color: "#bbb", textAlign: "center", marginBottom: "12px" },
  ghostBtn: {
    width: "100%", background: "none", border: "none",
    fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "600",
    color: "#bbb", cursor: "pointer", padding: "8px",
  },
};
