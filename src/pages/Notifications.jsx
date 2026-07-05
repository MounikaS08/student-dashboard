import axios from "axios";
import { useEffect, useState } from "react";
import notificationsData from "../data/notificationsData";

function Notifications() {

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get("https://invalid-api.com/notifications");
      setNotifications(response.data);
    } catch (error) {
      setNotifications(notificationsData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

return (
  <div className="card">
      <h1>Notifications</h1>

      {notifications.map((item) => (
        <p key={item.id}>{item.message}</p>
      ))}
    </div>
  );
}

export default Notifications;