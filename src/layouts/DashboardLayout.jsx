import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <header className="header">
        <h1>Student Portal</h1>
        <div className="userbar">
          <span>Logged in as: <strong>{user?.username}</strong></span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <nav className="nav">
        <NavLink to="/dashboard/profile">Profile</NavLink>
        <NavLink to="/dashboard/students">Students</NavLink>
      </nav>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
