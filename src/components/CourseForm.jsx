// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useEffect, useRef, useState } from "react";
import Button from "./Button";

export default function CourseForm({ onAdd }) {
  const titleRef = useRef(null);
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [credits, setCredits] = useState("3");
  const [instructor, setInstructor] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    if (!title.trim()) newErrors.title = "Course title is required.";
    if (!/^CS-\d{3}$/.test(code.trim().toUpperCase())) {
      newErrors.code = "Use this format: CS-301.";
    }
    if (!credits || Number(credits) < 1 || Number(credits) > 4) {
      newErrors.credits = "Credits must be between 1 and 4.";
    }
    if (!instructor.trim()) newErrors.instructor = "Instructor name is required.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) newErrors.email = "Enter a valid email.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onAdd({
      id: Date.now(),
      title: title.trim(),
      code: code.trim().toUpperCase(),
      credits: Number(credits),
      instructor: { name: instructor.trim(), email: email.trim() }
    });

    setTitle("");
    setCode("");
    setCredits("3");
    setInstructor("");
    setEmail("");
    setErrors({});
    titleRef.current?.focus();
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Add a new course</h2>
      <div className="form-grid">
        <label>Course title
          <input ref={titleRef} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Web Development" />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </label>
        <label>Course code
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="CS-301" />
          {errors.code && <span className="field-error">{errors.code}</span>}
        </label>
        <label>Credits
          <select value={credits} onChange={(e) => setCredits(e.target.value)}>
            <option value="1">1 credit</option><option value="2">2 credits</option>
            <option value="3">3 credits</option><option value="4">4 credits</option>
          </select>
          {errors.credits && <span className="field-error">{errors.credits}</span>}
        </label>
        <label>Instructor name
          <input value={instructor} onChange={(e) => setInstructor(e.target.value)} placeholder="Instructor name" />
          {errors.instructor && <span className="field-error">{errors.instructor}</span>}
        </label>
        <label className="full-field">Instructor email
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="instructor@air.edu.pk" />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
      </div>
      <Button type="submit">Add Course</Button>
    </form>
  );
}