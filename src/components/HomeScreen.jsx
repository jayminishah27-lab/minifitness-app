import { useState } from "react";

const CLASSES = [
  { id:1, name:"Strength by Mini",  duration:"45 min", level:"All levels",   tag:"Strength", emoji:"🏋️" },
  { id:2, name:"Mini Circuits",      duration:"45 min", level:"High energy",  tag:"Circuits", emoji:"⚡" },
  { id:3, name:"Mini Flow",          duration:"50 min", level:"Mobility",     tag:"Flow",     emoji:"🌿" },
  { id:4, name:"Tone & Tighten",     duration:"45 min", level:"Core & lower", tag:"Tone",     emoji:"💪" },
];
const FILTERS = ["All","Strength","Circuits","Flow","Tone"];
const DAYS    = ["M","T","W","T","F","S","S"];

export default function HomeScreen({ onNavigate, isPaid, profile, onSignOut }) {
  const [filter, setFilter]     = useState("All");
  const [showMenu, setShowMenu] = useState(false);
  const filtered  = filter === "All" ? CLASSES : CLASSES.filter(c => c.tag === filter);
  const firstName = profile?.name?.split(" ")[0] || "there";
  const initials  = profile?.name ? profile.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) : "MF";

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div>
          <div style={s.logo}>MINI FITNESS</div>
          <div style={s.headerSub}>Good morning, {firstName} 👋</div>
        </div>
        <div style={{position:"relative"}}>
          <div style={s.avatarWrap} onClick={()=>setShowMenu(!showMenu)}>
            <div style={s.avatar}>{initials}</div>
            {!isPaid && <div style={s.freePill}>FREE</div>}
          </div>
          {showMenu && (
            <div style={s.menu}>
              <div style={s.menuEmail}>{profile?.email}</div>
              <div style={s.menuDivider}/>
              <button style={s.menuItem} onClick={()=>{setShowMenu(false);onSignOut();}}>Sign out</button>
            </div>
          )}
        </div>
      </div>
      {!isPaid && (
        <div style={s.nudge} onClick={()=>onNavigate("stats")}>
          <span style={s.nudgeText}>✨ Upgrade to track your progress and compete</span>
          <span style={s.nudgeArrow}>›</span>
        </div>
      )}
      <div style={s.streakBar}>
        <div><div style={s.streakLabel}>WEEK STREAK</div><div style={s.streakVal}>3 🔥</div></div>
        <div style={s.days}>{DAYS.map((d,i)=><div key={i} style={{...s.dot,...(i<2?s.dotDone:i===2?s.dotToday:{})}}>{i<2?"✓":d}</div>)}</div>
      </div>
      <div style={s.sectionLabel}>FEATURED TODAY</div>
      <div style={s.featured} onClick={()=>onNavigate("workouts")}>
        <div>
          <div style={s.featTag}>Strength · Beginner friendly</div>
          <div style={s.featTitle}>{"Strength\nby Mini"}</div>
          <div style={s.featMeta}>45 min · Full body · Dumbbells</div>
        </div>
        <div style={s.playBtn}><svg width="14" height="14" viewBox="0 0 14 14" fill="#111"><path d="M2 1l10 6-10 6V1z"/></svg></div>
      </div>
      <div style={s.sectionLabel}>BROWSE CLASSES</div>
      <div style={s.pillRow}>{FILTERS.map(f=><button key={f} onClick={()=>setFilter(f)} style={{...s.pill,...(filter===f?s.pillOn:{})}}>{f}</button>)}</div>
      {filtered.map(cls=>(
        <div key={cls.id} style={s.row} onClick={()=>onNavigate("workouts")}>
          <div style={s.thumb}>{cls.emoji}</div>
          <div style={{flex:1}}><div style={s.rowName}>{cls.name}</div><div style={s.rowMeta}>{cls.duration} · {cls.level}</div></div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
        </div>
      ))}
      <div style={s.sectionLabel}>NEXT UP</div>
      <div style={s.upcoming}>
        <div style={s.upLeft}><div style={s.upDay}>THU</div><div style={s.upDate}>24</div></div>
        <div style={{flex:1}}><div style={s.upName}>Mini Flow</div><div style={s.upTime}>6:30 PM · Mobility & recovery</div></div>
        <div style={s.bookBtn}>Book</div>
      </div>
      <div style={{height:20}}/>
    </div>
  );
}

