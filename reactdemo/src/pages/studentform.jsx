function StudentForm({
  students,
  studentName,
  rollNo,
  fatherName,
  dob,
  mobile,
  studentEmail,
  studentPassword,
  gender,
  department,
  course,
  studentAddress,
  onStudentNameChange,
  onRollNoChange,
  onFatherNameChange,
  onDobChange,
  onMobileChange,
  onStudentEmailChange,
  onStudentPasswordChange,
  onGenderChange,
  onDepartmentChange,
  onCourseChange,
  onStudentAddressChange,
  onSubmit,
  message,
  messageType,
  style,
}) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <form style={style.form} onSubmit={onSubmit}>
        <h2 style={style.heading}>Student Registration Form</h2>

        <div style={style.studentBox}>
          
          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Student Name</label>

            <input
              type="text"
              placeholder="Enter Student Name"
              value={studentName}
              onChange={onStudentNameChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Roll Number</label>

            <input
              type="text"
              placeholder="Enter Roll Number"
              value={rollNo}
              onChange={onRollNoChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Father Name</label>

            <input
              type="text"
              placeholder="Enter Father's Name"
              value={fatherName}
              onChange={onFatherNameChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Date Of Birth</label>

            <input
              type="date"
              value={dob}
              onChange={onDobChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Mobile Number</label>

            <input
              type="tel"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={onMobileChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Email ID</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={studentEmail}
              onChange={onStudentEmailChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={studentPassword}
              onChange={onStudentPasswordChange}
              style={style.sideInput}
              required
            />
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Department</label>

            <select
              value={department}
              onChange={onDepartmentChange}
              style={style.sideInput}
              required
            >
              <option value="">Select Department</option>
              <option value="CSE">CSE</option>
              <option value="AI">AI</option>
              <option value="ML">ML</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="MME">MME</option>
            </select>
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Gender</label>

            <div style={style.radioGroup}>
              <label>
                <input
                  type="radio"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={onGenderChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={onGenderChange}
                />
                Female
              </label>

              <label>
                <input
                  type="radio"
                  value="Other"
                  checked={gender === "Other"}
                  onChange={onGenderChange}
                />
                Other
              </label>
            </div>
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Course / Year</label>

            <div style={style.checkboxGroup}>
              <label>
                <input
                  type="checkbox"
                  value="1st Year"
                  checked={course.includes("1st Year")}
                  onChange={onCourseChange}
                />
                1st Year
              </label>

              <label>
                <input
                  type="checkbox"
                  value="2nd Year"
                  checked={course.includes("2nd Year")}
                  onChange={onCourseChange}
                />
                2nd Year
              </label>

              <label>
                <input
                  type="checkbox"
                  value="3rd Year"
                  checked={course.includes("3rd Year")}
                  onChange={onCourseChange}
                />
                3rd Year
              </label>

              <label>
                <input
                  type="checkbox"
                  value="4th Year"
                  checked={course.includes("4th Year")}
                  onChange={onCourseChange}
                />
                4th Year
              </label>
            </div>
          </div>

          <div style={style.fieldRow}>
            <label style={style.sideLabel}>Address</label>

            <textarea
              placeholder="Enter Address"
              value={studentAddress}
              onChange={onStudentAddressChange}
              style={style.textarea}
              required
            />
          </div>
        </div>

        <button type="submit" style={style.button}>
          Save Student
        </button>

        {message && (
          <p
            style={{
              ...style.message,
              color:
                messageType === "error"
                  ? "#dc2626"
                  : "#16a34a",
            }}
          >
            {message}
          </p>
        )}
      </form>

      <div style={style.tableContainer}>
        <h2 style={style.tableHeading}>Student Records</h2>

        <table style={style.table}>
          <thead>
            <tr>
              <th style={style.th}>S.No</th>
              <th style={style.th}>Student Name</th>
              <th style={style.th}>Roll No</th>
              <th style={style.th}>Father Name</th>
              <th style={style.th}>DOB</th>
              <th style={style.th}>Mobile</th>
              <th style={style.th}>Email</th>
              <th style={style.th}>Gender</th>
              <th style={style.th}>Department</th>
              <th style={style.th}>Course</th>
              <th style={style.th}>Address</th>
            </tr>
          </thead>

          <tbody>
  {students.length === 0 ? (
    <tr>
      <td colSpan="11" style={style.emptyRow}>
        No student records found.
      </td>
    </tr>
  ) : (
    students.map((student, index) => (
      <tr
        key={index}
        style={{
          backgroundColor:
            index % 2 === 0 ? "#f8fafc" : "#ffffff",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#ecfdf5";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor =
            index % 2 === 0 ? "#f8fafc" : "#ffffff";
        }}
      >
        <td style={style.td}>{index + 1}</td>
        <td style={style.td}>{student.student_name}</td>
        <td style={style.td}>{student.roll_no}</td>
        <td style={style.td}>{student.father_name}</td>
        <td style={style.td}>{student.dob}</td>
        <td style={style.td}>{student.mobile}</td>
        <td style={style.td}>{student.email}</td>
        <td style={style.td}>{student.gender}</td>
        <td style={style.td}>{student.department}</td>

        <td style={style.td}>
          {Array.isArray(student.course)
            ? student.course.join(", ")
            : student.course}
        </td>

        <td style={style.td}>{student.address}</td>
      </tr>
    ))
  )}
</tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentForm;