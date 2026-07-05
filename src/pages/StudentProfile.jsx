import axios from "axios";
import { useEffect, useState } from "react";
import profileData from "../data/profileData";

function StudentProfile() {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/profile");
      setProfile(response.data);
    } catch (error) {
      setProfile(profileData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="card">
    <h1>Student Profile</h1>
    <p><b>Name:</b> {profile.name}</p>
    <p><b>Age:</b> {profile.age}</p>
    <p><b>Department:</b> {profile.department}</p>
    <p><b>Email:</b> {profile.email}</p>
  </div>
);
}

export default StudentProfile;