import { useState, useEffect, useRef } from "react";
import { supabase } from "../supabaseClient";

export default function CommunityScreen({ isPaid, onUpgrade, userId, profile }) {
  const [messages, setMessages] = useState([]);
  const [text, setText]         = useState("");
  const [loading, setLoading]   = useState(true);
  const bottomRef               = useRef(null);

  useEffect(() => {
    fetchMessages();
    const channel = supabase
      .channel("messages")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, payload => {
        setMessages(prev => [...prev, payload.new]);
      })
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessages = async () => {
    const { data } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(50);
    if (data) setMessages(data);
    setLoading(false);
  };

  const send = async () => {
    if (!isPaid) { onUpgrade(); return; }
    if (!text.trim()) return;
    const msg = {
      user_id:     userId,
      sender_name: profile?.name || "Member",
      text:        text.trim(),
    };
    await supabase.from("messages").insert(msg);
    setText("");
  };

  const initials = (name) => name ? name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) : "?";
  const isMe     = (msg) => msg.user_id === userId;

  return (
    <div style={s.root}>
      <div style={s.header}>
        <div>
          <div style={s.logo}>Community</div>
          <div style={s.online}><span style={s.onlineDot}/> Members online</div>
        </div>
        <div style={s.liveBadge}>LIVE</div>
      </div>

      {!isPaid && (
        <div style={s.readOnlyBanner}>
          👀 Viewing as guest — <span style={s.upgradeLink} onClick={onUpgrade}>upgrade to post</span>
        </div>
      )}

      <div style={s.msgs}>
        {loading && <div style={s.loadingText}>Loading messages...</div>}
        {!loading && messages.length === 0 && (
          <div style={s.emptyState}>No messages yet — be the first to say hello! 👋</div>
        )}
        {messages.map((msg, i) => {
          const me = isMe(msg);
          const showSender = !me && (i === 0 || messages[i-1].user_id !== msg.user_id);
          return (
            <div key={msg.id || i}>
              {showSender && (
                <div style={s.senderRow}>
                  <div style={s.senderAvt}>{initials(msg.sender_name)}</div>
                  <div style={s.senderName}>{msg.sender_name}</div>
                </div>
              )}
              <div style={{display:"flex",justifyContent:me?"flex-end":"flex-start",padding:"1px 16px 0"}}>
                <div style={{...s.bubble,...(me?s.bubbleMe:s.bubbleThem)}}>{msg.text}</div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} style={{height:8}}/>
      </div>

      {isPaid ? (
        <div style={s.inputRow}>
          <input
            style={s.input}
            value={text}
            onChange={e=>setText(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&send()}
            placeholder="Message the community..."
          />
          <button style={s.sendBtn} onClick={send}>
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M13 1L1 6l5 2 2 5 5-12z" fill="#fff"/></svg>
          </button>
        </div>
      ) : (
        <div style={s.lockedInput} onClick={onUpgrade}>
          <span style={s.lockedText}>Join to message the community...</span>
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
  loadingText:{padding:"20px",textAlign:"center",fontSize:"12px",color:"#bbb"},
  emptyState:{padding:"32px 20px",textAlign:"center",fontSize:"13px",color:"#bbb",lineHeight:"1.6"},
  senderRow:{display:"flex",alignItems:"center",gap:"7px",padding:"10px 16px 4px"},
  senderAvt:{width:"24px",height:"24px",borderRadius:"50%",background:"#111",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Montserrat',sans-serif",fontSize:"8px",fontWeight:"700",flexShrink:0},
  senderName:{fontSize:"10px",fontFamily:"'Montserrat',sans-serif",fontWeight:"700",color:"#999",textTransform:"uppercase",letterSpacing:"0.5px"},
  bubble:{maxWidth:"78%",padding:"9px 13px",borderRadius:"12px",fontSize:"12px",lineHeight:"1.5",marginBottom:"1px"},
  bubbleThem:{background:"#f5f5f5",color:"#333",borderRadius:"2px 12px 12px 12px"},
  bubbleMe:{background:"#111",color:"#fff",borderRadius:"12px 2px 12px 12px"},
  inputRow:{display:"flex",gap:"8px",padding:"8px 16px 12px",borderTop:"1px solid #fce8f0",flexShrink:0},
  input:{flex:1,background:"#f9f0f4",border:"none",borderRadius:"20px",padding:"10px 16px",fontSize:"12px",fontFamily:"'Lato',sans-serif",color:"#111",outline:"none"},
  sendBtn:{width:"36px",height:"36px",borderRadius:"50%",background:"#111",border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0},
  lockedInput:{display:"flex",alignItems:"center",gap:"10px",padding:"10px 16px 14px",borderTop:"1px solid #fce8f0",cursor:"pointer",flexShrink:0},
  lockedText:{flex:1,fontSize:"12px",color:"#c9a8b5"},
  joinBtn:{background:"#c2185b",color:"#fff",fontFamily:"'Montserrat',sans-serif",fontSize:"10px",fontWeight:"700",padding:"7px 14px",borderRadius:"20px",flexShrink:0},
};
