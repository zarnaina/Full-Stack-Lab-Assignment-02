// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import CoursesPage from "./pages/CoursesPage";
import MyCoursesPage from "./pages/MyCoursesPage";
import ManagePage from "./pages/ManagePage";

export default function App() {
  const { user } = useAuth();
  const [page, setPage] = useState("courses");

  useEffect(() => {
    document.title = user ? `Course Portal - ${page}` : "Course Portal - Login";
  }, [page, user]);

  useEffect(() => {
    if (!user) setPage("courses");
    else setPage(user.role === "admin" ? "manage" : "courses");
  }, [user]);

  if (!user) return <LoginPage />;

  return (
    <div className="app-shell">
      <Navbar page={page} setPage={setPage} />
      <main className="container">
        {page === "courses" && <CoursesPage />}
        {page === "my-courses" && user.role === "student" && <MyCoursesPage />}
        {page === "manage" && user.role === "admin" && <ManagePage />}
      </main>
      <footer>Student Course Portal · Full Stack Web Development Lab</footer>
    </div>
  );
}