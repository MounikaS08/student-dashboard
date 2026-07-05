import axios from "axios";
import { useEffect, useState } from "react";
import coursesData from "../data/coursesData";

function Courses() {

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/courses");
      setCourses(response.data);
    } catch (error) {
      setCourses(coursesData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="card">
      <h1>Courses</h1>

      {courses.map((course) => (
        <p key={course.id}>{course.course}</p>
      ))}
    </div>
  );
}

export default Courses;