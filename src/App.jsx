import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import AuthScreen from "./components/AuthScreen";
import HomeScreen from "./components/HomeScreen";
import WorkoutsScreen from "./components/WorkoutsScreen";
import ClassesScreen from "./components/ClassesScreen";
import StatsScreen from "./components/StatsScreen";
import CompeteScreen from "./components/CompeteScreen";
import CommunityScreen from "./components/CommunityScreen";
import PaywallModal from "./components/PaywallModal";

const NAV = [
  { id: "home",      label: "Home",      icon: HomeIcon },
  { id: "classes",   label: "Classes",   icon: CalendarIcon },
  { id: "workouts",  label: "Workouts",  icon: PlayIcon },
  { id: "stats",     label: "Stats",     icon: BarIcon },
  { id: "community", label: "Community", icon: ChatIcon },
];

const PAID_ONLY = ["stats"];

export default function App() {
  const [session, setSession]         = useState(null);
  const [profile, setProfile]         = useState(null);
  const [loading, setLoading]         = useState(true);
  const [active, setActive]           = useState("home");
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      else setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      else { setProfile(null); setLoading(false); }
    });
    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    setProfile(data);
    setLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setActive("home");
  };

  const isPaid = profile?.is_paid || false;

  const navigate = (tab) => {
    if (!isPaid && PAID_ONLY.includes(tab)) { setShowPaywall(true); return; }
    setActive(tab);
  };

  if (loading) return (
    <div style={st.root}>
      <div style={st.phone}>
        <div style={st.loadingScreen}>
          <div style={st.loadingLogo}>MF</div>
          <div style={st.loadingText}>MINI FITNESS</div>
        </div>
      </div>
    </div>
  );

  if (!session) return (
    <div style={st.root}>
      <div style={st.phone}>
        <div style={st.screenWrap}><AuthScreen /></div>
      </div>
    </div>
  );

  const screens = {
    home:      <HomeScreen onNavigate={navigate} isPaid={isPaid} profile={profile} onSignOut={handleSignOut} />,
    classes:   <ClassesScreen isPaid={isPaid} onUpgrade={() => setShowPaywall(true)} />,
    workouts:  <WorkoutsScreen isPaid={isPaid} onUpgrade={() => setShowPaywall(true)} />,
    stats:     <StatsScreen userId={session?.user?.id} />,
    community: <CommunityScreen isPaid={isPaid} onUpgrade={() => setShowPaywall(true)} userId={session?.user?.id} profile={profile} />,
  };

  return (
    <div style={st.root}>
      <div style={st.phone}>
        <div style={st.screenWrap}>{screens[active]}</div>
        <nav style={st.tabBar}>
          {NAV.map(({ id, label, icon: Icon }) => {
            const locked = !isPaid && PAID_ONLY.includes(id);
            return (
              <button key={id} onClick={() => navigate(id)} style={st.tab}>
                <div style={{ position: "relative", display: "inline-flex" }}>
                  <Icon active={active === id} />
                  {locked && <span style={st.lockPip}>🔒</span>}
                </div>
                <span style={{ ...st.tabLabel, ...(active === id ? st.tabLabelOn : {}) }}>{label}</span>
              </button>
            );
          })}
        </nav>
        {showPaywall && (
          <PaywallModal onClose={() => setShowPaywall(false)} onSubscribe={() => { setIsPaid(true); setShowPaywall(false); }} />
        )}
      </div>
    </div>
  );
}

const st = {
  root: { minHeight: "100vh", background: "linear-gradient(145deg,#fce8f0 0%,#fdf3f6 50%,#f9e4ee 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Lato',sans-serif", padding: "20px" },
  phone: { width: "390px", height: "844px", background: "#fff", borderRadius: "44px", boxShadow: "0 32px 80px rgba(190,60,100,0.14),0 8px 24px rgba(0,0,0,0.09)", overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid rgba(230,150,175,0.18)" },
  screenWrap: { flex: 1, overflowY: "auto", overflowX: "hidden", scrollbarWidth: "none" },
  tabBar: { display: "flex", alignItems: "center", justifyContent: "space-around", background: "#fff", borderTop: "1px solid #f5e6ed", padding: "8px 4px 16px", flexShrink: 0 },
  tab: { display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", background: "none", border: "none", cursor: "pointer", padding: "6px 4px", borderRadius: "10px" },
  lockPip: { position: "absolute", top: "-4px", right: "-6px", fontSize: "8px" },
  tabLabel: { fontSize: "8px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.4px", color: "#c9a8b5" },
  tabLabelOn: { color: "#111" },
  loadingScreen: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(160deg,#fce8f0 0%,#fff 100%)", gap: "12px" },
  loadingLogo: { width: "56px", height: "56px", borderRadius: "50%", background: "#111", color: "#fff", fontFamily: "'Montserrat',sans-serif", fontSize: "18px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center" },
  loadingText: { fontFamily: "'Montserrat',sans-serif", fontSize: "14px", fontWeight: "800", color: "#111", letterSpacing: "2px" },
};

function HomeIcon({ active })     { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active?"#111":"#c9a8b5"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg>; }
function CalendarIcon({ active }) { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active?"#111":"#c9a8b5"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>; }
function PlayIcon({ active })     { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active?"#111":"#c9a8b5"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8z" fill={active?"#111":"#c9a8b5"} stroke="none"/></svg>; }
function BarIcon({ active })      { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active?"#111":"#c9a8b5"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>; }
function ChatIcon({ active })     { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active?"#111":"#c9a8b5"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>; }
