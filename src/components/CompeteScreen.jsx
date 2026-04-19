import { useState } from "react";

const BOARD = [
  {rank:1,name:"Emma R.",  sessions:14,streak:12,avatar:"ER",reward:true},
  {rank:2,name:"Sarah K.", sessions:12,streak:8, avatar:"SK",me:true},
  {rank:3,name:"Lauren T.",sessions:11,streak:7, avatar:"LT"},
  {rank:4,name:"Sophie M.",sessions:10,streak:5, avatar:"SM"},
  {rank:5,name:"Jade W.",  sessions:9, streak:4, avatar:"JW"},
  {rank:6,name:"Amy C.",   sessions:8, streak:3, avatar:"AC"},
];
const CHALLENGES = [
  {id:1,title:"April Grind",   desc:"Complete 12 sessions in April",    prog:14,target:12,done:true, emoji:"🏆",reward:"1 month free"},
  {id:2,title:"3-Week Streak", desc:"Train 3 days every week for 3 wks",prog:2, target:3, done:false,emoji:"🔥",reward:"2 weeks free"},
  {id:3,title:"Flow Week",     desc:"Complete 2 Mini Flow sessions",     prog:1, target:2, done:false,emoji:"🌿",reward:"1 week free"},
];
const BADGES = [
  {emoji:"⭐",label:"First class",   earned:true},
  {emoji:"🔥",label:"7-day streak",  earned:true},
  {emoji:"💪",label:"10 sessions",   earned:true},
  {emoji:"🏆",label:"Monthly goal",  earned:true},
  {emoji:"🌿",label:"Flow queen",    earned:false},
  {emoji:"🏋️",label:"PB crusher",   earned:false},
];

export default function CompeteScreen() {
  const [tab, setTab] = useState("leaderboard");

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div style={s.logo}>Compete</div>
        <div style={s.subhead}>Weekly reset every Monday</div>
      </div>
      <div style={s.tabs}>
        {["leaderboard","challenges","badges"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{...s.tabBtn,...(tab===t?s.tabOn:{})}}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {tab==="leaderboard" && (
        <>
          {/* Reward callout */}
          <div style={s.rewardCallout}>
            🏆 <strong>This week's winner gets 1 month free!</strong> Top spot takes the prize every Monday.
          </div>
          <div style={s.sectionLabel}>APRIL SESSIONS · WEEK 3</div>
          {BOARD.map(m=>(
            <div key={m.rank} style={{...s.memberRow,...(m.me?s.memberRowMe:{})}}>
              <div style={s.rankNum}>{m.rank===1?"🥇":m.rank===2?"🥈":m.rank===3?"🥉":m.rank}</div>
              <div style={{...s.memberAvt,...(m.me?s.memberAvtMe:{})}}>{m.avatar}</div>
              <div style={{flex:1}}>
                <div style={s.memberName}>{m.name}{m.me&&<span style={s.meTag}> · You</span>}</div>
                <div style={s.memberMeta}>{m.streak} day streak</div>
              </div>
              <div style={s.sesCount}>
                <div style={s.sesNum}>{m.sessions}</div>
                <div style={s.sesLabel}>sessions</div>
              </div>
              {m.reward && <div style={s.rewardTag}>🏆 FREE MONTH</div>}
            </div>
          ))}
          <div style={s.resetNote}>🔄 Resets Monday 00:00 · 3 days left</div>
        </>
      )}

      {tab==="challenges" && (
        <>
          <div style={s.sectionLabel}>ACTIVE CHALLENGES</div>
          {CHALLENGES.map(ch=>(
            <div key={ch.id} style={{...s.challCard,...(ch.done?s.challDone:{})}}>
              <div style={s.challTop}>
                <span style={{fontSize:"22px"}}>{ch.emoji}</span>
                <div style={{flex:1}}>
                  <div style={s.challTitle}>{ch.title}</div>
                  <div style={s.challDesc}>{ch.desc}</div>
                  <div style={s.challReward}>🎁 Reward: <strong>{ch.reward}</strong></div>
                </div>
                {ch.done && <div style={s.doneTag}>✓ Done</div>}
              </div>
              <div style={s.challProg}>
                <div style={s.challBar}>
                  <div style={{...s.challFill,width:`${Math.min((ch.prog/ch.target)*100,100)}%`}}/>
                </div>
                <span style={s.challCount}>{Math.min(ch.prog,ch.target)}/{ch.target}</span>
              </div>
            </div>
          ))}
          <div style={s.sectionLabel}>INVITE A FRIEND</div>
          <div style={s.inviteCard}>
            <div style={s.inviteText}>Challenge a friend to beat your streak this week</div>
            <button style={s.inviteBtn}>Send challenge →</button>
          </div>
        </>
      )}

      {tab==="badges" && (
        <>
          <div style={s.sectionLabel}>YOUR BADGES</div>
          <div style={s.badgeGrid}>
            {BADGES.map(b=>(
              <div key={b.label} style={{...s.badgeCard,...(!b.earned?s.badgeLocked:{})}}>
                <div style={s.badgeEmoji}>{b.emoji}</div>
                <div style={s.badgeLabel}>{b.label}</div>
                {!b.earned && <span style={s.lockOverlay}>🔒</span>}
              </div>
            ))}
          </div>
          <div style={s.sectionLabel}>SHARE YOUR WINS</div>
          <div style={s.shareCard}>
            <div style={s.shareTitle}>April Grind complete! 🏆</div>
            <div style={s.shareSub}>14 sessions · 3-week streak · 1 month free won</div>
            <button style={s.shareBtn}>Share to community</button>
          </div>
        </>
      )}
      <div style={{height:20}}/>
    </div>
  );
}

