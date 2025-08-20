import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="center">
      <h2>Welcome to Student Portal</h2>
      <Link to="/login">
        <button>Login</button>
      </Link>
    </div>
  );
}
