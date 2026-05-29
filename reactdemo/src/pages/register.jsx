// RegisterPage.jsx

function RegisterPage({
  name,
  address,
  email,
  password,
  onNameChange,
  onAddressChange,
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
      <h2 style={style.heading}>Register Page</h2>

      <div style={style.fieldRow}>
        <label style={style.sideLabel}>Name</label>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={onNameChange}
          style={style.sideInput}
          required
        />
      </div>

      <div style={style.fieldRow}>
        <label style={style.sideLabel}>Address</label>

        <input
          type="text"
          placeholder="Enter Address"
          value={address}
          onChange={onAddressChange}
          style={style.sideInput}
          required
        />
      </div>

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
        Register
      </button>

      <p style={style.switchText} onClick={toggleMode}>
        Already have an account? Login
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

export default RegisterPage;