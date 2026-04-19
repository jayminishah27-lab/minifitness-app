import { useState } from "react";

const VIDEOS = [
  { id:1, name:"Strength by Mini",          instructor:"Instructor Jade", duration:"45 min", level:"All levels",       tag:"Strength", emoji:"🏋️", free:true  },
  { id:2, name:"Mini Circuits",              instructor:"Instructor Jade", duration:"45 min", level:"High energy",      tag:"Circuits", emoji:"⚡", free:true  },
  { id:3, name:"Mini Flow",                  instructor:"Instructor Jade", duration:"50 min", level:"Beginner friendly",tag:"Flow",     emoji:"🌿", free:true  },
  { id:4, name:"Tone & Tighten",             instructor:"Instructor Jade", duration:"45 min", level:"Core & lower body",tag:"Tone",     emoji:"💪", free:true  },
  { id:5, name:"Strength by Mini — Advanced",instructor:"Instructor Jade", duration:"50 min", level:"Intermediate",     tag:"Strength", emoji:"🏋️", free:false },
  { id:6, name:"Morning Flow",               instructor:"Instructor Jade", duration:"30 min", level:"Mobility",         tag:"Flow",     emoji:"☀️", free:false },
  { id:7, name:"Mini Circuits Extreme",      instructor:"Instructor Jade", duration:"45 min", level:"Advanced",         tag:"Circuits", emoji:"⚡", free:false },
  { id:8, name:"Core & Glutes Focus",        instructor:"Instructor Jade", duration:"40 min", level:"All levels",       tag:"Tone",     emoji:"💪", free:false },
];

