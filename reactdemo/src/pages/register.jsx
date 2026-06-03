import { useState } from "react";
import registerIllustration from "../assets/register.png";
import studImage from "../assets/background.png";

function RegisterPage({
  name,
  address,
  email,
  password,
  confirmPassword,
  showPassword,
  showConfirmPassword,
  onNameChange,
  onAddressChange,
  onEmailChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onTogglePasswordVisibility,
  onToggleConfirmPasswordVisibility,
  onSubmit,
  toggleMode,
  message,
  messageType,
}) {
  const [focusedField, setFocusedField] = useState("");
  const [hoveredBtn, setHoveredBtn] = useState("");

  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  const passwordValid = password ? passwordPattern.test(password) : false;
  const passwordsMatch = passwordValid && confirmPassword === password;
  const canSubmit = passwordValid && passwordsMatch;

  const focus = (f) => () => setFocusedField(f);
  const blur = () => setFocusedField("");
  const isFocused = (f) => (focusedField === f ? S.inputWrapFocused : {});

  return (
    <div style={S.wrapper}>
      <div style={S.card}>
        {/* Left Panel */}
        <div style={S.leftPanel}>
          <div style={S.illustrationWrap}>
            <img
              src={registerIllustration}
              alt="Register"
              style={S.illustration}
            />
            <p style={S.illustrationText}>Join Student Portal</p>
            <p style={S.illustrationSub}>
              Create your account and start managing student records
              effortlessly.
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div style={S.rightPanel}>
          <div style={S.formHeader}>
            <div style={S.formBadge}>Create Account</div>
            <h2 style={S.heading}>Sign Up for EduPortal</h2>
            <p style={S.subheading}>
              Provide your details to create a new account
            </p>
          </div>

          <form onSubmit={onSubmit} style={S.form}>
            <div style={S.grid2}>
              <div style={S.fieldGroup}>
                <label style={S.label}>Full Name</label>
                <div style={{ ...S.inputWrap, ...isFocused("name") }}>
                  <span style={S.icon}>👤</span>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={onNameChange}
                    style={S.input}
                    required
                    onFocus={focus("name")}
                    onBlur={blur}
                  />
                </div>
              </div>
              <div style={S.fieldGroup}>
                <label style={S.label}>Email Address</label>
                <div style={{ ...S.inputWrap, ...isFocused("email") }}>
                  <span style={S.icon}>📧</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={onEmailChange}
                    style={S.input}
                    required
                    onFocus={focus("email")}
                    onBlur={blur}
                  />
                </div>
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>Address</label>
              <div style={{ ...S.inputWrap, ...isFocused("address") }}>
                <span style={S.icon}>📍</span>
                <input
                  type="text"
                  placeholder="Your full address"
                  value={address}
                  onChange={onAddressChange}
                  style={S.input}
                  required
                  onFocus={focus("address")}
                  onBlur={blur}
                />
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>Password</label>
              <div style={{ ...S.inputWrap, ...isFocused("password") }}>
                <span style={S.icon}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={onPasswordChange}
                  style={S.input}
                  required
                  onFocus={focus("password")}
                  onBlur={blur}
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
                  marginTop: "5px",
                }}
              >
                {passwordValid
                  ? "✓ Strong password"
                  : "Min 8 chars · 1 uppercase · 1 number · 1 special char"}
              </div>
            </div>

            <div style={S.fieldGroup}>
              <label style={S.label}>Confirm Password</label>
              <div
                style={{
                  ...S.inputWrap,
                  ...isFocused("confirm"),
                  ...(confirmPassword && !passwordsMatch
                    ? { border: "1.5px solid #fca5a5" }
                    : {}),
                  ...(passwordsMatch ? { border: "1.5px solid #86efac" } : {}),
                }}
              >
                <span style={S.icon}>🔒</span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={onConfirmPasswordChange}
                  style={S.input}
                  disabled={!passwordValid}
                  onFocus={focus("confirm")}
                  onBlur={blur}
                />
                <button
                  type="button"
                  onClick={onToggleConfirmPasswordVisibility}
                  style={S.eyeBtn}
                >
                  {showConfirmPassword ? "🔒" : "👁️"}
                </button>
              </div>
              {confirmPassword && !passwordsMatch && (
                <div
                  style={{
                    fontSize: "11px",
                    color: "#dc2626",
                    marginTop: "5px",
                  }}
                >
                  ✗ Passwords don't match
                </div>
              )}
              {passwordsMatch && (
                <div
                  style={{
                    fontSize: "11px",
                    color: "#16a34a",
                    marginTop: "5px",
                  }}
                >
                  ✓ Passwords match
                </div>
              )}
            </div>

            <button
              type="submit"
              style={{
                ...S.submitBtn,
                opacity: canSubmit ? 1 : 0.55,
                cursor: canSubmit ? "pointer" : "not-allowed",
                ...(hoveredBtn === "submit" && canSubmit
                  ? S.submitBtnHover
                  : {}),
              }}
              disabled={!canSubmit}
              onMouseEnter={() => setHoveredBtn("submit")}
              onMouseLeave={() => setHoveredBtn("")}
            >
              🚀 Create Account
            </button>
          </form>

          <p style={S.switchText}>
            Already have an account?{" "}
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
              ← Sign In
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
    maxWidth: "1000px",
    minHeight: "620px",
    borderRadius: "28px",
    overflow: "hidden",
    background: "#ffffff",
    boxShadow:
      "0 32px 80px rgba(15,23,42,0.18),0 0 0 1px rgba(255,255,255,0.6)",
  },
  leftPanel: {
    flex: "0 0 38%",
    background: "linear-gradient(160deg,#4f46e5 0%,#6366f1 50%,#8b5cf6 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px 36px",
  },
  illustrationWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "14px",
  },
  iconBadge: {
    fontSize: "28px",
    width: "58px",
    height: "58px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  illustration: {
    width: "100%",
    maxWidth: "210px",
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
    fontSize: "12px",
    color: "rgba(255,255,255,0.75)",
    margin: 0,
    textAlign: "center",
    lineHeight: 1.6,
    maxWidth: "200px",
  },
  stepList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "6px",
    alignSelf: "flex-start",
  },
  stepItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "rgba(255,255,255,0.85)",
    fontSize: "12px",
    fontWeight: "600",
  },
  stepNum: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "800",
    flexShrink: 0,
  },
  rightPanel: {
    flex: 1,
    background: "#ffffff",
    padding: "44px 48px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    overflowY: "auto",
  },
  formHeader: { marginBottom: "22px" },
  formBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "999px",
    background: "#f0fdf4",
    color: "#16a34a",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 5px",
  },
  subheading: { fontSize: "13px", color: "#94a3b8", margin: 0 },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "5px" },
  label: {
    fontSize: "11px",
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
    boxShadow: "0 0 0 4px rgba(99,102,241,0.1)",
    background: "#fff",
  },
  icon: { fontSize: "15px", flexShrink: 0 },
  input: {
    flex: 1,
    padding: "11px 4px",
    fontSize: "13px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#1e293b",
  },
  eyeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "15px",
    padding: "4px",
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg,#4f46e5 0%,#6366f1 100%)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.4px",
    boxShadow: "0 6px 20px rgba(79,70,229,0.3)",
    transition: "all 0.25s ease",
    marginTop: "4px",
  },
  submitBtnHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 10px 28px rgba(79,70,229,0.4)",
  },
  switchText: {
    textAlign: "center",
    fontSize: "13px",
    color: "#64748b",
    marginTop: "16px",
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
    marginTop: "12px",
  },
};

export default RegisterPage;
