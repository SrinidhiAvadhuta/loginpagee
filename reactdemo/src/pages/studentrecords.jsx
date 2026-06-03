import React, { useState } from "react";

function StudentRecords({ students = [] }) {
  const [hoveredRow, setHoveredRow] = useState(null);

  const columns = [
    { key: "index", label: "#", width: "4%" },
    { key: "student_name", label: "Name", width: "12%" },
    { key: "roll_no", label: "Roll No", width: "8%" },
    { key: "father_name", label: "Father", width: "10%" },
    { key: "dob", label: "DOB", width: "8%" },
    { key: "mobile", label: "Mobile", width: "9%" },
    { key: "email", label: "Email", width: "14%" },
    { key: "gender", label: "Gender", width: "6%" },
    { key: "department", label: "Dept", width: "6%" },
    { key: "course", label: "Course", width: "8%" },
    { key: "subjects", label: "Subjects", width: "10%" },
    { key: "address", label: "Address", width: "11%" },
  ];

  const deptColors = {
    CSE: { bg: "#ede9fe", color: "#5b21b6" },
    AI: { bg: "#e0f2fe", color: "#0369a1" },
    ML: { bg: "#fef3c7", color: "#92400e" },
    ECE: { bg: "#dcfce7", color: "#166534" },
    ME: { bg: "#ffe4e6", color: "#9f1239" },
    MME: { bg: "#fae8ff", color: "#6b21a8" },
  };
  const genderIcon = { Male: "♂", Female: "♀", Other: "⚧" };

  return (
    <div style={S.card}>
      <div style={S.topStripe} />
      <div style={S.cardBody}>
        <div style={S.cardHeader}>
          <div>
            <h2 style={S.heading}>📋 Student Records</h2>
            <p style={S.subheading}>All registered students in the system</p>
          </div>
          <div style={S.statsRow}>
            <div style={S.statBadge}>
              <span style={S.statNum}>{students.length}</span>
              <span style={S.statLabel}>Total</span>
            </div>
            <div style={{ ...S.statBadge, background: "#f0fdf4" }}>
              <span style={{ ...S.statNum, color: "#16a34a" }}>
                {[...new Set(students.map((s) => s.department))].length}
              </span>
              <span style={S.statLabel}>Departments</span>
            </div>
          </div>
        </div>

        <div style={S.tableWrapper}>
          <table style={S.table}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key} style={{ ...S.th, width: col.width }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={S.emptyCell}>
                    <div style={S.emptyState}>
                      <div style={S.emptyIcon}>📭</div>
                      <div style={S.emptyText}>No student records yet</div>
                      <div style={S.emptySubtext}>
                        Use the Student Form tab to add students
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                students.map((s, i) => {
                  const dept = deptColors[s.department] || {
                    bg: "#f1f5f9",
                    color: "#475569",
                  };
                  return (
                    <tr
                      key={i}
                      style={{
                        ...S.tr,
                        background:
                          hoveredRow === i
                            ? "#f0f4ff"
                            : i % 2 === 0
                              ? "#ffffff"
                              : "#fafbff",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={() => setHoveredRow(i)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td style={{ ...S.td, ...S.tdIndex }}>{i + 1}</td>
                      <td
                        style={{ ...S.td, fontWeight: 700, color: "#1e3a8a" }}
                      >
                        {s.student_name}
                      </td>
                      <td style={S.td}>
                        <span style={S.rollBadge}>{s.roll_no}</span>
                      </td>
                      <td style={S.td}>{s.father_name}</td>
                      <td style={S.td}>{s.dob}</td>
                      <td style={S.td}>{s.mobile}</td>
                      <td style={{ ...S.td, fontSize: "0.75rem" }}>
                        {s.email}
                      </td>
                      <td style={S.td}>
                        <span style={S.genderTag}>
                          {genderIcon[s.gender] || "—"} {s.gender}
                        </span>
                      </td>
                      <td style={S.td}>
                        <span
                          style={{
                            ...S.deptBadge,
                            background: dept.bg,
                            color: dept.color,
                          }}
                        >
                          {s.department}
                        </span>
                      </td>
                      <td style={S.td}>
                        {Array.isArray(s.course)
                          ? s.course.join(", ")
                          : s.course}
                      </td>
                      <td style={S.td}>
                        <div style={S.subjectList}>
                          {(Array.isArray(s.subjects)
                            ? s.subjects
                            : [s.subjects]
                          )
                            .filter(Boolean)
                            .map((sub) => (
                              <span key={sub} style={S.subjectChip}>
                                {sub}
                              </span>
                            ))}
                        </div>
                      </td>
                      <td style={{ ...S.td, fontSize: "0.75rem" }}>
                        {s.address}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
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
  cardBody: { padding: "28px 28px 32px" },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "22px",
  },
  heading: { fontSize: "20px", fontWeight: "800", color: "#1e3a8a", margin: 0 },
  subheading: { fontSize: "12px", color: "#94a3b8", margin: "4px 0 0" },
  statsRow: { display: "flex", gap: "10px" },
  statBadge: {
    background: "#ede9fe",
    borderRadius: "12px",
    padding: "10px 18px",
    textAlign: "center",
  },
  statNum: {
    display: "block",
    fontSize: "22px",
    fontWeight: "800",
    color: "#4f46e5",
  },
  statLabel: {
    display: "block",
    fontSize: "10px",
    color: "#6366f1",
    fontWeight: "700",
    textTransform: "uppercase",
  },
  tableWrapper: {
    overflowX: "auto",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed",
    minWidth: "900px",
  },
  th: {
    padding: "12px 12px",
    textAlign: "left",
    background: "linear-gradient(135deg,#4f46e5 0%,#6366f1 100%)",
    color: "#fff",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    whiteSpace: "nowrap",
  },
  tr: { cursor: "default" },
  td: {
    padding: "11px 12px",
    textAlign: "left",
    verticalAlign: "top",
    color: "#334155",
    fontSize: "0.8rem",
    overflowWrap: "break-word",
    wordBreak: "break-word",
    borderBottom: "1px solid #f1f5f9",
  },
  tdIndex: { fontWeight: "800", color: "#94a3b8", fontSize: "0.75rem" },
  rollBadge: {
    background: "#e0e7ff",
    color: "#3730a3",
    padding: "3px 8px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  },
  deptBadge: {
    padding: "3px 9px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  },
  genderTag: { color: "#475569", fontSize: "11px", fontWeight: "600" },
  subjectList: { display: "flex", flexWrap: "wrap", gap: "3px" },
  subjectChip: {
    background: "#f0fdf4",
    color: "#166534",
    padding: "2px 7px",
    borderRadius: "4px",
    fontSize: "10px",
    fontWeight: "700",
  },
  emptyCell: { padding: 0, border: "none" },
  emptyState: {
    padding: "60px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  },
  emptyIcon: { fontSize: "40px" },
  emptyText: { fontSize: "16px", fontWeight: "700", color: "#1e293b" },
  emptySubtext: { fontSize: "13px", color: "#94a3b8" },
};

export default StudentRecords;
