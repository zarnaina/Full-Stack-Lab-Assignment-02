// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { createContext, useContext, useEffect, useReducer } from "react";
import { useFetch } from "../hooks/useFetch";
import { useLocalStorage } from "../hooks/useLocalStorage";

const CourseContext = createContext();

const initialState = {
  courses: [],
  enrolments: {},
  initialized: false
};

// useReducer keeps all course and enrolment changes in one place.
function courseReducer(state, action) {
  switch (action.type) {
    case "LOAD_COURSES":
      return { ...state, courses: action.payload, initialized: true };
    case "ENROL": {
      const current = state.enrolments[action.username] || [];
      if (current.includes(action.courseId)) return state;
      return {
        ...state,
        enrolments: {
          ...state.enrolments,
          [action.username]: [...current, action.courseId]
        }
      };
    }
    case "DROP": {
      const current = state.enrolments[action.username] || [];
      return {
        ...state,
        enrolments: {
          ...state.enrolments,
          [action.username]: current.filter((id) => id !== action.courseId)
        }
      };
    }
    case "ADD_COURSE":
      return { ...state, courses: [...state.courses, action.payload] };
    case "DELETE_COURSE":
      return {
        ...state,
        courses: state.courses.filter((course) => course.id !== action.courseId),
        enrolments: Object.fromEntries(
          Object.entries(state.enrolments).map(([username, ids]) => [
            username,
            ids.filter((id) => id !== action.courseId)
          ])
        )
      };
    default:
      return state;
  }
}

export function CourseProvider({ children }) {
  const [savedState, setSavedState] = useLocalStorage("coursePortalState", initialState);
  const [state, dispatch] = useReducer(courseReducer, savedState);
  const { data, loading, error } = useFetch("/courses.json");

  useEffect(() => {
    if (!state.initialized && data) {
      dispatch({ type: "LOAD_COURSES", payload: data });
    }
  }, [data, state.initialized]);

  useEffect(() => {
    setSavedState(state);
  }, [state, setSavedState]);

  function enrol(username, courseId) {
    dispatch({ type: "ENROL", username, courseId });
  }

  function drop(username, courseId) {
    dispatch({ type: "DROP", username, courseId });
  }

  function addCourse(course) {
    dispatch({ type: "ADD_COURSE", payload: course });
  }

  function deleteCourse(courseId) {
    dispatch({ type: "DELETE_COURSE", courseId });
  }

  return (
    <CourseContext.Provider value={{
      courses: state.courses,
      enrolments: state.enrolments,
      enrol,
      drop,
      addCourse,
      deleteCourse,
      loading: !state.initialized && loading,
      error: !state.initialized ? error : ""
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  return useContext(CourseContext);
}