// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useMemo } from "react";
import CourseCard from "../components/CourseCard";
import { useAuth } from "../context/AuthContext";
import { useCourses } from "../context/CourseContext";

export default function MyCoursesPage() {
  const { user } = useAuth();
  const { courses, enrolments, drop } = useCourses();
  const myIds = enrolments[user.username] || [];

  const myCourses = useMemo(
    () => courses.filter((course) => myIds.includes(course.id)),
    [courses, myIds]
  );

  const totalCredits = useMemo(
    () => myCourses.reduce((total, course) => total + course.credits, 0),
    [myCourses]
  );

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">YOUR SEMESTER</span><h1>My Courses</h1><p>Review and manage your enrolled courses.</p></div>
        <div className="heading-stat"><strong>{totalCredits}<small>/18</small></strong><span>Total credits</span></div>
      </div>
      <div className="progress-track"><div style={{ width: `${Math.min((totalCredits / 18) * 100, 100)}%` }} /></div>
      <p className="muted credit-caption">{myCourses.length} enrolled course(s) · {18 - totalCredits} credits remaining</p>
      <div className="course-grid">
        {myCourses.map((course) => (
          <CourseCard key={course.id} course={course} actionLabel="Drop"
            onAction={() => drop(user.username, course.id)} />
        ))}
      </div>
      {myCourses.length === 0 && <div className="empty-state"><h3>No courses yet</h3><p>Visit the Courses page and enrol in your first course.</p></div>}
    </>
  );
}