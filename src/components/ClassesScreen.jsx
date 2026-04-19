import { useState } from "react";

export default function ClassesScreen({ isPaid, onUpgrade }) {
  const [view, setView] = useState("book"); // book | info

  const CLASSES = [
    { name: "Strength by Mini", day: "Monday", time: "6:30 PM", spots: 4, emoji: "🏋️" },
    { name: "Mini Circuits",    day: "Wednesday", time: "6:30 PM", spots: 8, emoji: "⚡" },
    { name: "Mini Flow",        day: "Thursday", time: "6:30 PM", spots: 6, emoji: "🌿" },
    { name: "Tone & Tighten",   day: "Saturday", time: "9:00 AM", spots: 3, emoji: "💪" },
  ];

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>Classes</div>
        <div style={s.subhead}>Book your in-person sessions</div>
      </div>

      {/* Tab switcher */}
      <div style={s.tabRow}>
        <button onClick={() => setView("book")} style={{ ...s.tabBtn, ...(view === "book" ? s.tabOn : {}) }}>
          Book a class
        </button>
        <button onClick={() => setView("info")} style={{ ...s.tabBtn, ...(view === "info" ? s.tabOn : {}) }}>
          Class info
        </button>
      </div>

      {view === "book" && (
        <>
          <div style={s.sectionLabel}>UPCOMING CLASSES</div>
          {CLASSES.map((cls, i) => (
            <div key={i} style={s.classCard}>
              <div style={s.classLeft}>
                <div style={s.classEmoji}>{cls.emoji}</div>
                <div>
                  <div style={s.className}>{cls.name}</div>
                  <div style={s.classTime}>{cls.day} · {cls.time}</div>
                  <div style={s.spotsLeft}>{cls.spots} spots left</div>
                </div>
              </div>
              <button style={s.bookBtn} onClick={() => window.open("https://bookwhen.com/minisfitnessclasses", "_blank")}>
                Book
              </button>
            </div>
          ))}

          {/* Embedded Bookwhen */}
          <div style={s.sectionLabel}>FULL SCHEDULE & BOOKING</div>
          <div style={s.iframeWrap}>
            <iframe
              src="https://bookwhen.com/minisfitnessclasses/iframe"
              frameBorder="0"
              scrolling="yes"
              seamless="seamless"
              style={s.iframe}
              title="Book a Mini Fitness class"
            />
          </div>
        </>
      )}

      {view === "info" && (
        <>
          <div style={s.sectionLabel}>OUR CLASSES</div>
          {[
            { name: "Strength by Mini", desc: "Full body strength training combining dumbbells, kettlebells and bodyweight exercises. Suitable for all levels.", emoji: "🏋️", duration: "45 min" },
            { name: "Mini Circuits",    desc: "High energy circuit training rotating through timed stations. Builds strength, endurance and coordination.", emoji: "⚡", duration: "45 min" },
            { name: "Mini Flow",        desc: "Slower, controlled mobility and flexibility class with influences from yoga and Pilates. Perfect for recovery.", emoji: "🌿", duration: "50 min" },
            { name: "Tone & Tighten",   desc: "Core stability and lower body strength focus using resistance exercises and bodyweight movements.", emoji: "💪", duration: "45 min" },
          ].map((cls, i) => (
            <div key={i} style={s.infoCard}>
              <div style={s.infoTop}>
                <div style={s.infoEmoji}>{cls.emoji}</div>
                <div>
                  <div style={s.infoName}>{cls.name}</div>
                  <div style={s.infoDur}>{cls.duration} · Small group · Max 12</div>
                </div>
              </div>
              <div style={s.infoDesc}>{cls.desc}</div>
            </div>
          ))}

          <div style={s.sectionLabel}>WHAT TO BRING</div>
          <div style={s.infoCard}>
            {["Trainers and comfortable workout clothes", "Water bottle", "Small towel", "Yourself and a great attitude! 💪"].map((item, i) => (
              <div key={i} style={s.bringRow}>
                <div style={s.bringDot}/>
                <div style={s.bringText}>{item}</div>
              </div>
            ))}
          </div>

          <div style={s.sectionLabel}>LOCATION & PRICING</div>
          <div style={s.infoCard}>
            <div style={s.infoRow}><span style={s.infoLabel}>Price</span><span style={s.infoVal}>£7–£10 per class</span></div>
            <div style={s.infoRow}><span style={s.infoLabel}>Class size</span><span style={s.infoVal}>Max 12 people</span></div>
            <div style={s.infoRow}><span style={s.infoLabel}>Duration</span><span style={s.infoVal}>45–50 minutes</span></div>
            <div style={s.infoRow}><span style={s.infoLabel}>Level</span><span style={s.infoVal}>All levels welcome</span></div>
          </div>

          <button style={s.bookNowBtn} onClick={() => setView("book")}>
            Book a class →
          </button>
        </>
      )}

      <div style={{ height: 20 }} />
    </div>
  );
}

