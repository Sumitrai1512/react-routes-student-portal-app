import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    // Programmatic nav is handled inside login(), which goes to /dashboard
    // If you want to respect "from", you can move navigation here.
    login(username.trim());
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <p className="muted">Welcome, Student</p>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
