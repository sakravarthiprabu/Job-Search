// JobDetail.js
import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./JobDetail.css";
import BottomNavBar from "./BottomNavBar";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaEnvelope,
  FaGlobe,
  FaBuilding,
  FaPaperPlane,
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const JobDetail = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const job = state?.job;
  const [resumeFile, setResumeFile] = useState(null);
  const [message, setMessage] = useState("");
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [recentNotification, setRecentNotification] = useState(null);
  const scrollTimeoutRef = useRef(null);

  const description =
    "We are seeking a skilled and passionate Frontend Developer to join our growing team. The ideal candidate will have a strong command of React.js, excellent UI/UX design principles, and the ability to transform complex requirements into intuitive, responsive web interfaces.";

  useEffect(() => {
    const existing = localStorage.getItem("notifications");
    if (existing) setNotifications(JSON.parse(existing));

    const handleScroll = () => {
      setShowBottomNav(false);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setShowBottomNav(true);
      }, 1000);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  if (!job) return <p className="error-msg">Job data not found.</p>;

  const handleApply = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error("Please upload your resume!");
      return;
    }

    toast.info("Submitting application...");
    await new Promise((res) => setTimeout(res, 1500));
    toast.dismiss();
    toast.success("Application submitted successfully!");

    const newNotification = {
      id: Date.now(),
      title: job.title,
      company: job.company_name,
      date: new Date().toLocaleString(),
    };

    const updated = [...notifications, newNotification];
    setNotifications(updated);
    localStorage.setItem("notifications", JSON.stringify(updated));
    setRecentNotification(newNotification); // To show small popup card

    setResumeFile(null);
    setMessage("");

    setTimeout(() => {
      navigate("/application-success", {
        state: {
          company: job.company_name,
          title: job.title,
        },
      });
    }, 1000);
  };

  return (
    <div className="job-detail-container">
      <ToastContainer position="top-right" />

      {/* Notification Mini Popup */}
      {recentNotification && (
        <div className="mini-notification-popup">
          ✅ Application submitted:
          <br />
          <strong>{recentNotification.title}</strong> at{" "}
          <b>{recentNotification.company}</b>
          <br />
          <small>{recentNotification.date}</small>
        </div>
      )}

      <div className="job-detail-header">
        <FaArrowLeft className="back-icon" onClick={() => navigate(-1)} />
        <h2>
          {job.title}{" "}
          <FaCheckCircle title="Verified" className="verified-icon" />
        </h2>
      </div>

      <div className="company-info-card">
        <FaBuilding className="company-icon" />
        <div>
          <h4>{job.company_name}</h4>
          <p>{job.candidate_required_location}</p>
        </div>
        <a
          href={job.company_url || job.url}
          target="_blank"
          rel="noreferrer"
          className="company-site-button"
        >
          <FaGlobe /> Visit Website
        </a>
      </div>

      <div className="job-detail-body">
        <p>
          <strong>Category:</strong> {job.category}
        </p>
        <p>
          <strong>Experience:</strong> {job.experience || "2+ years preferred"}
        </p>
        <p>
          <strong>Posted On:</strong> 24/10/2025
        </p>
        <p>
          <strong>Required Skills:</strong>{" "}
          {job.tags?.join(", ") || "Not specified"}
        </p>
        <p className="desc-label">
          <strong>Job Description:</strong>
        </p>
        <div className="description-box">{description}</div>

        <div className="resume-section">
          <h3>Upload Resume</h3>
          <form onSubmit={handleApply}>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeFile(e.target.files[0])}
              className="resume-upload"
            />
            <textarea
              rows="5"
              placeholder="Write a cover letter or message to the recruiter..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="message-box"
            />
            <button type="submit" className="submit-button">
              <FaPaperPlane /> Submit Application
            </button>
          </form>
        </div>

        <div className="apply-section">
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="apply-button"
          >
            Apply Now on Official Site
          </a>
          <a
            href={`mailto:hr@${job.company_name
              .toLowerCase()
              .replace(/\s+/g, "")}.com`}
            className="email-button"
          >
            <FaEnvelope /> Email HR
          </a>
        </div>
      </div>

      <BottomNavBar show={showBottomNav} notifications={notifications} />
    </div>
  );
};

export default JobDetail;
