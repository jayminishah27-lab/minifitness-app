export default function CommunityScreen({ isPaid, onUpgrade }) {
  const WHATSAPP_NUMBER = "447377354942";
  const WHATSAPP_MESSAGE = encodeURIComponent("Hi Mini Fitness! I'd love to find out more about joining.");
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  const FAQS = [
    { q: "What level do I need to be?", a: "All our classes are beginner friendly. You don't need any experience — just show up!" },
    { q: "What should I bring?", a: "Trainers, comfortable clothes, a water bottle and a small towel. We provide all equipment." },
    { q: "How do I book a class?", a: "Head to the Classes tab and book directly through our booking system." },
    { q: "Can I cancel a booking?", a: "Yes — you can cancel via the Classes tab or message us on WhatsApp." },
    { q: "Do you offer personal training?", a: "Yes! Message us on WhatsApp and we'll get you set up with a personal training session." },
  ];

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>Community</div>
        <div style={s.subhead}>Get in touch with Mini Fitness</div>
      </div>

      {/* Main WhatsApp CTA */}
      <div style={s.whatsappCard}>
        <div style={s.waTop}>
          <div style={s.waIcon}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.054 23.5l5.805-1.517A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.848 0-3.568-.502-5.042-1.375l-.361-.214-3.444.9.921-3.363-.235-.375A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
          </div>
          <div>
            <div style={s.waTitle}>Chat with us on WhatsApp</div>
            <div style={s.waSub}>We usually reply within a few hours</div>
          </div>
        </div>
        <button style={s.waBtn} onClick={() => window.open(WHATSAPP_URL, "_blank")}>
          Open WhatsApp →
        </button>
      </div>

      {/* Quick message options */}
      <div style={s.sectionLabel}>QUICK MESSAGES</div>
      {[
        { label: "👋 I want to join Mini Fitness", msg: "Hi Mini Fitness! I'd love to find out more about joining." },
        { label: "📅 Book a class", msg: "Hi! I'd like to book a class. Can you help?" },
        { label: "💳 Ask about membership", msg: "Hi! I'd like to find out more about the membership options." },
        { label: "❓ I have a question", msg: "Hi Mini Fitness! I have a question I'd like to ask." },
      ].map((item, i) => (
        <div key={i} style={s.quickMsg} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(item.msg)}`, "_blank")}>
          <span style={s.quickMsgText}>{item.label}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a8b5" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </div>
      ))}

      {/* FAQs */}
      <div style={s.sectionLabel}>FREQUENTLY ASKED</div>
      {FAQS.map((faq, i) => (
        <FaqItem key={i} q={faq.q} a={faq.a} />
      ))}

      {/* Social links */}
      <div style={s.sectionLabel}>FOLLOW US</div>
      <div style={s.socialRow}>
        <div style={s.socialCard} onClick={() => window.open("https://www.instagram.com/minisfitnessandnutrition", "_blank")}>
          <div style={s.socialIcon}>📸</div>
          <div style={s.socialName}>Instagram</div>
          <div style={s.socialHandle}>@minisfitnessandnutrition</div>
        </div>
        <div style={s.socialCard} onClick={() => window.open("https://minifitness.co.uk", "_blank")}>
          <div style={s.socialIcon}>🌐</div>
          <div style={s.socialName}>Website</div>
          <div style={s.socialHandle}>minifitness.co.uk</div>
        </div>
      </div>

      <div style={{ height: 20 }} />
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = require("react").useState(false);
  return (
    <div style={s.faqItem} onClick={() => setOpen(!open)}>
      <div style={s.faqRow}>
        <div style={s.faqQ}>{q}</div>
        <div style={{ ...s.faqChevron, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▼</div>
      </div>
      {open && <div style={s.faqA}>{a}</div>}
    </div>
  );
}

const s = {
  root: { background: "#fff", minHeight: "100%" },
  header: { padding: "48px 20px 16px", background: "#111" },
  logo: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#fff" },
  subhead: { fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "3px" },
  whatsappCard: { margin: "16px 16px 8px", padding: "20px", background: "#25D366", borderRadius: "14px" },
  waTop: { display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" },
  waIcon: { width: "48px", height: "48px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  waTitle: { fontFamily: "'Montserrat',sans-serif", fontSize: "15px", fontWeight: "800", color: "#fff" },
  waSub: { fontSize: "11px", color: "rgba(255,255,255,0.7)", marginTop: "2px" },
  waBtn: { width: "100%", background: "#fff", color: "#25D366", border: "none", borderRadius: "10px", padding: "13px", fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "800", cursor: "pointer" },
  sectionLabel: { padding: "12px 20px 8px", fontSize: "9px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", color: "#c9a8b5", letterSpacing: "1.5px" },
  quickMsg: { margin: "0 16px", padding: "13px 0", borderBottom: "1px solid #fdf0f3", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" },
  quickMsgText: { fontSize: "13px", color: "#111", fontFamily: "'Montserrat',sans-serif", fontWeight: "600" },
  faqItem: { margin: "0 16px", padding: "13px 0", borderBottom: "1px solid #fdf0f3", cursor: "pointer" },
  faqRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  faqQ: { fontSize: "13px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", color: "#111", flex: 1, paddingRight: "12px" },
  faqChevron: { fontSize: "10px", color: "#c9a8b5", transition: "transform 0.2s", flexShrink: 0 },
  faqA: { fontSize: "12px", color: "#666", lineHeight: "1.6", marginTop: "8px" },
  socialRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", padding: "0 16px 8px" },
  socialCard: { padding: "16px", background: "#fdf0f3", borderRadius: "12px", textAlign: "center", cursor: "pointer" },
  socialIcon: { fontSize: "24px", marginBottom: "6px" },
  socialName: { fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: "800", color: "#111" },
  socialHandle: { fontSize: "10px", color: "#c9a8b5", marginTop: "2px" },
};
