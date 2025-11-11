import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaPlusCircle,
  FaBell,
  FaBriefcase,
  FaTimes,
  FaCheckCircle,
  FaUserMinus,
  FaUserPlus,
  FaTrash,
} from "react-icons/fa";

const BottomNavBar = ({ show }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationCount, setNotificationCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFriendsPanel, setShowFriendsPanel] = useState(false);
  const [activeTab, setActiveTab] = useState("friends");
  const [localNotifications, setLocalNotifications] = useState([]);

  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const friendNames = [
    "Alice Johnson",
    "Bob Smith",
    "Charlie Davis",
    "Diana Prince",
    "Ethan Hunt",
    "Fiona Gallagher",
    "George Miller",
    "Hannah Brown",
    "Ian Curtis",
    "Jane Austen",
    "Kevin Hart",
    "Laura Palmer",
    "Michael Scott",
    "Nancy Drew",
    "Oscar Wilde",
    "Pam Beesly",
    "Quincy Adams",
    "Rachel Green",
    "Steve Rogers",
    "Tony Stark",
  ];

  useEffect(() => {
    const stored = localStorage.getItem("notifications");
    const data = stored ? JSON.parse(stored) : [];
    setNotificationCount(data.length);
    setLocalNotifications(data);

    const mockFriends = friendNames.slice(0, 10).map((name, i) => ({
      id: i + 1,
      name,
      mutuals: Math.floor(Math.random() * 10) + 1,
    }));

    const mockRequests = friendNames.slice(10, 13).map((name, i) => ({
      id: i + 100,
      name,
    }));

    const mockSuggestions = friendNames.slice(13).map((name, i) => ({
      id: i + 200,
      name,
    }));

    setFriends(mockFriends);
    setFriendRequests(mockRequests);
    setSuggestions(mockSuggestions);
  }, [location.pathname]);

  const toggleNotificationPanel = () => {
    setShowNotifications((prev) => !prev);
    setShowFriendsPanel(false);
  };

  const toggleFriendPanel = () => {
    setShowFriendsPanel((prev) => !prev);
    setShowNotifications(false);
  };

  const acceptRequest = (id) => {
    const accepted = friendRequests.find((r) => r.id === id);
    setFriends([...friends, accepted]);
    setFriendRequests(friendRequests.filter((r) => r.id !== id));
  };

  const removeRequest = (id) => {
    setFriendRequests(friendRequests.filter((r) => r.id !== id));
  };

  const unfriend = (id) => {
    setFriends(friends.filter((f) => f.id !== id));
  };

  const addFriend = (id) => {
    const newFriend = suggestions.find((s) => s.id === id);
    setFriends([...friends, newFriend]);
    setSuggestions(suggestions.filter((s) => s.id !== id));
  };

  return (
    <>
      {showNotifications && (
        <div style={overlayStyle}>
          <div style={cardStyle}>
            <div style={headerStyle}>
              <h3 style={headerTextStyle}>🔔 Your Notifications</h3>
              <FaTimes
                onClick={toggleNotificationPanel}
                style={{ cursor: "pointer", color: "#ff4d4d" }}
              />
            </div>
            {localNotifications.length === 0 ? (
              <p style={noNotifStyle}>No notifications yet.</p>
            ) : (
              <ul style={notifListStyle}>
                {localNotifications
                  .slice()
                  .reverse()
                  .map((notif, index) => (
                    <li key={index} style={notifCardStyle}>
                      <div style={notifTextStyle}>
                        <strong>{notif.title}</strong> at <b>{notif.company}</b>
                      </div>
                      <small style={notifDateStyle}>{notif.date}</small>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {showFriendsPanel && (
        <div style={overlayStyle}>
          <div style={cardStyle}>
            <div style={headerStyle}>
              <h3 style={headerTextStyle}>👥 Friends</h3>
              <FaTimes
                onClick={toggleFriendPanel}
                style={{ cursor: "pointer", color: "#ff4d4d" }}
              />
            </div>

            <div style={tabStyle}>
              {["friends", "my", "suggestions"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    ...tabButtonStyle,
                    backgroundColor: activeTab === tab ? "#4B0082" : "#eee",
                    color: activeTab === tab ? "#fff" : "#333",
                  }}
                >
                  {tab === "friends"
                    ? "Friend List"
                    : tab === "my"
                    ? "Requests"
                    : "Suggestions"}
                </button>
              ))}
            </div>

            <ul style={notifListStyle}>
              {(activeTab === "friends"
                ? friends
                : activeTab === "my"
                ? friendRequests
                : suggestions
              ).map((item) => (
                <li key={item.id} style={notifCardStyle}>
                  <div style={notifTextStyle}>
                    <strong>{item.name}</strong>
                    <br />
                    {item.mutuals && (
                      <small>{item.mutuals} mutual friends</small>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      marginTop: "0.5rem",
                    }}
                  >
                    {activeTab === "my" && (
                      <>
                        <button
                          onClick={() => acceptRequest(item.id)}
                          style={actionBtn}
                        >
                          <FaCheckCircle />
                        </button>
                        <button
                          onClick={() => removeRequest(item.id)}
                          style={actionBtn}
                        >
                          <FaTrash />
                        </button>
                      </>
                    )}
                    {activeTab === "friends" && (
                      <button
                        onClick={() => unfriend(item.id)}
                        style={actionBtn}
                      >
                        <FaUserMinus />
                      </button>
                    )}
                    {activeTab === "suggestions" && (
                      <button
                        onClick={() => addFriend(item.id)}
                        style={actionBtn}
                      >
                        <FaUserPlus />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div style={{ ...navStyle, bottom: show ? 0 : "-100px" }}>
        <button onClick={() => navigate("/home")} style={btnStyle}>
          <FaHome size={22} color="#4b0082" />
        </button>
        <button onClick={toggleFriendPanel} style={btnStyle}>
          <FaUsers size={22} color="#008080" />
        </button>
        <button onClick={() => navigate("/post-job")} style={btnStyle}>
          <FaPlusCircle size={22} style={plusStyle} />
        </button>
        <button
          onClick={toggleNotificationPanel}
          style={{ ...btnStyle, position: "relative" }}
        >
          <FaBell size={22} color="#ff8c00" />
          {notificationCount > 0 && (
            <span style={badgeStyle}>{notificationCount}</span>
          )}
        </button>
        <button onClick={() => navigate("/my-applications")} style={btnStyle}>
          <FaBriefcase size={22} color="#006400" />
        </button>
      </div>
    </>
  );
};

const btnStyle = { background: "none", border: "none", cursor: "pointer" };
const plusStyle = {
  backgroundColor: "#4B0082",
  color: "#fff",
  borderRadius: "50%",
  padding: "0.6rem",
};
const badgeStyle = {
  position: "absolute",
  top: 0,
  right: 8,
  backgroundColor: "#e60000",
  color: "#fff",
  borderRadius: "50%",
  fontSize: "11px",
  padding: "2px 6px",
};
const navStyle = {
  position: "fixed",
  left: 0,
  width: "100%",
  backgroundColor: "#f7f7f7",
  display: "flex",
  justifyContent: "space-around",
  padding: "0.8rem 0",
  borderTop: "2px solid #e0e0e0",
  boxShadow: "0 -3px 10px rgba(0, 0, 0, 0.08)",
  zIndex: 1000,
  transition: "bottom 0.3s ease-in-out",
};
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 2000,
};
const cardStyle = {
  backgroundColor: "#ffffff",
  width: "90%",
  maxWidth: "420px",
  borderRadius: "12px",
  padding: "1rem",
  maxHeight: "90vh",
  overflowY: "auto",
  boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
};
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #ddd",
  paddingBottom: "0.5rem",
};
const headerTextStyle = { margin: 0, color: "#4B0082", fontWeight: "bold" };
const notifListStyle = { listStyle: "none", padding: 0, marginTop: "1rem" };
const notifCardStyle = {
  marginBottom: "0.8rem",
  padding: "0.8rem",
  backgroundColor: "#f0f8ff",
  borderRadius: "10px",
  borderLeft: "4px solid #4B0082",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.05)",
};
const notifTextStyle = { fontSize: "15px", color: "#333" };
const notifDateStyle = { fontSize: "12px", color: "#888" };
const noNotifStyle = { textAlign: "center", marginTop: "1rem", color: "#777" };
const tabStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "1rem",
};
const tabButtonStyle = {
  flex: 1,
  padding: "0.5rem",
  border: "none",
  fontWeight: "bold",
  borderRadius: "6px",
  margin: "0 2px",
  cursor: "pointer",
};
const actionBtn = {
  backgroundColor: "#4B0082",
  color: "#fff",
  border: "none",
  padding: "0.3rem 0.5rem",
  borderRadius: "6px",
  cursor: "pointer",
};

export default BottomNavBar;
