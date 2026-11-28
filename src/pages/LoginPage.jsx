// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function LoginPage() {
  const { login, loginError } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    login(username.trim(), password);
  }

  return (
    <div className="login-screen">
      <div className="login-side">
        <div className="login-brand"><span className="brand-icon">CP</span> Course Portal</div>
        <div className="login-copy">
          <span className="eyebrow">AIR UNIVERSITY · CS-301L</span>
          <h1>Your learning journey starts here.</h1>
          <p>Find courses, manage your enrolments, and keep your semester organized.</p>
          <div className="login-decoration"><span>01</span><span>LEARN · GROW · ACHIEVE</span></div>
        </div>
      </div>
      <div className="login-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="muted">Enter your username and password to continue.</p>
          {loginError && <div className="error-box">{loginError}</div>}
          <label>Username
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
          </label>
          <label>Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
          </label>
          <Button type="submit">Login to Portal</Button>
          <div className="demo-credentials">
            <strong>Demo login details</strong>
            <p>Admin: <b>admin</b> / <b>admin123</b></p>
            <p>Student: <b>student1</b> / <b>student123</b></p>
            <p>Student: <b>student2</b> / <b>student123</b></p>
          </div>
        </form>
      </div>
    </div>
  );
}