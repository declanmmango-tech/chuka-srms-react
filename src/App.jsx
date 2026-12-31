import { useEffect, useState } from "react";
import Login from "./Login";
import {
  clearCredentials,
  fetchStudents,
  fetchCourses,
  fetchTutors,
  fetchEnrollments,
  fetchResults,
  fetchAllocations,
} from "./api";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("students");
  const [data, setData] = useState({
    students: [],
    courses: [],
    tutors: [],
    enrollments: [],
    results: [],
    allocations: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadAll() {
    setLoading(true);
    setError(null);
    try {
      const [students, courses, tutors, enrollments, results, allocations] =
        await Promise.all([
          fetchStudents(),
          fetchCourses(),
          fetchTutors(),
          fetchEnrollments(),
          fetchResults(),
          fetchAllocations(),
        ]);
      setData({ students, courses, tutors, enrollments, results, allocations });
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (loggedIn) loadAll();
  }, [loggedIn]);

  function handleLogout() {
    clearCredentials();
    setLoggedIn(false);
    setData({
      students: [],
      courses: [],
      tutors: [],
      enrollments: [],
      results: [],
      allocations: [],
    });
  }

  if (!loggedIn) {
    return <Login onSuccess={() => setLoggedIn(true)} />;
  }

  if (loading) return <p style={{ padding: 20 }}>Loading…</p>;
  if (error) return <p style={{ padding: 20, color: "red" }}>Error: {error}</p>;

  return (
    <div className="app">
      <header className="topbar">
        <h1>Chuka University SRMS</h1>
        <nav>
          {["students", "courses", "tutors", "enrollments", "results", "allocations"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? "active" : ""}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
      </header>

      <main className="content">
        {tab === "students" && <StudentsTable rows={data.students} />}
        {tab === "courses" && <CoursesTable rows={data.courses} />}
        {tab === "tutors" && <TutorsTable rows={data.tutors} />}
        {tab === "enrollments" && <EnrollmentsTable rows={data.enrollments} />}
        {tab === "results" && <ResultsTable rows={data.results} />}
        {tab === "allocations" && <AllocationsTable rows={data.allocations} />}
      </main>
    </div>
  );
}

function StudentsTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th><th>First</th><th>Last</th><th>Major</th>
          <th>Year</th><th>Sem</th><th>Status</th><th>Email</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.studentId}>
            <td>{s.studentId}</td>
            <td>{s.firstName}</td>
            <td>{s.lastName}</td>
            <td>{s.major}</td>
            <td>{s.currentYear}</td>
            <td>{s.currentSemester}</td>
            <td>{s.academicStatus}</td>
            <td>{s.email || ""}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CoursesTable({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>ID</th><th>Name</th><th>Credits</th><th>Department</th></tr>
      </thead>
      <tbody>
        {rows.map((c) => (
          <tr key={c.courseId}>
            <td>{c.courseId}</td>
            <td>{c.courseName}</td>
            <td>{c.credits}</td>
            <td>{c.department}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TutorsTable({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>ID</th><th>First</th><th>Last</th><th>Department</th></tr>
      </thead>
      <tbody>
        {rows.map((t) => (
          <tr key={t.tutorId}>
            <td>{t.tutorId}</td>
            <td>{t.firstName}</td>
            <td>{t.lastName}</td>
            <td>{t.department}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function EnrollmentsTable({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>Enrollment ID</th><th>Student</th><th>Course</th><th>Sem</th><th>Year</th></tr>
      </thead>
      <tbody>
        {rows.map((e) => (
          <tr key={e.enrollmentId}>
            <td>{e.enrollmentId}</td>
            <td>{e.studentId}</td>
            <td>{e.courseId}</td>
            <td>{e.semester}</td>
            <td>{e.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ResultsTable({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>Result ID</th><th>Enrollment</th><th>Score</th><th>Grade</th><th>Sem</th><th>Year</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.resultId}>
            <td>{r.resultId}</td>
            <td>{r.enrollmentId}</td>
            <td>{r.score}</td>
            <td>{r.grade}</td>
            <td>{r.semester}</td>
            <td>{r.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AllocationsTable({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>Allocation ID</th><th>Course</th><th>Tutor</th><th>Sem</th><th>Year</th></tr>
      </thead>
      <tbody>
        {rows.map((a) => (
          <tr key={a.allocationId}>
            <td>{a.allocationId}</td>
            <td>{a.courseId}</td>
            <td>{a.tutorId}</td>
            <td>{a.semester}</td>
            <td>{a.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default App;