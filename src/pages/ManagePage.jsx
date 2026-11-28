// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";
import { useCourses } from "../context/CourseContext";

export default function ManagePage() {
  const { courses, addCourse, deleteCourse, loading, error } = useCourses();

  if (loading) return <p className="status-message">Loading courses...</p>;
  if (error) return <p className="error-box">{error}</p>;

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">ADMINISTRATION</span><h1>Manage courses</h1><p>Add new courses or remove existing courses from the portal.</p></div>
        <div className="heading-stat"><strong>{courses.length}</strong><span>Total courses</span></div>
      </div>
      <CourseForm onAdd={addCourse} />
      <div className="section-heading"><h2>All courses</h2><span>{courses.length} courses</span></div>
      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} showDelete
            onDelete={() => {
              if (window.confirm(`Delete ${course.code} - ${course.title}?`)) deleteCourse(course.id);
            }} />
        ))}
      </div>
    </>
  );
}