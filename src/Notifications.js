// pages/NotificationPage.js
import React, { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import "./Notifications.css";

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("notifications");
    if (stored) setNotifications(JSON.parse(stored));
  }, []);

  return (
    <div className="notification-page">
      <h2>
        <FaBell /> Notifications
      </h2>
      {notifications.length === 0 ? (
        <p>No notifications found.</p>
      ) : (
        <ul className="notification-list">
          {notifications.map((notif) => (
            <li key={notif.id} className="notification-card">
              <strong>{notif.title}</strong> at <b>{notif.company}</b>
              <br />
              <small>{notif.date}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationPage;