export default function WorkoutsScreen({ isPaid, onUpgrade }) {
  const [playing, setPlaying]   = useState(null);
  const [filter, setFilter]     = useState("All");
  const [progress, setProgress] = useState(0);

  const filters  = ["All","Strength","Circuits","Flow","Tone"];
  const filtered = filter === "All" ? VIDEOS : VIDEOS.filter(v => v.tag === filter);

  const handlePlay = (v) => {
    if (!isPaid && !v.free) { onUpgrade(); return; }
    setPlaying(v); setProgress(0);
  };

  if (playing) {
    return (
      <div style={s.root}>
        <div style={s.playerHeader}>
          <button onClick={() => setPlaying(null)} style={s.backBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <span style={s.playerTitle}>{playing.name}</span>
          <div style={{width:32}}/>
        </div>
        <div style={s.videoBox}>
          <div style={s.bigPlay}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="#111"><path d="M5 2l18 12L5 26V2z"/></svg>
          </div>
          <div style={s.videoLabel}>{playing.emoji} {playing.name}</div>
          <div style={s.videoDur}>{playing.duration}</div>
        </div>
        <div style={s.controls}>
          <input type="range" min="0" max="100" value={progress} onChange={e=>setProgress(e.target.value)} style={s.seekBar}/>
          <div style={s.timeRow}><span style={s.timeText}>0:00</span><span style={s.timeText}>{playing.duration}</span></div>
        </div>
        <div style={s.playerInfo}>
          <div style={s.playerName}>{playing.name}</div>
          <div style={s.playerMeta}>{playing.instructor} · {playing.level}</div>
        </div>
        <div style={s.actions}>
          <button style={s.logBtn}>+ Log this workout</button>
          <button style={s.outlineBtn}>Save for later</button>
        </div>
        {isPaid && (
          <div style={s.appleRow}>
            <span style={{fontSize:"22px"}}>⌚</span>
            <div><div style={s.appleTitle}>Apple Health connected</div><div style={s.appleSub}>This session will auto-sync to your Health app</div></div>
            <span style={{marginLeft:"auto",fontSize:"16px"}}>✓</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>Workouts</div>
        <div style={s.subhead}>{isPaid ? "Full library · all classes unlocked" : "4 free tasters · upgrade for full library"}</div>
      </div>
      <div style={s.pillRow}>
        {filters.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{...s.pill,...(filter===f?s.pillOn:{})}}>
            {f}
          </button>
        ))}
      </div>
      <div style={s.secLabel}>
        {isPaid ? "ALL CLASSES" : `FREE TASTERS + ${VIDEOS.filter(v=>!v.free).length} LOCKED`}
      </div>
      {filtered.map(v => {
        const locked = !isPaid && !v.free;
        return (
          <div key={v.id} style={{...s.videoRow,...(locked?s.videoRowLocked:{})}} onClick={()=>handlePlay(v)}>
            <div style={{...s.thumb,...(locked?s.thumbLocked:{})}}>
              {locked ? "🔒" : v.emoji}
            </div>
            <div style={{flex:1}}>
              <div style={s.vName}>{v.name}</div>
              <div style={s.vMeta}>{v.instructor} · {v.duration}</div>
              <div style={{...s.levelPill,...(locked?s.levelPillLocked:{})}}>{locked ? "Members only" : v.level}</div>
            </div>
            {locked
              ? <div style={s.upgradeTag}>Upgrade</div>
              : <div style={s.freeTag}>Free</div>
            }
          </div>
        );
      })}
      {!isPaid && (
        <div style={s.upsellCard} onClick={onUpgrade}>
          <div style={s.upsellTitle}>🎬 Unlock the full library</div>
          <div style={s.upsellSub}>{VIDEOS.filter(v=>!v.free).length} more classes + new ones added weekly</div>
          <div style={s.upsellBtn}>Start free trial →</div>
        </div>
      )}
      <div style={{height:20}}/>
    </div>
  );
}

const s = {
  root:{background:"#fff",minHeight:"100%"},
  header:{padding:"48px 20px 16px"},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#111"},
  subhead:{fontSize:"11px",color:"#c9a8b5",marginTop:"3px",fontFamily:"'Montserrat',sans-serif",fontWeight:"600"},
  pillRow:{display:"flex",gap:"7px",padding:"0 16px 16px",overflowX:"auto",scrollbarWidth:"none"},
  pill:{flexShrink:0,padding:"6px 14px",borderRadius:"20px",border:"1px solid #f0dde5",background:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",color:"#c9a8b5",cursor:"pointer",textTransform:"uppercase"},
  pillOn:{background:"#111",color:"#fff",borderColor:"#111"},
  secLabel:{padding:"0 20px 8px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px"},
  videoRow:{margin:"0 16px",padding:"12px 0",borderBottom:"1px solid #fdf0f3",display:"flex",alignItems:"center",gap:"12px",cursor:"pointer"},
  videoRowLocked:{opacity:0.65},
  thumb:{width:"72px",height:"54px",borderRadius:"10px",background:"#111",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",flexShrink:0},
  thumbLocked:{background:"#f5f5f5"},
  vName:{fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#111"},
  vMeta:{fontSize:"11px",color:"#999",marginTop:"2px"},
  levelPill:{display:"inline-block",marginTop:"4px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",background:"#fce8f0",color:"#c2185b",padding:"2px 8px",borderRadius:"4px",textTransform:"uppercase",letterSpacing:"0.3px"},
  levelPillLocked:{background:"#f5f5f5",color:"#bbb"},
  freeTag:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",background:"#fce8f0",color:"#c2185b",padding:"4px 8px",borderRadius:"20px",flexShrink:0},
  upgradeTag:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",background:"#111",color:"#fff",padding:"4px 8px",borderRadius:"20px",flexShrink:0},
  upsellCard:{margin:"16px 16px 8px",padding:"20px",background:"#fff0f5",border:"1.5px solid #f0b8cd",borderRadius:"14px",cursor:"pointer"},
  upsellTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"15px",fontWeight:"800",color:"#111",marginBottom:"4px"},
  upsellSub:{fontSize:"12px",color:"#999",marginBottom:"14px"},
  upsellBtn:{fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#c2185b"},
  // Player
  playerHeader:{padding:"48px 16px 16px",background:"#111",display:"flex",alignItems:"center",justifyContent:"space-between"},
  backBtn:{background:"none",border:"none",cursor:"pointer",padding:"4px",display:"flex"},
  playerTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"13px",fontWeight:"700",color:"#fff"},
  videoBox:{background:"#111",height:"220px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"12px"},
  bigPlay:{width:"64px",height:"64px",borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center"},
  videoLabel:{fontFamily:"'Montserrat',sans-serif",fontSize:"16px",fontWeight:"700",color:"#fff"},
  videoDur:{fontSize:"12px",color:"rgba(255,255,255,0.4)"},
  controls:{padding:"16px 20px 8px"},
  seekBar:{width:"100%",accentColor:"#111"},
  timeRow:{display:"flex",justifyContent:"space-between",marginTop:"4px"},
  timeText:{fontSize:"10px",color:"#bbb",fontFamily:"'Montserrat',sans-serif",fontWeight:"600"},
  playerInfo:{padding:"12px 20px 4px"},
  playerName:{fontFamily:"'Montserrat',sans-serif",fontSize:"18px",fontWeight:"800",color:"#111"},
  playerMeta:{fontSize:"12px",color:"#999",marginTop:"2px"},
  actions:{padding:"12px 16px",display:"flex",flexDirection:"column",gap:"8px"},
  logBtn:{background:"#111",color:"#fff",border:"none",borderRadius:"10px",padding:"14px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",cursor:"pointer",textTransform:"uppercase",letterSpacing:"0.5px"},
  outlineBtn:{background:"#fff",color:"#111",border:"1px solid #e8e8e8",borderRadius:"10px",padding:"12px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",cursor:"pointer"},
  appleRow:{margin:"0 16px 16px",padding:"14px 16px",background:"#fdf0f3",borderRadius:"12px",display:"flex",alignItems:"center",gap:"12px"},
  appleTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#111"},
  appleSub:{fontSize:"11px",color:"#999",marginTop:"1px"},
};