const s = {
  root:{background:"#fff",minHeight:"100%"},
  header:{padding:"48px 20px 16px",background:"#111"},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"22px",fontWeight:"800",color:"#fff"},
  subhead:{fontSize:"12px",color:"rgba(255,255,255,0.4)",marginTop:"3px"},
  tabs:{display:"flex",borderBottom:"1px solid #fce8f0"},
  tabBtn:{flex:1,padding:"14px 8px",background:"none",border:"none",fontFamily:"'Montserrat',sans-serif",fontSize:"11px",fontWeight:"700",color:"#c9a8b5",cursor:"pointer",textTransform:"capitalize",borderBottom:"2px solid transparent"},
  tabOn:{color:"#111",borderBottom:"2px solid #111"},
  sectionLabel:{padding:"12px 20px 8px",fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c9a8b5",letterSpacing:"1.5px"},
  rewardCallout:{margin:"12px 16px 0",padding:"12px 14px",background:"#fff0f5",border:"1px solid #f0b8cd",borderRadius:"10px",fontSize:"12px",color:"#333",lineHeight:"1.5"},
  memberRow:{margin:"0 16px",padding:"12px 0",borderBottom:"1px solid #fdf0f3",display:"flex",alignItems:"center",gap:"10px"},
  memberRowMe:{background:"#fdf0f3",margin:"4px 10px",padding:"12px 10px",borderRadius:"12px",borderBottom:"none"},
  rankNum:{width:"28px",fontSize:"14px",textAlign:"center",flexShrink:0},
  memberAvt:{width:"36px",height:"36px",borderRadius:"50%",background:"#f5e6ed",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",color:"#c2185b",flexShrink:0},
  memberAvtMe:{background:"#111",color:"#fff"},
  memberName:{fontFamily:"'Montserrat',sans-serif",fontSize:"12px",fontWeight:"700",color:"#111"},
  memberMeta:{fontSize:"11px",color:"#999",marginTop:"1px"},
  meTag:{color:"#c9a8b5",fontWeight:"400"},
  sesCount:{textAlign:"center"},
  sesNum:{fontFamily:"'Montserrat',sans-serif",fontSize:"18px",fontWeight:"800",color:"#111"},
  sesLabel:{fontSize:"9px",color:"#c9a8b5",fontFamily:"'Montserrat',sans-serif",fontWeight:"600"},
  rewardTag:{fontSize:"8px",fontFamily:"'Montserrat',sans-serif",fontWeight:"800",background:"#fff0f5",color:"#c2185b",border:"1px solid #f0b8cd",padding:"3px 7px",borderRadius:"20px",flexShrink:0,letterSpacing:"0.3px"},
  resetNote:{margin:"12px 20px",fontSize:"11px",color:"#c9a8b5",textAlign:"center"},
  challCard:{margin:"0 16px 10px",padding:"16px",border:"1px solid #fce8f0",borderRadius:"12px"},
  challDone:{background:"#fdf8fa",border:"1px solid #f0dde5"},
  challTop:{display:"flex",alignItems:"flex-start",gap:"10px",marginBottom:"12px"},
  challTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"13px",fontWeight:"800",color:"#111"},
  challDesc:{fontSize:"11px",color:"#999",marginTop:"2px"},
  challReward:{fontSize:"11px",color:"#c2185b",marginTop:"4px",fontFamily:"'Montserrat',sans-serif",fontWeight:"600"},
  doneTag:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",background:"#111",color:"#fff",padding:"4px 10px",borderRadius:"20px",flexShrink:0},
  challProg:{display:"flex",alignItems:"center",gap:"10px"},
  challBar:{flex:1,height:"4px",background:"#fce8f0",borderRadius:"2px"},
  challFill:{height:"4px",background:"#111",borderRadius:"2px"},
  challCount:{fontSize:"11px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#111",flexShrink:0},
  inviteCard:{margin:"0 16px 8px",padding:"16px",background:"#fdf0f3",borderRadius:"12px"},
  inviteText:{fontSize:"13px",color:"#555",marginBottom:"12px"},
  inviteBtn:{background:"#111",color:"#fff",border:"none",borderRadius:"8px",padding:"10px 20px",fontFamily:"'Montserrat',sans-serif",fontSize:"11px",fontWeight:"700",cursor:"pointer"},
  badgeGrid:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"10px",padding:"0 16px 16px"},
  badgeCard:{padding:"16px 8px",background:"#fdf0f3",borderRadius:"12px",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",position:"relative"},
  badgeLocked:{opacity:0.4},
  badgeEmoji:{fontSize:"24px"},
  badgeLabel:{fontSize:"9px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#c2185b",textTransform:"uppercase",letterSpacing:"0.3px",textAlign:"center"},
  lockOverlay:{position:"absolute",top:"6px",right:"6px",fontSize:"10px"},
  shareCard:{margin:"0 16px 8px",padding:"20px",border:"2px solid #111",borderRadius:"12px"},
  shareTitle:{fontFamily:"'Montserrat',sans-serif",fontSize:"15px",fontWeight:"800",color:"#111",marginBottom:"4px"},
  shareSub:{fontSize:"12px",color:"#999",marginBottom:"14px"},
  shareBtn:{background:"#111",color:"#fff",border:"none",borderRadius:"8px",padding:"10px 20px",fontFamily:"'Montserrat',sans-serif",fontSize:"11px",fontWeight:"700",cursor:"pointer"},
};
