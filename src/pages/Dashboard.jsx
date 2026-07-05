import axios from "axios";
import { useEffect, useState } from "react";
import dashboardData from "../data/dashboardData";

function Dashboard() {

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/dashboard");
      setData(response.data);
    } catch (error) {
      setData(dashboardData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="card">
      <h1>Dashboard</h1>
      <p>Total Students: {data.totalStudents}</p>
      <p>Total Courses: {data.totalCourses}</p>
      <p>Attendance: {data.attendance}</p>
    </div>
  );
}

export default Dashboard;