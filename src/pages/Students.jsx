import { Link, useSearchParams } from "react-router-dom";
import { students } from "../data/students";

export default function Students() {
  const [searchParams, setSearchParams] = useSearchParams();
  const course = searchParams.get("course") || "all";

  const filtered =
    course === "all" ? students : students.filter((s) => s.course === course);

  const setCourse = (c) => {
    if (c === "all") setSearchParams({});
    else setSearchParams({ course: c });
  };

  return (
    <div className="card">
      <div className="row space-between">
        <h2>Students</h2>
        <div className="filters">
          <span className="muted">Filter by course:</span>
          <button
            className={course === "all" ? "active" : ""}
            onClick={() => setCourse("all")}
          >
            All
          </button>
          <button
            className={course === "math" ? "active" : ""}
            onClick={() => setCourse("math")}
          >
            Math
          </button>
          <button
            className={course === "science" ? "active" : ""}
            onClick={() => setCourse("science")}
          >
            Science
          </button>
          <button
            className={course === "history" ? "active" : ""}
            onClick={() => setCourse("history")}
          >
            History
          </button>
        </div>
      </div>

      <ul className="list">
        {filtered.map((s) => (
          <li key={s.id} className="list-item">
            <Link to={`/dashboard/students/${s.id}`}>
              <span>{s.name}</span>
              <small className="pill">{s.course}</small>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && <p className="muted">No students found.</p>}
      </ul>
    </div>
  );
}