const s = {
  root: { background: "#fff", minHeight: "100%" },
  header: { padding: "48px 20px 16px", background: "#111" },
  logo: { fontFamily: "'Montserrat',sans-serif", fontSize: "22px", fontWeight: "800", color: "#fff" },
  subhead: { fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "3px" },
  tabRow: { display: "flex", borderBottom: "1px solid #fce8f0" },
  tabBtn: { flex: 1, padding: "14px 8px", background: "none", border: "none", fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: "700", color: "#c9a8b5", cursor: "pointer", borderBottom: "2px solid transparent" },
  tabOn: { color: "#111", borderBottom: "2px solid #111" },
  sectionLabel: { padding: "12px 20px 8px", fontSize: "9px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", color: "#c9a8b5", letterSpacing: "1.5px" },
  classCard: { margin: "0 16px 10px", padding: "14px 16px", border: "1px solid #fce8f0", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fffafc" },
  classLeft: { display: "flex", alignItems: "center", gap: "12px" },
  classEmoji: { fontSize: "24px", flexShrink: 0 },
  className: { fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "700", color: "#111" },
  classTime: { fontSize: "11px", color: "#999", marginTop: "2px" },
  spotsLeft: { fontSize: "10px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", color: "#c2185b", marginTop: "3px" },
  bookBtn: { background: "#111", color: "#fff", border: "none", borderRadius: "20px", padding: "8px 16px", fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: "700", cursor: "pointer", flexShrink: 0 },
  iframeWrap: { margin: "0 16px 16px", borderRadius: "12px", overflow: "hidden", border: "1px solid #fce8f0" },
  iframe: { display: "block", border: "none", width: "100%", height: "600px" },
  infoCard: { margin: "0 16px 10px", padding: "16px", border: "1px solid #fce8f0", borderRadius: "12px", background: "#fffafc" },
  infoTop: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" },
  infoEmoji: { fontSize: "24px", flexShrink: 0 },
  infoName: { fontFamily: "'Montserrat',sans-serif", fontSize: "13px", fontWeight: "700", color: "#111" },
  infoDur: { fontSize: "11px", color: "#999", marginTop: "2px" },
  infoDesc: { fontSize: "12px", color: "#555", lineHeight: "1.6" },
  bringRow: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" },
  bringDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#c2185b", flexShrink: 0 },
  bringText: { fontSize: "12px", color: "#555" },
  infoRow: { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #fdf0f3" },
  infoLabel: { fontSize: "12px", color: "#999", fontFamily: "'Montserrat',sans-serif", fontWeight: "600" },
  infoVal: { fontSize: "12px", color: "#111", fontFamily: "'Montserrat',sans-serif", fontWeight: "700" },
  bookNowBtn: { margin: "8px 16px 16px", width: "calc(100% - 32px)", background: "#111", color: "#fff", border: "none", borderRadius: "10px", padding: "14px", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "700", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.8px" },
};
