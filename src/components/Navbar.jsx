// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function Navbar({ page, setPage }) {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand"><span className="brand-icon">CP</span> Course Portal</div>
        <nav>
          <button className={page === "courses" ? "nav-link active" : "nav-link"} onClick={() => setPage("courses")}>Courses</button>
          {user.role === "student" && (
            <button className={page === "my-courses" ? "nav-link active" : "nav-link"} onClick={() => setPage("my-courses")}>My Courses</button>
          )}
          {user.role === "admin" && (
            <button className={page === "manage" ? "nav-link active" : "nav-link"} onClick={() => setPage("manage")}>Manage</button>
          )}
        </nav>
        <div className="user-area">
          <span>{user.name} <small>({user.role})</small></span>
          <Button variant="outline" onClick={logout}>Logout</Button>
        </div>
      </div>
    </header>
  );
}