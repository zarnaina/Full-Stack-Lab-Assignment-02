// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const users = [
  { username: "admin", password: "admin123", name: "Portal Admin", role: "admin" },
  { username: "student1", password: "student123", name: "Ali Student", role: "student" },
  { username: "student2", password: "student123", name: "Sara Student", role: "student" }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState("");

  function login(username, password) {
    const foundUser = users.find(
      (item) => item.username === username && item.password === password
    );

    if (!foundUser) {
      setLoginError("Incorrect username or password. Please try again.");
      return false;
    }

    setUser({
      username: foundUser.username,
      name: foundUser.name,
      role: foundUser.role
    });
    setLoginError("");
    return true;
  }

  function logout() {
    setUser(null);
    setLoginError("");
  }

  return (
    <AuthContext.Provider value={{ user, role: user?.role, login, logout, loginError, setLoginError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}