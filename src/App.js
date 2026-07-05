import "./App.css";
import { Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import StudentList from "./pages/StudentList";
import StudentProfile from "./pages/StudentProfile";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Notifications from "./pages/Notifications";

function App() {
  return (
    <div className="container">

      <nav>
        <Link to="/">Dashboard</Link> |{" "}
        <Link to="/students">Student List</Link> |{" "}
        <Link to="/profile">Student Profile</Link> |{" "}
        <Link to="/courses">Courses</Link> |{" "}
        <Link to="/attendance">Attendance</Link> |{" "}
        <Link to="/notifications">Notifications</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/profile" element={<StudentProfile />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>

    </div>
  );
}

export default App;