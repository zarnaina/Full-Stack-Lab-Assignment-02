// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { memo } from "react";
import Card from "./Card";
import Button from "./Button";

function CourseCard({ course, actionLabel, onAction, message, showDelete = false, onDelete }) {
  return (
    <Card className="course-card">
      <div className="course-top">
        <span className="course-code">{course.code}</span>
        <span className="credit-pill">{course.credits} credits</span>
      </div>
      <h3>{course.title}</h3>
      <p className="instructor">Instructor: {course.instructor.name}</p>
      <p className="email">{course.instructor.email}</p>
      {message && <p className="small-message">{message}</p>}
      <div className="card-actions">
        {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
        {showDelete && <Button variant="danger" onClick={onDelete}>Delete</Button>}
      </div>
    </Card>
  );
}

export default memo(CourseCard);