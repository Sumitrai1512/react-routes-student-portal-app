import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="center">
      <h2>404 — Not Found</h2>
      <Link to="/">
        <button>Go Home</button>
      </Link>
    </div>
  );
}
