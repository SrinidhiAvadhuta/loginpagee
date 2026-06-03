import { useState } from "react";
import loginIllustration from "../assets/login.png";
import studImage from "../assets/background.png";

function LoginPage({
  email,
  password,
  showPassword,
  onEmailChange,
  onPasswordChange,
  onTogglePasswordVisibility,
  onSubmit,
  toggleMode,
  message,
  messageType,
}) {
  const [focusedField, setFocusedField] = useState("");
  const [hoveredBtn, setHoveredBtn] = useState("");

  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  const passwordValid = password ? passwordPattern.test(password) : false;

  return (
    <div style={S.wrapper}>
      <div style={S.card}>
        {/* Left Panel */}
        <div style={S.leftPanel}>
          <div style={S.illustrationWrap}>
            <img src={loginIllustration} alt="Login" style={S.illustration} />
            <p style={S.illustrationText}>Welcome Back!</p>
            <p style={S.illustrationSub}>
              Sign in to manage your student records and academic data.
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div style={S.rightPanel}>
          <div style={S.formHeader}>
            <div style={S.formBadge}>Sign In</div>
            <h2 style={S.heading}>Login to EduPortal</h2>
            <p style={S.subheading}>
              Enter your credentials to access your dashboard
            </p>
          </div>

          <form onSubmit={onSubmit} style={S.form}>
            <div style={S.fieldGroup}>
              <label style={S.label}>Email Address</label>
              <div
                style={{
                  ...S.inputWrap,
                  ...(focusedField === "email" ? S.inputWrapFocused : {}),
                }}
              >
                <span style={S.icon}>📧</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={onEmailChange}
                  style={S.input}
                  required
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField("")}
                />
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>Password</label>
              <div
                style={{
                  ...S.inputWrap,
                  ...(focusedField === "password" ? S.inputWrapFocused : {}),
                }}
              >
                <span style={S.icon}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={onPasswordChange}
                  style={S.input}
                  required
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField("")}
                />
                <button
                  type="button"
                  onClick={onTogglePasswordVisibility}
                  style={S.eyeBtn}
                >
                  {showPassword ? "🔒" : "👁️"}
                </button>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: passwordValid ? "#16a34a" : "#94a3b8",
                  marginTop: "6px",
                }}
              >
                {passwordValid
                  ? "✓ Password looks good"
                  : "Min 8 chars · 1 uppercase · 1 number · 1 special char"}
              </div>
            </div>

            <button
              type="submit"
              style={{
                ...S.submitBtn,
                opacity: passwordValid ? 1 : 0.55,
                cursor: passwordValid ? "pointer" : "not-allowed",
                ...(hoveredBtn === "submit" && passwordValid
                  ? S.submitBtnHover
                  : {}),
              }}
              disabled={!passwordValid}
              onMouseEnter={() => setHoveredBtn("submit")}
              onMouseLeave={() => setHoveredBtn("")}
            >
              🔑 Sign In
            </button>
          </form>

          <p style={S.switchText}>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={toggleMode}
              style={{
                ...S.toggleBtn,
                ...(hoveredBtn === "toggle" ? S.toggleBtnHover : {}),
              }}
              onMouseEnter={() => setHoveredBtn("toggle")}
              onMouseLeave={() => setHoveredBtn("")}
            >
              Create Account →
            </button>
          </p>

          {message && (
            <div
              style={{
                ...S.msg,
                background: messageType === "success" ? "#f0fdf4" : "#fff5f5",
                color: messageType === "success" ? "#16a34a" : "#dc2626",
                border: `1px solid ${messageType === "success" ? "#86efac" : "#fca5a5"}`,
              }}
            >
              {messageType === "success" ? "✅ " : "❌ "}
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const S = {
  wrapper: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    backgroundImage: `url(${studImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  },
  card: {
    display: "flex",
    width: "100%",
    maxWidth: "980px",
    minHeight: "580px",
    borderRadius: "28px",
    overflow: "hidden",
    background: "#ffffff",
    boxShadow:
      "0 32px 80px rgba(15,23,42,0.18),0 0 0 1px rgba(255,255,255,0.6)",
  },
  leftPanel: {
    flex: "0 0 44%",
    background: "linear-gradient(160deg,#1e3a8a 0%,#3b5bdb 50%,#6366f1 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px 40px",
  },
  illustrationWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "14px",
  },
  iconBadge: {
    fontSize: "32px",
    width: "64px",
    height: "64px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  illustration: {
    width: "100%",
    maxWidth: "240px",
    borderRadius: "12px",
    opacity: 0.9,
  },
  illustrationText: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#fff",
    margin: 0,
  },
  illustrationSub: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.75)",
    margin: 0,
    textAlign: "center",
    lineHeight: 1.6,
    maxWidth: "220px",
  },
  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "6px",
    alignSelf: "flex-start",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "rgba(255,255,255,0.85)",
    fontSize: "12px",
    fontWeight: "600",
  },
  featureDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#a5f3fc",
    flexShrink: 0,
  },
  rightPanel: {
    flex: 1,
    background: "#ffffff",
    padding: "52px 50px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  formHeader: { marginBottom: "28px" },
  formBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "999px",
    background: "#ede9fe",
    color: "#4f46e5",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 6px",
  },
  subheading: { fontSize: "13px", color: "#94a3b8", margin: 0 },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#374151",
    letterSpacing: "0.04em",
  },
  inputWrap: {
    display: "flex",
    alignItems: "center",
    background: "#f8fafc",
    border: "1.5px solid #e2e8f0",
    borderRadius: "12px",
    padding: "0 14px",
    gap: "10px",
    transition: "all 0.2s ease",
  },
  inputWrapFocused: {
    border: "1.5px solid #6366f1",
    boxShadow: "0 0 0 4px rgba(99,102,241,0.12)",
    background: "#fff",
  },
  icon: { fontSize: "16px", flexShrink: 0 },
  input: {
    flex: 1,
    padding: "13px 4px",
    fontSize: "14px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#1e293b",
  },
  eyeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    padding: "4px",
    borderRadius: "6px",
  },
  submitBtn: {
    width: "100%",
    padding: "15px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg,#4f46e5 0%,#6366f1 100%)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.4px",
    boxShadow: "0 6px 20px rgba(79,70,229,0.35)",
    transition: "all 0.25s ease",
    marginTop: "4px",
  },
  submitBtnHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 10px 28px rgba(79,70,229,0.45)",
  },
  switchText: {
    textAlign: "center",
    fontSize: "13px",
    color: "#64748b",
    marginTop: "20px",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    color: "#4f46e5",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    padding: "2px 4px",
    borderBottom: "1.5px solid transparent",
    transition: "all 0.2s ease",
  },
  toggleBtnHover: { borderBottom: "1.5px solid #4f46e5" },
  msg: {
    padding: "12px 16px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: "600",
    textAlign: "center",
    marginTop: "14px",
  },
};

export default LoginPage;
