// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useMemo, useState } from "react";
import CourseCard from "../components/CourseCard";
import { useAuth } from "../context/AuthContext";
import { useCourses } from "../context/CourseContext";

export default function CoursesPage() {
  const { user } = useAuth();
  const { courses, enrolments, enrol, loading, error } = useCourses();
  const [search, setSearch] = useState("");
  const [creditFilter, setCreditFilter] = useState("all");
  const [notice, setNotice] = useState("");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.code.toLowerCase().includes(search.toLowerCase());
      const matchesCredits = creditFilter === "all" || course.credits === Number(creditFilter);
      return matchesSearch && matchesCredits;
    });
  }, [courses, search, creditFilter]);

  if (loading) return <p className="status-message">Loading courses...</p>;
  if (error) return <p className="error-box">{error}</p>;

  function handleEnrol(course) {
    const myIds = enrolments[user.username] || [];
    if (myIds.includes(course.id)) {
      setNotice("You are already enrolled in this course.");
      return;
    }
    const currentCredits = courses
      .filter((item) => myIds.includes(item.id))
      .reduce((total, item) => total + item.credits, 0);
    if (currentCredits + course.credits > 18) {
      setNotice("You cannot enrol in more than 18 credits.");
      return;
    }
    enrol(user.username, course.id);
    setNotice(`Successfully enrolled in ${course.code}.`);
  }

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">COURSE CATALOGUE</span><h1>Explore courses</h1><p>Browse the available courses for this semester.</p></div>
        <div className="heading-stat"><strong>{courses.length}</strong><span>Available courses</span></div>
      </div>
      {notice && <div className="notice-box">{notice}<button onClick={() => setNotice("")}>×</button></div>}
      <div className="filter-bar">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by course title or code..." />
        <select value={creditFilter} onChange={(e) => setCreditFilter(e.target.value)}>
          <option value="all">All credits</option><option value="1">1 credit</option>
          <option value="2">2 credits</option><option value="3">3 credits</option><option value="4">4 credits</option>
        </select>
      </div>
      <div className="course-grid">
        {filteredCourses.map((course) => {
          const alreadyEnrolled = (enrolments[user.username] || []).includes(course.id);
          return (
            <CourseCard key={course.id} course={course}
              actionLabel={user.role === "student" ? (alreadyEnrolled ? "Enrolled" : "Enrol") : ""}
              onAction={() => handleEnrol(course)}
              message={alreadyEnrolled ? "You are enrolled in this course." : ""}
            />
          );
        })}
      </div>
      {filteredCourses.length === 0 && <div className="empty-state">No courses match your search.</div>}
    </>
  );
}