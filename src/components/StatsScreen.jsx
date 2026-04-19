import { useState } from "react";

const LIFTS = [
  {name:"Goblet squat",    weight:"12kg", pct:72},
  {name:"Dumbbell press",  weight:"8kg",  pct:52},
  {name:"Kettlebell swing",weight:"16kg", pct:85},
  {name:"Romanian DL",     weight:"20kg", pct:66},
];
const SESSIONS = [
  {name:"Strength by Mini",date:"Today",   duration:"47 min",pb:true,  emoji:"🏋️"},
  {name:"Mini Flow",        date:"Monday",  duration:"50 min",pb:false, emoji:"🌿"},
  {name:"Mini Circuits",    date:"Saturday",duration:"45 min",pb:false, emoji:"⚡"},
  {name:"Tone & Tighten",   date:"Friday",  duration:"44 min",pb:false, emoji:"💪"},
];
const MONTHS = [{label:"Jan",n:8},{label:"Feb",n:11},{label:"Mar",n:13},{label:"Apr",n:14}];

export default function StatsScreen() {
  const [logging, setLogging]   = useState(false);
  const [saved, setSaved]       = useState(false);
  const [form, setForm]         = useState({cls:"",duration:"",weight:"",notes:""});

  const save = () => { setSaved(true); setLogging(false); setTimeout(()=>setSaved(false),3000); };

  if (logging) return (
    <div style={s.root}>
      <div style={s.logHeader}>
        <button onClick={()=>setLogging(false)} style={s.backBtn}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <span style={s.logTitle}>Log Workout</span>
        <div style={{width:32}}/>
      </div>
      <div style={s.logForm}>
        <div style={s.fieldLabel}>CLASS</div>
        <select style={s.input} value={form.cls} onChange={e=>setForm({...form,cls:e.target.value})}>
          <option value="">Select a class...</option>
          {["Strength by Mini","Mini Circuits","Mini Flow","Tone & Tighten"].map(c=><option key={c}>{c}</option>)}
        </select>
        <div style={s.fieldLabel}>DURATION (MINS)</div>
        <input style={s.input} type="number" placeholder="45" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}/>
        <div style={s.fieldLabel}>HEAVIEST WEIGHT</div>
        <input style={s.input} type="text" placeholder="e.g. 12kg" value={form.weight} onChange={e=>setForm({...form,weight:e.target.value})}/>
        <div style={s.fieldLabel}>NOTES (OPTIONAL)</div>
        <textarea style={{...s.input,height:"80px",resize:"none"}} placeholder="How did it feel? Any PBs?" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
        <div style={s.appleToggleRow}>
          <span style={{fontSize:"18px"}}>⌚</span>
          <span style={s.appleToggleText}>Auto-fill from Apple Watch</span>
          <div style={s.toggle}><div style={s.toggleThumb}/></div>
        </div>
        <button style={s.saveBtn} onClick={save}>Save workout</button>
      </div>
    </div>
  );

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>My Progress</div>
        <div style={s.subhead}>April 2026 · 14 sessions</div>
      </div>
      <div style={s.statsGrid}>
        {[{v:"14",l:"Workouts"},{v:"10.5h",l:"Active time"},{v:"16kg",l:"Heaviest lift"},{v:"3 🔥",l:"Streak"}].map(x=>(
          <div key={x.l} style={s.statCard}><div style={s.statV}>{x.v}</div><div style={s.statL}>{x.l}</div></div>
        ))}
      </div>
      <div style={s.sectionLabel}>MONTHLY SESSIONS</div>
      <div style={s.chartRow}>
        {MONTHS.map(m=>(
          <div key={m.label} style={s.chartCol}>
            <div style={{...s.bar,height:`${m.n*5}px`}}/>
            <div style={s.barN}>{m.n}</div>
            <div style={s.barMon}>{m.label}</div>
          </div>
        ))}
      </div>
      <div style={s.sectionLabel}>STRENGTH PROGRESS</div>
      <div style={s.lifts}>
        {LIFTS.map(l=>(
          <div key={l.name} style={s.liftItem}>
            <div style={s.liftRow}><span style={s.liftName}>{l.name}</span><span style={s.liftW}>{l.weight}</span></div>
            <div style={s.progBg}><div style={{...s.progFill,width:`${l.pct}%`}}/></div>
          </div>
        ))}
      </div>
      {saved
        ? <div style={s.successBanner}>✓ Workout logged successfully!</div>
        : <button style={s.logBtn} onClick={()=>setLogging(true)}>+ Log today's workout</button>
      }
      <div style={s.sectionLabel}>RECENT SESSIONS</div>
      {SESSIONS.map((ses,i)=>(
        <div key={i} style={s.sesRow}>
          <div style={s.sesThumb}>{ses.emoji}</div>
          <div style={{flex:1}}><div style={s.sesName}>{ses.name}</div><div style={s.sesMeta}>{ses.date} · {ses.duration}</div></div>
          {ses.pb && <div style={s.pbTag}>PB 🎉</div>}
        </div>
      ))}
      <div style={{height:20}}/>
    </div>
  );
}

