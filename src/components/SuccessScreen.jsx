export default function SuccessScreen({ onContinue }) {
  return (
    <div style={s.root}>
      <div style={s.card}>
        <div style={s.tick}>🎉</div>
        <div style={s.title}>Welcome to Mini Fitness!</div>
        <div style={s.sub}>Your membership is now active. You have full access to all workouts, stats, competitions and the community.</div>
        <div style={s.features}>
          {["Full video library unlocked","Stats & lift tracker","Competitions & challenges","WhatsApp community access"].map(f => (
            <div key={f} style={s.featureRow}>
              <span style={s.featureTick}>✓</span>
              <span style={s.featureText}>{f}</span>
            </div>
          ))}
        </div>
        <button style={s.btn} onClick={onContinue}>Start training →</button>
      </div>
    </div>
  );
}

const s = {
  root: { minHeight: "100%", background: "linear-gradient(160deg,#fce8f0 0%,#fff 60%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 20px" },
  card: { background: "#fff", borderRadius: "20px", padding: "32px 24px", border: "1px solid #fce8f0", textAlign: "center" },
  tick: { fontSize: "52px", marginBottom: "16px" },
  title: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#111", marginBottom: "10px" },
  sub: { fontSize: "13px", color: "#999", lineHeight: "1.6", marginBottom: "24px" },
  features: { textAlign: "left", marginBottom: "24px" },
  featureRow: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" },
  featureTick: { color: "#c2185b", fontWeight: "800", fontSize: "14px", flexShrink: 0 },
  featureText: { fontSize: "13px", color: "#333", fontFamily: "'Montserrat',sans-serif", fontWeight: "600" },
  btn: { width: "100%", background: "#111", color: "#fff", border: "none", borderRadius: "10px", padding: "14px", fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "700", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.8px" },
};