const s = {
  root:{background:"#fff",minHeight:"100%"},
  header:{padding:"48px 20px 12px",display:"flex",justifyContent:"space-between",alignItems:"flex-end"},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"16px",fontWeight:"800",color:"#111",letterSpacing:"1px"},
  headerSub:{fontSize:"13px",color:"#999",marginTop:"3px"},
  avatarWrap:{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",cursor:"pointer"},
  avatar:{width:"36px",height:"36px",borderRadius:"50%",background:"#111",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Montserrat',sans-serif",fontSize:"11px",fontWeight:"700"},
  freePill:{fontSize:"8px",fontFamily:"'Montserrat',sans-serif",fontWeight:"800",background:"#fce8f0",color:"#c2185b",padding:"2px 7px",borderRadius:"10px"},
  menu:{position:"absolute",top:"48px",right:0,background:"#fff",border:"1px solid #f0dde5",borderRadius:"10px",padding:"8px 0",zIndex:50,minWidth:"180px",boxShadow:"0 4px 16px rgba(0,0,0,0.1)"},
  menuEmail:{padding:"8px 14px",fontSize:"11px",color:"#999"},
  menuDivider:{height:"1px",background:"#f5f5f5",margin:"4px 0"},
  menuItem:{width:"100%",padding:"8px 14px",background:"none",border:"none",textAlign:"left",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#111",cursor:"pointer"},
  nudge:{margin:"0 16px 12px",padding:"10px 14px",background:"#fff0f5",border:"1px solid #f0b8cd",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"},
  nudgeText:{fontSize:"12px",fontFamily:"'Montserrat',sans-serif",fontWeight:"600",color:"#c2185b"},
  nudgeArrow:{fontSize:"18px",color:"#c2185b"},
  streakBar:{margin:"0 16px 16px",background:"#111",borderRadius:"14px",padding:"16px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"},
  streakLabel:{fontSize:"9px",color:"rgba(255,255,255,0.4)",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",letterSpacing:"1px"},
  streakVal:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#fff",marginTop:"2px"},
  days:{display:"flex",gap:"5px"},
  dot:{width:"28px",height:"28px",borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"rgba(255,255,255,0.3)",fontFamily:"'Montserrat',sans-serif",fontWeight:"700"},
  dotDone:{background:"rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.7)"},
  dotToday:{background:"#fff",color:"#111"},
  sectionLabel:{padding:"8px 20px 8px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px"},
  featured:{margin:"0 16px 16px",background:"#111",borderRadius:"14px",padding:"20px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"flex-end",minHeight:"120px"},
  featTag:{fontSize:"10px",color:"rgba(255,255,255,0.4)",fontFamily:"'Montserrat',sans-serif",fontWeight:"600",marginBottom:"8px",textTransform:"uppercase"},
  featTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#fff",lineHeight:"1.15",whiteSpace:"pre-line"},
  featMeta:{fontSize:"11px",color:"rgba(255,255,255,0.4)",marginTop:"6px"},
  playBtn:{width:"38px",height:"38px",borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},
  pillRow:{display:"flex",gap:"7px",padding:"0 16px 12px",overflowX:"auto",scrollbarWidth:"none"},
  pill:{flexShrink:0,padding:"6px 14px",borderRadius:"20px",border:"1px solid #f0dde5",background:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",color:"#c9a8b5",cursor:"pointer",textTransform:"uppercase"},
  pillOn:{background:"#111",color:"#fff",borderColor:"#111"},
  row:{margin:"0 16px",padding:"12px 0",borderBottom:"1px solid #fdf0f3",display:"flex",alignItems:"center",gap:"12px",cursor:"pointer"},
  thumb:{width:"46px",height:"46px",borderRadius:"10px",background:"#fdf0f3",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:0},
  rowName:{fontFamily:"'Montserrat',sans-serif",fontSize:"13px",fontWeight:"700",color:"#111"},
  rowMeta:{fontSize:"11px",color:"#999",marginTop:"2px"},
  upcoming:{margin:"0 16px 8px",padding:"14px 16px",border:"1px solid #fce8f0",borderRadius:"12px",display:"flex",alignItems:"center",gap:"14px",background:"#fffafc"},
  upLeft:{textAlign:"center",flexShrink:0},
  upDay:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1px"},
  upDate:{fontFamily:"'Montserrat',sans-serif",fontSize:"20px",fontWeight:"800",color:"#111"},
  upName:{fontFamily:"'Montserrat',sans-serif",fontSize:"13px",fontWeight:"700",color:"#111"},
  upTime:{fontSize:"11px",color:"#999",marginTop:"2px"},
  bookBtn:{marginLeft:"auto",background:"#111",color:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",padding:"7px 14px",borderRadius:"20px",flexShrink:0},
};