const s = {
  root:{background:"#fff",minHeight:"100%"},
  header:{padding:"48px 20px 16px",background:"#111"},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#fff"},
  subhead:{fontSize:"12px",color:"rgba(255,255,255,0.4)",marginTop:"3px"},
  statsGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",padding:"16px 16px 4px"},
  statCard:{background:"#fdf0f3",borderRadius:"12px",padding:"14px"},
  statV:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#111"},
  statL:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",textTransform:"uppercase",letterSpacing:"0.5px",marginTop:"3px"},
  sectionLabel:{padding:"12px 20px 8px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px"},
  chartRow:{display:"flex",gap:"16px",padding:"0 20px 16px",alignItems:"flex-end"},
  chartCol:{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"},
  bar:{width:"32px",background:"#111",borderRadius:"4px 4px 0 0"},
  barN:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#111"},
  barMon:{fontSize:"9px",color:"#c9a8b5",fontFamily:"'Montserrat',sans-serif",fontWeight:"600"},
  lifts:{padding:"0 16px 8px",display:"flex",flexDirection:"column",gap:"12px"},
  liftItem:{},
  liftRow:{display:"flex",justifyContent:"space-between",marginBottom:"5px"},
  liftName:{fontSize:"12px",fontFamily:"'Montserrat',sans-serif",fontWeight:"600",color:"#555"},
  liftW:{fontSize:"12px",fontFamily:"'Montserrat',sans-serif",fontWeight:"800",color:"#111"},
  progBg:{height:"4px",background:"#fce8f0",borderRadius:"2px"},
  progFill:{height:"4px",background:"#111",borderRadius:"2px"},
  logBtn:{margin:"8px 16px 16px",width:"calc(100% - 32px)",background:"#111",color:"#fff",border:"none",borderRadius:"10px",padding:"14px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",cursor:"pointer",textTransform:"uppercase",letterSpacing:"0.8px"},
  successBanner:{margin:"8px 16px 16px",padding:"14px",background:"#f0fff4",border:"1px solid #86efac",borderRadius:"10px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#166534",textAlign:"center"},
  sesRow:{margin:"0 16px",padding:"11px 0",borderBottom:"1px solid #fdf0f3",display:"flex",alignItems:"center",gap:"12px"},
  sesThumb:{width:"42px",height:"42px",background:"#fdf0f3",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px"},
  sesName:{fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#111"},
  sesMeta:{fontSize:"11px",color:"#999",marginTop:"2px"},
  pbTag:{fontSize:"11px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",background:"#fff8e1",color:"#92400e",padding:"4px 8px",borderRadius:"6px",flexShrink:0},
  // log form
  logHeader:{padding:"48px 16px 16px",background:"#111",display:"flex",alignItems:"center",justifyContent:"space-between"},
  backBtn:{background:"none",border:"none",cursor:"pointer",padding:"4px",display:"flex"},
  logTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"14px",fontWeight:"800",color:"#fff"},
  logForm:{padding:"20px 16px"},
  fieldLabel:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px",marginBottom:"6px",marginTop:"16px"},
  input:{width:"100%",padding:"12px 14px",border:"1px solid #f0dde5",borderRadius:"10px",fontSize:"13px",fontFamily:"'Lato',sans-serif",color:"#111",background:"#fff",outline:"none"},
  appleToggleRow:{display:"flex",alignItems:"center",gap:"10px",padding:"14px",background:"#fdf0f3",borderRadius:"10px",marginTop:"16px"},
  appleToggleText:{flex:1,fontSize:"12px",fontFamily:"'Montserrat',sans-serif",fontWeight:"600",color:"#111"},
  toggle:{width:"36px",height:"20px",background:"#111",borderRadius:"10px",padding:"2px",display:"flex",alignItems:"center",justifyContent:"flex-end"},
  toggleThumb:{width:"16px",height:"16px",background:"#fff",borderRadius:"50%"},
  saveBtn:{marginTop:"24px",width:"100%",background:"#111",color:"#fff",border:"none",borderRadius:"10px",padding:"14px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",cursor:"pointer",textTransform:"uppercase",letterSpacing:"0.8px"},
};
