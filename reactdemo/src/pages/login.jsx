// LoginPage.jsx

function LoginPage({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  toggleMode,
  message,
  messageType,
  style,
}) {
  return (
    <form style={style.form} onSubmit={onSubmit}>
      <h2 style={style.heading}>Login</h2>

      <div style={style.fieldRow}>
        <label style={style.sideLabel}>Email</label>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={onEmailChange}
          style={style.sideInput}
          required
        />
      </div>

      <div style={style.fieldRow}>
        <label style={style.sideLabel}>Password</label>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={onPasswordChange}
          style={style.sideInput}
          required
        />
      </div>

      <button type="submit" style={style.button}>
        Login
      </button>

      <p style={style.switchText} onClick={toggleMode}>
        Don't have an account? Register
      </p>

      {message && (
        <p
          style={{
            ...style.message,
            color: messageType === "error" ? "#dc2626" : "#16a34a",
          }}
        >
          {message}
        </p>
      )}
    </form>
  );
}

export default LoginPage;