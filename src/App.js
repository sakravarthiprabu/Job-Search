import React, { useState, useEffect, Profiler } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import RegisterPage from "./components/RegisterPage";
import Login from "./components/Login";
import Home from "./components/Home";
import Chat from "./components/Chat";
import JobDetail from "./components/JobDetail";
import ApplicationSuccess from "./ApplicationSuccess";
import Profile from "./components/pages/profile";
import Notifications from "./Notifications";
import Friends from "./components/friends";
import ProfileCard from "./components/pages/profile";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {showSplash ? (
        <SplashScreen />
      ) : (
        <Routes>
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          // Inside Routes:
          <Route path="/chat" element={<Chat />} />
          <Route path="/profile" element={<ProfileCard />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/application-success" element={<ApplicationSuccess />} />
        </Routes>
      )}
    </Router>
  );
}
