import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function AuthScreen() {
  const [mode, setMode]       = useState("login"); // login | signup
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [name, setName]       = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true); setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  };

  const handleSignup = async () => {
    if (!email || !password || !name) { setError("Please fill in all fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true); setError("");
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    if (data.user) {
      await supabase.from("profiles").insert({
        id:       data.user.id,
        email:    email,
        name:     name,
        is_paid:  false,
      });
      setSuccess("Account created! Please check your email to confirm your account, then log in.");
      setMode("login");
    }
    setLoading(false);
  };

  return (
    <div style={s.root}>
      <div style={s.top}>
        <div style={s.logoMark}>MF</div>
        <div style={s.brand}>MINI FITNESS</div>
        <div style={s.tagline}>Build strength. Build confidence.</div>
      </div>

      <div style={s.card}>
        <div style={s.tabRow}>
          <button onClick={() => { setMode("login"); setError(""); }} style={{ ...s.tabBtn, ...(mode === "login" ? s.tabOn : {}) }}>Log in</button>
          <button onClick={() => { setMode("signup"); setError(""); }} style={{ ...s.tabBtn, ...(mode === "signup" ? s.tabOn : {}) }}>Sign up</button>
        </div>

        {success && <div style={s.successBox}>{success}</div>}
        {error   && <div style={s.errorBox}>{error}</div>}

        {mode === "signup" && (
          <>
            <div style={s.fieldLabel}>YOUR NAME</div>
            <input style={s.input} type="text" placeholder="First name" value={name} onChange={e => setName(e.target.value)} />
          </>
        )}

        <div style={s.fieldLabel}>EMAIL</div>
        <input style={s.input} type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />

        <div style={s.fieldLabel}>PASSWORD</div>
        <input style={s.input} type="password" placeholder={mode === "signup" ? "Min. 6 characters" : "Your password"} value={password} onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (mode === "login" ? handleLogin() : handleSignup())}
        />

        {mode === "login" && (
          <button style={s.forgotBtn} onClick={async () => {
            if (!email) { setError("Enter your email above first."); return; }
            await supabase.auth.resetPasswordForEmail(email);
            setSuccess("Password reset email sent — check your inbox.");
          }}>Forgot password?</button>
        )}

        <button style={{ ...s.primaryBtn, ...(loading ? s.primaryBtnLoading : {}) }} onClick={mode === "login" ? handleLogin : handleSignup} disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
        </button>

        {mode === "signup" && (
          <div style={s.terms}>By signing up you agree to our Terms of Service and Privacy Policy.</div>
        )}
      </div>

      <div style={s.bottomNote}>
        {mode === "login"
          ? <span>Don't have an account? <button style={s.switchBtn} onClick={() => { setMode("signup"); setError(""); }}>Sign up free</button></span>
          : <span>Already have an account? <button style={s.switchBtn} onClick={() => { setMode("login"); setError(""); }}>Log in</button></span>
        }
      </div>
    </div>
  );
}

const s = {
  root: { minHeight: "100%", background: "linear-gradient(160deg,#fce8f0 0%,#fff 50%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 20px" },
  top: { textAlign: "center", marginBottom: "28px" },
  logoMark: { width: "52px", height: "52px", borderRadius: "50%", background: "#111", color: "#fff", fontFamily: "'Montserrat',sans-serif", fontSize: "16px", fontWeight: "800", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" },
  brand: { fontFamily: "'Montserrat',sans-serif", fontSize: "18px", fontWeight: "800", color: "#111", letterSpacing: "1.5px" },
  tagline: { fontSize: "13px", color: "#c9a8b5", marginTop: "4px", fontFamily: "'Montserrat',sans-serif", fontWeight: "600" },
  card: { width: "100%", background: "#fff", borderRadius: "16px", padding: "20px", border: "1px solid #f5e6ed" },
  tabRow: { display: "flex", borderBottom: "1px solid #f0f0f0", marginBottom: "20px" },
  tabBtn: { flex: 1, padding: "10px", background: "none", border: "none", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "700", color: "#c9a8b5", cursor: "pointer", borderBottom: "2px solid transparent" },
  tabOn: { color: "#111", borderBottom: "2px solid #111" },
  fieldLabel: { fontSize: "9px", fontFamily: "'Montserrat',sans-serif", fontWeight: "700", color: "#c9a8b5", letterSpacing: "1.5px", marginBottom: "6px", marginTop: "14px" },
  input: { width: "100%", padding: "12px 14px", border: "1px solid #f0dde5", borderRadius: "10px", fontSize: "13px", fontFamily: "'Lato',sans-serif", color: "#111", background: "#fff", outline: "none" },
  forgotBtn: { background: "none", border: "none", fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: "600", color: "#c9a8b5", cursor: "pointer", padding: "6px 0", display: "block" },
  primaryBtn: { width: "100%", marginTop: "20px", background: "#111", color: "#fff", border: "none", borderRadius: "10px", padding: "14px", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "700", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.8px" },
  primaryBtnLoading: { opacity: 0.6 },
  successBox: { background: "#f0fff4", border: "1px solid #86efac", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#166534", marginBottom: "8px", lineHeight: "1.5" },
  errorBox: { background: "#fff0f5", border: "1px solid #f0b8cd", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#c2185b", marginBottom: "8px" },
  terms: { fontSize: "10px", color: "#bbb", textAlign: "center", marginTop: "10px", lineHeight: "1.5" },
  bottomNote: { marginTop: "20px", fontSize: "12px", color: "#999", textAlign: "center" },
  switchBtn: { background: "none", border: "none", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: "700", color: "#111", cursor: "pointer" },
};
