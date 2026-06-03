import { useState, useEffect } from "react";
import axios from "axios";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import StudentForm from "./pages/studentform";
import StudentRecords from "./pages/studentrecords";
import menuBarImage from "./assets/menubar.png";
import studImage from "./assets/background.png";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [activePage, setActivePage] = useState("form");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState("");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [studentName, setStudentName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");
  const [department, setDepartment] = useState("");
  const [course, setCourse] = useState("");
  const [studentAddress, setStudentAddress] = useState("");
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loggedInEmail, setLoggedInEmail] = useState("");

  useEffect(() => {
    setName("");
    setAddress("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setStudentName("");
    setRollNo("");
    setFatherName("");
    setDob("");
    setMobile("");
    setGender("");
    setDepartment("");
    setCourse("");
    setStudentAddress("");
    setMessage("");
    setMessageType("success");
    try {
      const savedShowForm = sessionStorage.getItem("showStudentForm");
      const savedPage = sessionStorage.getItem("activePage");
      const savedEmail = sessionStorage.getItem("loggedInEmail");
      if (savedShowForm === "true") setShowStudentForm(true);
      if (savedPage) setActivePage(savedPage);
      if (savedEmail) setLoggedInEmail(savedEmail);
    } catch (e) {
      console.log(e);
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        "showStudentForm",
        showStudentForm ? "true" : "false",
      );
    } catch (e) {}
  }, [showStudentForm]);

  useEffect(() => {
    try {
      sessionStorage.setItem("activePage", activePage);
    } catch (e) {}
  }, [activePage]);

  useEffect(() => {
    if (showStudentForm) {
      fetchStudents();
      const interval = setInterval(fetchStudents, 5000);
      return () => clearInterval(interval);
    }
  }, [showStudentForm]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/students");
      if (res.data.success) setStudents(res.data.students);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      setMessageType("error");
      return;
    }
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    if (!passwordRegex.test(password)) {
      setMessage(
        "Password must contain at least 8 characters, 1 uppercase letter, 1 number, and 1 special character.",
      );
      setMessageType("error");
      return;
    }
    try {
      const res = await axios.post("http://127.0.0.1:8000/register", {
        name,
        address,
        email,
        password,
      });
      setMessage(res.data.message);
      setMessageType(res.data.success ? "success" : "error");
      if (res.data.success) {
        setName("");
        setAddress("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid Password");
      setMessageType("error");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/login", {
        email,
        password,
      });
      setMessage(res.data.message);
      setMessageType(res.data.success ? "success" : "error");
      if (res.data.success) {
        setMessage("");
        setMessageType("success");
        setLoggedInEmail(email);
        setStudentName("");
        setRollNo("");
        setFatherName("");
        setDob("");
        setMobile("");
        setGender("");
        setDepartment("");
        setCourse("");
        setStudentAddress("");
        setSubjects([]);
        sessionStorage.setItem("loggedInEmail", email);
        sessionStorage.setItem("showStudentForm", "true");
        setShowStudentForm(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid credentials");
      setMessageType("error");
    }
  };

  const handleSubjectsChange = (e) => {
    const { value, checked } = e.target;
    if (checked) setSubjects((prev) => [...prev, value]);
    else setSubjects((prev) => prev.filter((s) => s !== value));
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (
      !studentName ||
      !rollNo ||
      !fatherName ||
      !dob ||
      !mobile ||
      !gender ||
      !department ||
      !course ||
      !studentAddress
    ) {
      setMessage("Please fill in all required fields");
      setMessageType("error");
      return;
    }
    try {
      const userEmail = sessionStorage.getItem("loggedInEmail");
      if (!userEmail) {
        setMessage("Login email not found");
        setMessageType("error");
        return;
      }
      const res = await axios.post("http://127.0.0.1:8000/add-student", {
        student_name: studentName,
        roll_no: rollNo,
        father_name: fatherName,
        dob,
        mobile,
        email: userEmail,
        gender,
        department,
        course,
        subjects,
        address: studentAddress,
      });
      setMessage(res.data.message);
      setMessageType("success");
      fetchStudents();
      setStudentName("");
      setRollNo("");
      setFatherName("");
      setDob("");
      setMobile("");
      setGender("");
      setDepartment("");
      setCourse("");
      setStudentAddress("");
    } catch (err) {
      setMessage(
        JSON.stringify(err.response?.data?.detail || err.response?.data),
      );
      setMessageType("error");
    }
  };

  const handleSignOut = () => {
    setIsLogin(true);
    setShowStudentForm(false);
    setActivePage("form");
    setMenuOpen(false);
    setMessage("");
    setMessageType("success");
    try {
      sessionStorage.removeItem("showStudentForm");
      sessionStorage.removeItem("activePage");
    } catch (e) {}
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  if (!showStudentForm) {
    return (
      <div style={styles.authWrapper}>
        {isLogin ? (
          <LoginPage
            email={email}
            password={password}
            showPassword={showLoginPassword}
            onEmailChange={(e) => setEmail(e.target.value)}
            onPasswordChange={(e) => setPassword(e.target.value)}
            onTogglePasswordVisibility={() =>
              setShowLoginPassword(!showLoginPassword)
            }
            onSubmit={handleLogin}
            toggleMode={toggleMode}
            message={message}
            messageType={messageType}
          />
        ) : (
          <RegisterPage
            name={name}
            address={address}
            email={email}
            password={password}
            confirmPassword={confirmPassword}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            onNameChange={(e) => setName(e.target.value)}
            onAddressChange={(e) => setAddress(e.target.value)}
            onEmailChange={(e) => setEmail(e.target.value)}
            onPasswordChange={(e) => setPassword(e.target.value)}
            onConfirmPasswordChange={(e) => setConfirmPassword(e.target.value)}
            onTogglePasswordVisibility={() => setShowPassword(!showPassword)}
            onToggleConfirmPasswordVisibility={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            onSubmit={handleRegister}
            toggleMode={toggleMode}
            message={message}
            messageType={messageType}
          />
        )}
      </div>
    );
  }

  return (
    <div style={styles.appShell}>
      {/* ── HEADER ── */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logoGroup}>
            <div style={styles.logoIcon}>
              <img src={menuBarImage} alt="Logo" style={styles.logoImg} />
            </div>
            <div>
              <div style={styles.logoTitle}>StudentPortal</div>
              <div style={styles.logoSub}>Student Management System</div>
            </div>
          </div>

          <nav style={styles.nav}>
            {["form", "records"].map((page) => (
              <button
                key={page}
                style={{
                  ...styles.navBtn,
                  ...(activePage === page ? styles.navBtnActive : {}),
                  ...(hoveredNav === page && activePage !== page
                    ? styles.navBtnHover
                    : {}),
                }}
                onMouseEnter={() => setHoveredNav(page)}
                onMouseLeave={() => setHoveredNav("")}
                onClick={() => setActivePage(page)}
              >
                <span>{page === "form" ? "📝" : "📋"}</span>
                {page === "form" ? "Student Form" : "Records"}
                {activePage === page && <span style={styles.navActiveDot} />}
              </button>
            ))}

            <div style={styles.userChip}>
              <div style={styles.userAvatar}>
                {loggedInEmail ? loggedInEmail[0].toUpperCase() : "U"}
              </div>
              <span style={styles.userEmail}>{loggedInEmail}</span>
            </div>

            <button
              style={{
                ...styles.signOutBtn,
                ...(hoveredNav === "signout" ? styles.signOutBtnHover : {}),
              }}
              onMouseEnter={() => setHoveredNav("signout")}
              onMouseLeave={() => setHoveredNav("")}
              onClick={handleSignOut}
            >
              🚪 Sign Out
            </button>
          </nav>

          <button
            style={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              style={{
                ...styles.hLine,
                ...(menuOpen ? styles.hLineTopOpen : {}),
              }}
            />
            <span
              style={{
                ...styles.hLine,
                ...(menuOpen ? styles.hLineMidOpen : {}),
              }}
            />
            <span
              style={{
                ...styles.hLine,
                ...(menuOpen ? styles.hLineBotOpen : {}),
              }}
            />
          </button>
        </div>
        <div style={styles.headerAccent} />
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <button
            style={styles.mobileItem}
            onClick={() => {
              setActivePage("form");
              setMenuOpen(false);
            }}
          >
            📝 Student Form
          </button>
          <button
            style={styles.mobileItem}
            onClick={() => {
              setActivePage("records");
              setMenuOpen(false);
            }}
          >
            📋 Student Records
          </button>
          <button
            style={{ ...styles.mobileItem, color: "#dc2626", fontWeight: 700 }}
            onClick={handleSignOut}
          >
            🚪 Sign Out
          </button>
        </div>
      )}

      {/* ── MAIN ── */}
      <main style={styles.main}>
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>
            {activePage === "form"
              ? "📝 Register New Student"
              : "📋 Student Records"}
          </h1>
          <p style={styles.pageSub}>
            {activePage === "form"
              ? "Fill in the form below to add a new student to the system"
              : `Showing ${students.length} registered student${students.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <div style={styles.contentArea}>
          {activePage === "records" ? (
            <StudentRecords students={students} />
          ) : (
            <StudentForm
              students={students}
              studentName={studentName}
              rollNo={rollNo}
              fatherName={fatherName}
              dob={dob}
              mobile={mobile}
              gender={gender}
              department={department}
              course={course}
              studentAddress={studentAddress}
              subjects={subjects}
              onSubjectsChange={handleSubjectsChange}
              onStudentNameChange={(e) => setStudentName(e.target.value)}
              onRollNoChange={(e) => setRollNo(e.target.value)}
              onFatherNameChange={(e) => setFatherName(e.target.value)}
              onDobChange={(e) => setDob(e.target.value)}
              onMobileChange={(e) => setMobile(e.target.value)}
              onGenderChange={(e) => setGender(e.target.value)}
              onDepartmentChange={(e) => setDepartment(e.target.value)}
              onCourseChange={(e) => setCourse(e.target.value)}
              onStudentAddressChange={(e) => setStudentAddress(e.target.value)}
              onSubmit={handleStudentSubmit}
              message={message}
              messageType={messageType}
            />
          )}
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerGrid}>
            <div>
              <div style={styles.footerLogoRow}>
                <img
                  src={menuBarImage}
                  alt="Logo"
                  style={styles.footerLogoImg}
                />
                <span style={styles.footerLogoText}>EduPortal</span>
              </div>
              <p style={styles.footerTagline}>
                Empowering academic excellence through smart student management.
              </p>
            </div>
            <div style={styles.footerCol}>
              <div style={styles.footerHeading}>Quick Links</div>
              <button
                style={styles.footerLink}
                onClick={() => setActivePage("form")}
              >
                Student Registration
              </button>
              <button
                style={styles.footerLink}
                onClick={() => setActivePage("records")}
              >
                View Records
              </button>
              <button style={styles.footerLink} onClick={handleSignOut}>
                Sign Out
              </button>
            </div>
            <div style={styles.footerCol}>
              <div style={styles.footerHeading}>Support</div>
              <span style={styles.footerText}>📧 support@eduportal.edu</span>
              <span style={styles.footerText}>📞 +91 xxxxx xxxxx</span>
              <span style={styles.footerText}>🕒 Mon–Fri, 9AM–5PM</span>
            </div>
            <div style={styles.footerCol}>
              <div style={styles.footerHeading}>System Info</div>
              <span style={styles.footerText}>Version 2.0.0</span>
              <span style={styles.footerText}>Logged in as:</span>
              <span
                style={{
                  ...styles.footerText,
                  color: "#818cf8",
                  fontWeight: 600,
                }}
              >
                {loggedInEmail}
              </span>
            </div>
          </div>
          <div style={styles.footerDivider} />
          <div style={styles.footerBottom}>
            <span>
              © {new Date().getFullYear()} EduPortal · Student Management System
              · All rights reserved.
            </span>
            <span>Built with ❤️ for educators</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  authWrapper: { minHeight: "100vh", width: "100%" },
  appShell: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "#ffffff",
  },
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "rgba(255,255,255,0.97)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 1px 0 rgba(0,0,0,0.08),0 4px 24px rgba(79,70,229,0.08)",
    zIndex: 1000,
  },
  headerInner: {
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "0 28px",
    height: "72px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerAccent: {
    height: "3px",
    background:
      "linear-gradient(90deg,#4f46e5 0%,#6366f1 40%,#8b5cf6 70%,#06b6d4 100%)",
  },
  logoGroup: { display: "flex", alignItems: "center", gap: "12px" },
  logoIcon: {
    width: "44px",
    height: "44px",
    background: "linear-gradient(135deg,#4f46e5,#6366f1)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
  },
  logoImg: { width: "30px", height: "30px", objectFit: "contain" },
  logoTitle: {
    fontSize: "18px",
    fontWeight: "800",
    color: "#1e3a8a",
    lineHeight: 1.2,
  },
  logoSub: { fontSize: "11px", color: "#94a3b8", fontWeight: "500" },
  nav: { display: "flex", alignItems: "center", gap: "6px" },
  navBtn: {
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "9px 18px",
    border: "none",
    borderRadius: "0px",
    background: "transparent",
    color: "#64748b",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    borderBottom: "3px solid transparent",
  },
  navBtnHover: {
    color: "#1e3a8a",
    borderBottom: "3px solid #4f46e5",
  },
  navBtnActive: {
    color: "#4f46e5",
    borderBottom: "3px solid #4f46e5",
    background: "transparent",
  },
  navActiveDot: {
    position: "absolute",
    bottom: "5px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    background: "#4f46e5",
  },
  navUnderline: {
    position: "absolute",
    left: 0,
    bottom: 0,
    height: "3px",
    background: "#4f46e5",
    borderRadius: "10px",
    transition: "width 0.3s ease",
  },
  userChip: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 14px",
    background: "#f8fafc",
    borderRadius: "999px",
    border: "1px solid #e2e8f0",
    marginLeft: "8px",
  },
  userAvatar: {
    width: "26px",
    height: "26px",
    background: "linear-gradient(135deg,#4f46e5,#8b5cf6)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "700",
  },
  userEmail: {
    fontSize: "12px",
    color: "#475569",
    fontWeight: "500",
    maxWidth: "160px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  signOutBtn: {
    padding: "9px 18px",
    borderRadius: "10px",
    border: "1.5px solid #fca5a5",
    background: "#fff5f5",
    color: "#dc2626",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.2s ease",
    marginLeft: "6px",
  },
  signOutBtnHover: {
    background: "#dc2626",
    color: "#fff",
    transform: "translateY(-1px)",
    boxShadow: "0 4px 14px rgba(220,38,38,0.3)",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: "5px",
    padding: "10px",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  hLine: {
    width: "24px",
    height: "2.5px",
    background: "#334155",
    borderRadius: "2px",
    transition: "all 0.3s",
  },
  hLineTopOpen: { transform: "translateY(7.5px) rotate(45deg)" },
  hLineMidOpen: { opacity: 0 },
  hLineBotOpen: { transform: "translateY(-7.5px) rotate(-45deg)" },
  mobileMenu: {
    position: "fixed",
    top: "75px",
    left: 0,
    right: 0,
    background: "#fff",
    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
    padding: "12px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    zIndex: 999,
  },
  mobileItem: {
    border: "none",
    background: "#f8fafc",
    padding: "13px 16px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    cursor: "pointer",
    textAlign: "left",
  },
  main: { flex: 1, marginTop: "75px" },
  pageHeader: {
    background: "linear-gradient(135deg,#4f46e5 0%,#6366f1 50%,#8b5cf6 100%)",
    padding: "36px 40px 32px",
  },
  pageTitle: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "800",
    color: "#fff",
    letterSpacing: "-0.3px",
  },
  pageSub: {
    margin: "6px 0 0",
    fontSize: "14px",
    color: "rgba(255,255,255,0.8)",
  },
  contentArea: {
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "32px 24px",
    backgroundImage: `url(${studImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "calc(100vh - 250px)",
    borderRadius: "20px",
    position: "relative",
  },
  footer: { background: "#0f172a", color: "#94a3b8", marginTop: "auto" },
  footerInner: {
    maxWidth: "1300px",
    margin: "0 auto",
    padding: "48px 28px 24px",
  },
  footerGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: "40px",
  },
  footerLogoRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px",
  },
  footerLogoImg: {
    width: "28px",
    height: "28px",
    filter: "brightness(0) invert(1)",
  },
  footerLogoText: { fontSize: "20px", fontWeight: "800", color: "#fff" },
  footerTagline: {
    fontSize: "13px",
    lineHeight: 1.7,
    color: "#64748b",
    maxWidth: "260px",
  },
  footerCol: { display: "flex", flexDirection: "column", gap: "10px" },
  footerHeading: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#fff",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "4px",
  },
  footerLink: {
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: "13px",
    cursor: "pointer",
    textAlign: "left",
    padding: 0,
    lineHeight: 1.8,
  },
  footerText: {
    fontSize: "13px",
    color: "#64748b",
    lineHeight: 1.8,
    display: "block",
  },
  footerDivider: {
    height: "1px",
    background: "#1e293b",
    margin: "36px 0 20px",
  },
  footerBottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "12px",
    color: "#475569",
    flexWrap: "wrap",
    gap: "8px",
  },
};

export default App;
