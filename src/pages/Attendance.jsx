import axios from "axios";
import { useEffect, useState } from "react";
import attendanceData from "../data/attendanceData";

function Attendance() {

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/attendance");
      setAttendance(response.data);
    } catch (error) {
      setAttendance(attendanceData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="card">
      <h1>Attendance</h1>

      {attendance.map((item) => (
        <div key={item.id}>
          <p>{item.month} - {item.percentage}</p>
        </div>
      ))}
    </div>
  );
}

export default Attendance;