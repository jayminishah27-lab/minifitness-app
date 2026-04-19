import { useState, useRef, useEffect } from "react";

const INITIAL = [
  {id:1,sender:"Instructor Jade",avatar:"IJ",text:"Morning everyone! Amazing energy in today's Strength session 🔥 Who hit a new PB?",me:false,time:"8:14am"},
  {id:2,sender:"Emma R.",        avatar:"ER",text:"Finally got my goblet squat to 14kg!! 6 months ago I couldn't manage 6kg 😭 This community keeps me going",me:false,time:"8:22am"},
  {id:3,sender:"Lauren K.",      avatar:"LK",text:"That is INCREDIBLE Emma!! So proud of you 🙌",me:false,time:"8:23am"},
  {id:4,sender:"You",            avatar:"SK",text:"Same! Just logged mine. Kettlebell swings are finally clicking 💪",me:true, time:"8:31am"},
  {id:5,sender:"Instructor Jade",avatar:"IJ",text:"Love seeing this! Don't forget Thursday's Mini Flow — perfect recovery after today",me:false,time:"8:35am"},
  {id:6,sender:"Sophie M.",      avatar:"SM",text:"What weight should I start with for circuits as a beginner?",me:false,time:"8:44am"},
  {id:7,sender:"You",            avatar:"SK",text:"I started with 4kg — perfect! Don't overthink it 😊",me:true, time:"8:46am"},
  {id:8,sender:"Amy C.",         avatar:"AC",text:"Just booked Thursday Flow! See you all there 🌿",me:false,time:"9:02am"},
];

export default function CommunityScreen({ isPaid, onUpgrade }) {
  const [messages, setMessages] = useState(INITIAL);
  const [text, setText]         = useState("");
  const bottomRef               = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  const send = () => {
    if (!isPaid) { onUpgrade(); return; }
    if (!text.trim()) return;
    const msg = { id:Date.now(), sender:"You", avatar:"SK", text:text.trim(), me:true, time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}) };
    setMessages(p=>[...p,msg]);
    setText("");
    setTimeout(()=>{
      setMessages(p=>[...p,{id:Date.now()+1,sender:"Instructor Jade",avatar:"IJ",text:"Great to hear from you! Keep up the amazing work 💪",me:false,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}]);
    },1500);
  };

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div>
          <div style={s.logo}>Community</div>
          <div style={s.online}><span style={s.onlineDot}/> 248 members online</div>
        </div>
        <div style={s.liveBadge}>LIVE</div>
      </div>

      {!isPaid && (
        <div style={s.readOnlyBanner}>
          👀 You're viewing as a guest — <span style={s.upgradeLink} onClick={onUpgrade}>upgrade to post</span>
        </div>
      )}

      <div style={s.msgs}>
        {messages.map((msg,i)=>{
          const showSender = !msg.me && (i===0 || messages[i-1].sender!==msg.sender);
          return (
            <div key={msg.id}>
              {showSender && (
                <div style={s.senderRow}>
                  <div style={s.senderAvt}>{msg.avatar}</div>
                  <div style={s.senderName}>{msg.sender}</div>
                  <div style={s.msgTime}>{msg.time}</div>
                </div>
              )}
              <div style={{display:"flex",justifyContent:msg.me?"flex-end":"flex-start",padding:"1px 16px 0"}}>
                <div style={{...s.bubble,...(msg.me?s.bubbleMe:s.bubbleThem)}}>{msg.text}</div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} style={{height:8}}/>
      </div>

      <div style={s.milestoneBanner}>
        🏆 Emma R. just won this week's leaderboard — 1 month free! 🎉
      </div>

      {isPaid ? (
        <div style={s.inputRow}>
          <input style={s.input} value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Message the community..."/>
          <button style={s.sendBtn} onClick={send}>
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M13 1L1 6l5 2 2 5 5-12z" fill="#fff"/></svg>
          </button>
        </div>
      ) : (
        <div style={s.lockedInput} onClick={onUpgrade}>
          <span style={s.lockedInputText}>Join to post in the community...</span>
          <div style={s.joinBtn}>Join →</div>
        </div>
      )}
    </div>
  );
}

const s = {
  root:{background:"#fff",display:"flex",flexDirection:"column",height:"100%"},
  header:{padding:"48px 20px 14px",borderBottom:"1px solid #fce8f0",display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexShrink:0},
  logo:{fontFamily:"'Montserrat',sans-serif",fontSize:"20px",fontWeight:"800",color:"#111"},
  online:{fontSize:"11px",color:"#999",marginTop:"3px",display:"flex",alignItems:"center",gap:"5px"},
  onlineDot:{width:"7px",height:"7px",borderRadius:"50%",background:"#4ade80",display:"inline-block"},
  liveBadge:{background:"#111",color:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"9px",fontWeight:"700",padding:"4px 8px",borderRadius:"4px",letterSpacing:"1px"},
  readOnlyBanner:{padding:"9px 16px",background:"#fff0f5",borderBottom:"1px solid #fce8f0",fontSize:"12px",color:"#555",flexShrink:0},
  upgradeLink:{color:"#c2185b",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",cursor:"pointer"},
  msgs:{flex:1,overflowY:"auto",scrollbarWidth:"none",paddingTop:"8px"},
  senderRow:{display:"flex",alignItems:"center",gap:"7px",padding:"10px 16px 4px"},
  senderAvt:{width:"24px",height:"24px",borderRadius:"50%",background:"#111",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Montserrat',sans-serif",fontSize:"8px",fontWeight:"700",flexShrink:0},
  senderName:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#999",textTransform:"uppercase",letterSpacing:"0.5px"},
  msgTime:{fontSize:"9px",color:"#ccc",marginLeft:"4px"},
  bubble:{maxWidth:"78%",padding:"9px 13px",borderRadius:"12px",fontSize:"12px",lineHeight:"1.5",marginBottom:"1px"},
  bubbleThem:{background:"#f7f7f7",color:"#333",borderRadius:"2px 12px 12px 12px"},
  bubbleMe:{background:"#111",color:"#fff",borderRadius:"12px 2px 12px 12px"},
  milestoneBanner:{margin:"6px 16px",padding:"9px 12px",background:"#fff0f5",border:"1px solid #f0b8cd",borderRadius:"8px",fontSize:"11px",color:"#c2185b",fontFamily:"'Montserrat',sans-serif",fontWeight:"600",flexShrink:0},
  inputRow:{display:"flex",gap:"8px",padding:"8px 16px 12px",borderTop:"1px solid #fce8f0",flexShrink:0},
  input:{flex:1,background:"#f9f0f4",border:"none",borderRadius:"20px",padding:"10px 16px",fontSize:"12px",fontFamily:"'Lato',sans-serif",color:"#111",outline:"none"},
  sendBtn:{width:"36px",height:"36px",borderRadius:"50%",background:"#111",border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0},
  lockedInput:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 16px 14px",borderTop:"1px solid #fce8f0",cursor:"pointer",flexShrink:0},
  lockedInputText:{flex:1,fontSize:"12px",color:"#c9a8b5",fontFamily:"'Lato',sans-serif"},
  joinBtn:{background:"#c2185b",color:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",padding:"7px 14px",borderRadius:"20px",flexShrink:0},
};
