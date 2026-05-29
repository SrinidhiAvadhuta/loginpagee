import { useState, useEffect } from "react";
import axios from "axios";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import StudentForm from "./pages/studentform";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showStudentForm, setShowStudentForm] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [studentName, setStudentName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [gender, setGender] = useState("");
  const [department, setDepartment] = useState("");
  const [course, setCourse] = useState([]);
  const [studentAddress, setStudentAddress] = useState("");

  const [students, setStudents] = useState([]);

  //Fetch students only when the student form becomes visible
  useEffect(() => {
    if (showStudentForm) {
      fetchStudents();
    }
  }, [showStudentForm]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/students");
      if (response.data.success) {
        setStudents(response.data.students);
      }
    } catch (error) {
      console.log("Failed to fetch students");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/register", {
        name,
        address,
        email,
        password,
      });
      setMessage(response.data.message);
      setMessageType(response.data.success ? "success" : "error");
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message || "Registration Failed");
      } else {
        setMessage("Server Error");
      }
      setMessageType("error");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/login", {
        email,
        password,
      });
      setMessage(response.data.message);
      setMessageType(response.data.success ? "success" : "error");

      if (response.data.success) {
  setMessage("");
  setShowStudentForm(true);
}
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message || "Login Failed");
      } else {
        setMessage("Server Error");
      }
      setMessageType("error");
    }
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/add-student", {
        student_name: studentName,
        roll_no: rollNo,
        father_name: fatherName,
        dob,
        mobile,
        email: studentEmail,
        password: studentPassword,
        gender,
        department,
        course,
        address: studentAddress,
      });

      setMessage(response.data.message);
      setMessageType("success");

      //Refresh table after adding student
      fetchStudents();

      //Clear form fields
      setStudentName("");
      setRollNo("");
      setFatherName("");
      setDob("");
      setMobile("");
      setStudentEmail("");
      setStudentPassword("");
      setGender("");
      setDepartment("");
      setCourse([]);
      setStudentAddress("");
    } catch (error) {
      setMessage("Failed to Store Student Data");
      setMessageType("error");
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  return (
  <div style={style.container}>
    {!showStudentForm ? (
      isLogin ? (
        <LoginPage
          email={email}
          password={password}
          onEmailChange={(e) => setEmail(e.target.value)}
          onPasswordChange={(e) => setPassword(e.target.value)}
          onSubmit={handleLogin}
          toggleMode={toggleMode}
          message={message}
          messageType={messageType}
          style={style}
        />
      ) : (
        <RegisterPage
          name={name}
          address={address}
          email={email}
          password={password}
          onNameChange={(e) => setName(e.target.value)}
          onAddressChange={(e) => setAddress(e.target.value)}
          onEmailChange={(e) => setEmail(e.target.value)}
          onPasswordChange={(e) => setPassword(e.target.value)}
          onSubmit={handleRegister}
          toggleMode={toggleMode}
          message={message}
          messageType={messageType}
          style={style}
        />
      )
    ) : (
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <StudentForm
          students={students}
          studentName={studentName}
          rollNo={rollNo}
          fatherName={fatherName}
          dob={dob}
          mobile={mobile}
          studentEmail={studentEmail}
          studentPassword={studentPassword}
          gender={gender}
          department={department}
          course={course}
          studentAddress={studentAddress}
          onStudentNameChange={(e) =>
            setStudentName(e.target.value)
          }
          onRollNoChange={(e) =>
            setRollNo(e.target.value)
          }
          onFatherNameChange={(e) =>
            setFatherName(e.target.value)
          }
          onDobChange={(e) => setDob(e.target.value)}
          onMobileChange={(e) =>
            setMobile(e.target.value)
          }
          onStudentEmailChange={(e) =>
            setStudentEmail(e.target.value)
          }
          onStudentPasswordChange={(e) =>
            setStudentPassword(e.target.value)
          }
          onGenderChange={(e) =>
            setGender(e.target.value)
          }
          onDepartmentChange={(e) =>
            setDepartment(e.target.value)
          }
          onCourseChange={(e) => {
            const value = e.target.value;

            if (e.target.checked) {
              setCourse([...course, value]);
            } else {
              setCourse(
                course.filter((c) => c !== value)
              );
            }
          }}
          onStudentAddressChange={(e) =>
            setStudentAddress(e.target.value)
          }
          onSubmit={handleStudentSubmit}
          message={message}
          messageType={messageType}
          style={style}
        />
      </div>
    )}
  </div>
);
}

const style = {
  container: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #eef2ff, #f8fafc)",
    padding: "40px 20px",
    boxSizing: "border-box",
  },

  form: {
    width: "100%",
    maxWidth: "850px",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "22px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "22px",
    border: "1px solid #e5e7eb",
  },

  heading: {
    textAlign: "center",
    color: "#111827",
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  fieldRow: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    width: "100%",
  },

  sideLabel: {
    width: "180px",
    minWidth: "180px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#374151",
  },

  sideInput: {
    flex: 1,
    padding: "12px 14px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    backgroundColor: "#f9fafb",
    boxSizing: "border-box",
  },

  textarea: {
    flex: 1,
    minHeight: "90px",
    padding: "12px 14px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    backgroundColor: "#f9fafb",
    resize: "none",
    boxSizing: "border-box",
  },

  studentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  radioGroup: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  checkboxGroup: {
    display: "flex",
    gap: "18px",
    flexWrap: "wrap",
  },

  button: {
    padding: "14px",
    background: "linear-gradient(to right, #007443, #009966)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
  },

  switchText: {
    textAlign: "center",
    color: "#2563eb",
    cursor: "pointer",
    marginTop: "5px",
    fontWeight: "500",
  },

  message: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: "15px",
  },
  tableContainer: {
  width: "100%",
  marginTop: "40px",
  overflowX: "auto",
  backgroundColor: "#ffffff",
  borderRadius: "22px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  padding: "25px",
  border: "1px solid #e5e7eb",
},

tableHeading: {
  textAlign: "center",
  marginBottom: "22px",
  color: "#111827",
  fontSize: "28px",
  fontWeight: "700",
  letterSpacing: "0.5px",
},

table: {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0",
  overflow: "hidden",
  borderRadius: "16px",
  minWidth: "1200px",
},

th: {
  background: "linear-gradient(to right, #007443, #009966)",
  color: "#ffffff",
  padding: "16px",
  textAlign: "center",
  fontSize: "14px",
  fontWeight: "700",
  borderBottom: "2px solid #e5e7eb",
  position: "sticky",
  top: 0,
},

td: {
  padding: "15px",
  textAlign: "center",
  fontSize: "14px",
  color: "#374151",
  borderBottom: "1px solid #f1f5f9",
  backgroundColor: "#ffffff",
  transition: "0.3s",
},

emptyRow: {
  textAlign: "center",
  padding: "35px",
  color: "#6b7280",
  fontWeight: "600",
  fontSize: "15px",
},
};

export default App;
