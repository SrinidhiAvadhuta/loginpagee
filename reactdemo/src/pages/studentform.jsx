import React, { useState } from "react";

function StudentForm({
  students,
  studentName,
  rollNo,
  fatherName,
  dob,
  mobile,
  gender,
  department,
  course,
  subjects,
  studentAddress,
  onStudentNameChange,
  onRollNoChange,
  onFatherNameChange,
  onDobChange,
  onMobileChange,
  onGenderChange,
  onDepartmentChange,
  onCourseChange,
  onStudentAddressChange,
  onSubjectsChange,
  onSubmit,
  message,
  messageType,
}) {
  const [focusedField, setFocusedField] = useState("");
  const [hoveredBtn, setHoveredBtn] = useState("");

  const courseValue = Array.isArray(course)
    ? course.length > 0
      ? course[0]
      : ""
    : course || "";
  const handleCourseSelect = (yr) =>
    onCourseChange && onCourseChange({ target: { value: yr } });

  const [localSubjects, setLocalSubjects] = useState(
    Array.isArray(subjects) ? subjects : [],
  );
  const subjectsValue = subjects !== undefined ? subjects : localSubjects;
  const toggleSubject = (subj) => {
    if (onSubjectsChange) {
      onSubjectsChange({
        target: { value: subj, checked: !subjectsValue.includes(subj) },
      });
    } else {
      const next = subjectsValue.includes(subj)
        ? subjectsValue.filter((s) => s !== subj)
        : [...subjectsValue, subj];
      setLocalSubjects(next);
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const dobValid = dob ? dob <= today : false;
  const mobileValid = mobile ? mobile.replace(/\D/g, "").length === 10 : false;

  const focus = (f) => () => setFocusedField(f);
  const blur = () => setFocusedField("");
  const isFocused = (f) => (focusedField === f ? S.inputFocused : {});

  return (
    <div style={S.card}>
      <div style={S.topStripe} />
      <div style={S.cardBody}>
        <div style={S.cardHeader}>
          <div>
            <h2 style={S.heading}>🎓 Student Registration</h2>
            <p style={S.subheading}>
              Fill in all the details to register a new student
            </p>
          </div>
          <div style={S.recordCount}>
            <span style={S.recordCountNum}>{students?.length ?? 0}</span>
            <span style={S.recordCountLabel}>Students Registered</span>
          </div>
        </div>

        <form onSubmit={onSubmit}>
          <div style={S.sectionLabel}>Personal Information</div>
          <div style={S.grid3}>
            <Field label="Student Name" icon="👤">
              <input
                type="text"
                placeholder="Full name"
                value={studentName}
                onChange={onStudentNameChange}
                style={{ ...S.input, ...isFocused("name") }}
                onFocus={focus("name")}
                onBlur={blur}
                required
              />
            </Field>
            <Field label="Roll Number" icon="🔢">
              <input
                type="text"
                placeholder="e.g. CS2024001"
                value={rollNo}
                onChange={onRollNoChange}
                style={{ ...S.input, ...isFocused("roll") }}
                onFocus={focus("roll")}
                onBlur={blur}
                required
              />
            </Field>
            <Field label="Father's Name" icon="👨">
              <input
                type="text"
                placeholder="Father's full name"
                value={fatherName}
                onChange={onFatherNameChange}
                style={{ ...S.input, ...isFocused("father") }}
                onFocus={focus("father")}
                onBlur={blur}
                required
              />
            </Field>
          </div>

          <div style={S.grid3}>
            <Field label="Date of Birth" icon="🎂">
              <input
                type="date"
                value={dob}
                onChange={onDobChange}
                style={{
                  ...S.input,
                  ...isFocused("dob"),
                  ...(dob && !dobValid ? { borderColor: "#fca5a5" } : {}),
                }}
                max={today}
                onFocus={focus("dob")}
                onBlur={blur}
                required
              />
              {dob && !dobValid && (
                <span style={S.fieldError}>Cannot be a future date</span>
              )}
            </Field>
            <Field label="Mobile Number" icon="📱">
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={onMobileChange}
                style={{
                  ...S.input,
                  ...isFocused("mobile"),
                  ...(mobile && !mobileValid ? { borderColor: "#fca5a5" } : {}),
                }}
                onFocus={focus("mobile")}
                onBlur={blur}
                required
              />
              {mobile && !mobileValid && (
                <span style={S.fieldError}>Must be exactly 10 digits</span>
              )}
            </Field>
            <Field label="Department" icon="🏛️">
              <select
                value={department}
                onChange={onDepartmentChange}
                style={{ ...S.input, ...isFocused("dept") }}
                onFocus={focus("dept")}
                onBlur={blur}
                required
              >
                <option value="">Select Department</option>
                {["CSE", "AI", "ML", "ECE", "ME", "MME"].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div style={{ ...S.sectionLabel, marginTop: "24px" }}>
            Academic Information
          </div>
          <div style={S.grid2}>
            <Field label="Gender" icon="⚧">
              <div style={S.pillGroup}>
                {["Male", "Female", "Other"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    style={{ ...S.pill, ...(gender === g ? S.pillActive : {}) }}
                    onClick={() => onGenderChange({ target: { value: g } })}
                    onMouseEnter={(e) => {
                      if (gender !== g)
                        e.currentTarget.style.background = "#f1f5f9";
                    }}
                    onMouseLeave={(e) => {
                      if (gender !== g)
                        e.currentTarget.style.background = "#f8fafc";
                    }}
                  >
                    {gender === g && "✓ "}
                    {g}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Course / Year" icon="📚">
              <div style={S.pillGroup}>
                {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    style={{
                      ...S.pill,
                      ...(courseValue === yr ? S.pillActive : {}),
                    }}
                    onClick={() => handleCourseSelect(yr)}
                    onMouseEnter={(e) => {
                      if (courseValue !== yr)
                        e.currentTarget.style.background = "#f1f5f9";
                    }}
                    onMouseLeave={(e) => {
                      if (courseValue !== yr)
                        e.currentTarget.style.background = "#f8fafc";
                    }}
                  >
                    {courseValue === yr && "✓ "}
                    {yr}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <Field label="Subjects" icon="🧾">
              <div style={S.pillGroup}>
                {["Maths", "Physics", "Chemistry"].map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    style={{
                      ...S.pill,
                      ...(subjectsValue?.includes(sub) ? S.pillActive : {}),
                    }}
                    onClick={() => toggleSubject(sub)}
                    onMouseEnter={(e) => {
                      if (!subjectsValue?.includes(sub))
                        e.currentTarget.style.background = "#f1f5f9";
                    }}
                    onMouseLeave={(e) => {
                      if (!subjectsValue?.includes(sub))
                        e.currentTarget.style.background = "#f8fafc";
                    }}
                  >
                    {subjectsValue?.includes(sub) ? "✓ " : ""}
                    {sub}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <Field label="Address" icon="📍">
            <textarea
              placeholder="Full residential address"
              value={studentAddress}
              onChange={onStudentAddressChange}
              style={{
                ...S.textarea,
                ...(focusedField === "addr" ? S.inputFocused : {}),
              }}
              onFocus={focus("addr")}
              onBlur={blur}
              required
            />
          </Field>

          <button
            type="submit"
            style={{
              ...S.saveBtn,
              opacity: dobValid && mobileValid ? 1 : 0.55,
              cursor: dobValid && mobileValid ? "pointer" : "not-allowed",
              ...(hoveredBtn === "save" && dobValid && mobileValid
                ? S.saveBtnHover
                : {}),
            }}
            disabled={!dobValid || !mobileValid}
            onMouseEnter={() => setHoveredBtn("save")}
            onMouseLeave={() => setHoveredBtn("")}
          >
            💾 Save Student Record
          </button>

          {message && (
            <div
              style={{
                ...S.msg,
                background: messageType === "success" ? "#f0fdf4" : "#fff5f5",
                color: messageType === "success" ? "#16a34a" : "#dc2626",
                border: `1px solid ${messageType === "success" ? "#86efac" : "#fca5a5"}`,
                marginTop: "16px",
              }}
            >
              {messageType === "success" ? "✅ " : "❌ "}
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "7px",
        marginBottom: "4px",
      }}
    >
      <label style={S.label}>
        {icon} {label}
      </label>
      {children}
    </div>
  );
}

const S = {
  card: {
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 4px 24px rgba(15,23,42,0.09),0 1px 4px rgba(15,23,42,0.05)",
    overflow: "hidden",
    border: "1px solid #f1f5f9",
  },
  topStripe: {
    height: "5px",
    background: "linear-gradient(90deg,#3b5bdb 0%,#6366f1 50%,#8b5cf6 100%)",
  },
  cardBody: { padding: "32px 36px 36px" },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "28px",
  },
  heading: { fontSize: "20px", fontWeight: "800", color: "#1e3a8a", margin: 0 },
  subheading: { fontSize: "12px", color: "#94a3b8", margin: "4px 0 0" },
  recordCount: {
    background: "linear-gradient(135deg,#ede9fe,#e0e7ff)",
    borderRadius: "14px",
    padding: "12px 20px",
    textAlign: "center",
  },
  recordCountNum: {
    display: "block",
    fontSize: "24px",
    fontWeight: "800",
    color: "#4f46e5",
  },
  recordCountLabel: {
    display: "block",
    fontSize: "11px",
    color: "#6366f1",
    fontWeight: "600",
  },
  sectionLabel: {
    fontSize: "11px",
    fontWeight: "800",
    color: "#4f46e5",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "14px",
    paddingBottom: "8px",
    borderBottom: "1px solid #f1f5f9",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "18px",
    marginBottom: "18px",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
    marginBottom: "18px",
  },
  label: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#374151",
    letterSpacing: "0.04em",
  },
  input: {
    width: "100%",
    padding: "11px 13px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    background: "#f8fafc",
    color: "#1e293b",
    boxSizing: "border-box",
    transition: "all 0.2s ease",
  },
  inputFocused: {
    border: "1.5px solid #6366f1",
    boxShadow: "0 0 0 3px rgba(99,102,241,0.1)",
    background: "#fff",
  },
  textarea: {
    width: "100%",
    padding: "12px 13px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    background: "#f8fafc",
    color: "#1e293b",
    minHeight: "90px",
    resize: "vertical",
    boxSizing: "border-box",
    transition: "all 0.2s ease",
  },
  pillGroup: { display: "flex", gap: "8px", flexWrap: "wrap" },
  pill: {
    padding: "8px 16px",
    borderRadius: "50px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "700",
    border: "1.5px solid #e2e8f0",
    background: "#f8fafc",
    color: "#475569",
    transition: "all 0.15s ease",
  },
  pillActive: {
    background: "linear-gradient(135deg,#4f46e5,#6366f1)",
    color: "#fff",
    border: "1.5px solid #4f46e5",
    boxShadow: "0 3px 12px rgba(79,70,229,0.3)",
  },
  fieldError: { fontSize: "11px", color: "#dc2626", marginTop: "4px" },
  saveBtn: {
    width: "100%",
    padding: "16px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg,#059669 0%,#10b981 100%)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.4px",
    boxShadow: "0 6px 20px rgba(16,185,129,0.3)",
    transition: "all 0.25s ease",
    marginTop: "24px",
  },
  saveBtnHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 10px 28px rgba(16,185,129,0.4)",
  },
  msg: {
    padding: "13px 16px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: "600",
    textAlign: "center",
  },
};

export default StudentForm;
