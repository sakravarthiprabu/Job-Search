// ApplicationSuccess.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import BottomNavBar from "./components/BottomNavBar";
import "./ApplicationSuccess.css";

const ApplicationSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const jobTitle = state?.title || "Job";
  const company = state?.company || "Company";

  const handleBackToHome = () => {
    // 👇 Flag for toast in Home page if needed
    localStorage.setItem("showToast", "true");
    navigate("/home");
  };

  return (
    <div className="success-container">
      <FaCheckCircle className="success-icon" />
      <h2>Application Successful!</h2>
      <p>
        You have successfully applied for <strong>{jobTitle}</strong> at{" "}
        <strong>{company}</strong>.
      </p>
      <button className="back-home" onClick={handleBackToHome}>
        <FaArrowLeft /> Back to Home
      </button>

      {/* ✅ Add Bottom Navigation */}
      <BottomNavBar show={true} />
    </div>
  );
};

export default ApplicationSuccess;
