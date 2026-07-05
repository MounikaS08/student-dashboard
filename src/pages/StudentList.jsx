import axios from "axios";
import { useEffect, useState } from "react";
import studentData from "../data/studentData";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/students");
      setStudents(response.data);
    } catch (error) {
      setStudents(studentData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="card">
      <h1>Student List</h1>

      {students.map((student) => (
        <div key={student.id} className="student">
          <h3>{student.name}</h3>
          <p>{student.department}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentList;