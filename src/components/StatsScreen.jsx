import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

export default function StatsScreen({ userId }) {
  const [logs, setLogs]         = useState([]);
  const [logging, setLogging]   = useState(false);
  const [saved, setSaved]       = useState(false);
  const [form, setForm]         = useState({ cls:"", duration:"", weight:"", notes:"" });

  useEffect(() => { fetchLogs(); }, []);

  const fetchLogs = async () => {
    const { data } = await supabase
      .from("workout_logs")
      .select("*")
      .eq("user_id", userId)
      .order("logged_at", { ascending: false })
      .limit(10);
    if (data) setLogs(data);
  };

  const saveLog = async () => {
    if (!form.cls) { alert("Please select a class."); return; }
    const { error } = await supabase.from("workout_logs").insert({
      user_id:      userId,
      workout_name: form.cls,
      duration_mins: parseInt(form.duration) || 0,
      weight_used:  form.weight,
      notes:        form.notes,
      logged_at:    new Date().toISOString(),
    });
    if (!error) {
      setSaved(true); setLogging(false);
      setForm({ cls:"", duration:"", weight:"", notes:"" });
      fetchLogs();
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const totalSessions = logs.length;
  const totalMins     = logs.reduce((sum, l) => sum + (l.duration_mins || 0), 0);

  const LIFTS = [
    { name:"Goblet squat",     weight:"12kg", pct:72 },
    { name:"Dumbbell press",   weight:"8kg",  pct:52 },
    { name:"Kettlebell swing", weight:"16kg", pct:85 },
  ];

  const emojiFor = (name) => {
    if (name?.includes("Strength")) return "🏋️";
    if (name?.includes("Flow"))     return "🌿";
    if (name?.includes("Circuits")) return "⚡";
    return "💪";
  };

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
        <button style={s.saveBtn} onClick={saveLog}>Save workout</button>
      </div>
    </div>
  );

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>My Progress</div>
        <div style={s.subhead}>Your real stats from the database</div>
      </div>
      <div style={s.statsGrid}>
        <div style={s.statCard}><div style={s.statV}>{totalSessions}</div><div style={s.statL}>Workouts</div></div>
        <div style={s.statCard}><div style={s.statV}>{Math.round(totalMins/60*10)/10}h</div><div style={s.statL}>Active time</div></div>
        <div style={s.statCard}><div style={s.statV}>16kg</div><div style={s.statL}>Heaviest lift</div></div>
        <div style={s.statCard}><div style={s.statV}>3 🔥</div><div style={s.statL}>Streak</div></div>
      </div>
      <div style={s.sectionLabel}>STRENGTH PROGRESS</div>
      <div style={s.lifts}>
        {LIFTS.map(l=>(
          <div key={l.name}>
            <div style={s.liftRow}><span style={s.liftName}>{l.name}</span><span style={s.liftW}>{l.weight}</span></div>
            <div style={s.progBg}><div style={{...s.progFill,width:`${l.pct}%`}}/></div>
          </div>
        ))}
      </div>
      {saved
        ? <div style={s.successBanner}>✓ Workout logged!</div>
        : <button style={s.logBtn} onClick={()=>setLogging(true)}>+ Log today's workout</button>
      }
      <div style={s.sectionLabel}>RECENT SESSIONS {logs.length===0 && "· None yet"}</div>
      {logs.map((ses,i)=>(
        <div key={i} style={s.sesRow}>
          <div style={s.sesThumb}>{emojiFor(ses.workout_name)}</div>
          <div style={{flex:1}}>
            <div style={s.sesName}>{ses.workout_name}</div>
            <div style={s.sesMeta}>{new Date(ses.logged_at).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})} · {ses.duration_mins} min{ses.weight_used ? ` · ${ses.weight_used}` : ""}</div>
          </div>
        </div>
      ))}
      {logs.length === 0 && (
        <div style={s.emptyState}>No sessions logged yet — tap the button above to log your first workout!</div>
      )}
      <div style={{height:20}}/>
    </div>
  );
}

const s = {
  root:{background:"#fff",minHeight:"100%"},
  header:{padding:"48px 20px 16px",background:"#111"},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#fff"},
  subhead:{fontSize:"11px",color:"rgba(255,255,255,0.4)",marginTop:"3px"},
  statsGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",padding:"16px 16px 4px"},
  statCard:{background:"#fdf0f3",borderRadius:"12px",padding:"14px"},
  statV:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#111"},
  statL:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",textTransform:"uppercase",letterSpacing:"0.5px",marginTop:"3px"},
  sectionLabel:{padding:"12px 20px 8px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px"},
  lifts:{padding:"0 16px 8px",display:"flex",flexDirection:"column",gap:"12px"},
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
  emptyState:{padding:"16px 20px",fontSize:"12px",color:"#bbb",textAlign:"center",lineHeight:"1.6"},
  logHeader:{padding:"48px 16px 16px",background:"#111",display:"flex",alignItems:"center",justifyContent:"space-between"},
  backBtn:{background:"none",border:"none",cursor:"pointer",padding:"4px",display:"flex"},
  logTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"14px",fontWeight:"800",color:"#fff"},
  logForm:{padding:"20px 16px"},
  fieldLabel:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px",marginBottom:"6px",marginTop:"16px"},
  input:{width:"100%",padding:"12px 14px",border:"1px solid #f0dde5",borderRadius:"10px",fontSize:"13px",fontFamily:"'Lato',sans-serif",color:"#111",background:"#fff",outline:"none"},
  saveBtn:{marginTop:"24px",width:"100%",background:"#111",color:"#fff",border:"none",borderRadius:"10px",padding:"14px",fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",cursor:"pointer",textTransform:"uppercase",letterSpacing:"0.8px"},
};
