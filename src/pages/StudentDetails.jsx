import { useParams, Link } from "react-router-dom";
import { students } from "../data/students";

export default function StudentDetails() {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="card">
        <h2>Student Not Found</h2>
        <Link to="/dashboard/students">
          <button>Back to Students</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Student Details</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <Link to="/dashboard/students">
        <button>Back to Students</button>
      </Link>
    </div>
  );
}
