// src/components/Home.js
import React, { useState, useEffect, useRef } from "react";
import { FaUserCircle, FaEnvelope, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import BottomNavBar from "../components/BottomNavBar";
import ProfileCard from "./pages/profile";
import Chat from "./Chat";
import jobsData from "../data.json";
import "./pages/Home.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const scrollTimeoutRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const showToast = localStorage.getItem("showToast");
    if (showToast === "true") {
      toast.success("New application added to your profile!", {
        position: "bottom-left",
      });
      localStorage.removeItem("showToast");
    }
  }, []);

  useEffect(() => {
    setJobs(jobsData);
    setFilteredJobs(jobsData);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBottomNav(false);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setShowBottomNav(true);
      }, 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredJobs(jobs);
    } else {
      const lowerSearch = searchTerm.toLowerCase();
      const filtered = jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(lowerSearch) ||
          job.company_name.toLowerCase().includes(lowerSearch) ||
          job.candidate_required_location.toLowerCase().includes(lowerSearch) ||
          job.category.toLowerCase().includes(lowerSearch)
      );
      setFilteredJobs(filtered);
    }
  }, [searchTerm, jobs]);

  return (
    <div className="home-container">
      {/* Top Bar */}
      <div className="home-topbar">
        <FaUserCircle
          size={30}
          className="home-icon"
          onClick={() => setShowProfileModal(true)}
        />

        <input
          className="home-search"
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FaEnvelope
          size={24}
          className="home-icon"
          onClick={() => setShowChatModal(true)}
        />
      </div>

      {/* Job Listings */}
      <div className="job-list">
        {filteredJobs.length === 0 ? (
          <p className="loading-text">No jobs found.</p>
        ) : (
          filteredJobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3 className="job-title">{job.title}</h3>
              <p className="job-detail">
                <strong>Company:</strong> {job.company_name}
              </p>
              <p className="job-detail">
                <strong>Location:</strong> {job.candidate_required_location}
              </p>
              <p className="job-detail">
                <strong>Category:</strong> {job.category}
              </p>
              <button
                className="job-button"
                onClick={() => navigate(`/job/${job.id}`, { state: { job } })}
              >
                View Details
              </button>
            </div>
          ))
        )}
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <button
              className="close-profile"
              onClick={() => setShowProfileModal(false)}
            >
              <FaTimes />
            </button>
            <ProfileCard />
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {/* Chat Sidebar */}
      {showChatModal && (
        <div
          className="chat-sidebar-overlay"
          onClick={() => setShowChatModal(false)}
        >
          <div className="chat-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="chat-header">
              <h3>💬 Messages</h3>
              <FaTimes
                className="close-chat-btn"
                onClick={() => setShowChatModal(false)}
              />
            </div>
            <Chat />
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavBar show={showBottomNav} />
      <ToastContainer />
    </div>
  );
};

export default Home;
