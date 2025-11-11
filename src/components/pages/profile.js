// src/components/pages/Profile.js
import React, { useRef, useState } from "react";
import {
  FaUserCircle,
  FaCog,
  FaCamera,
  FaImage,
  FaPlus,
  FaStar,
} from "react-icons/fa";
import "./ProfileCard.css";

const ProfileCard = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [experience, setExperience] = useState("");
  const [showImageOptions, setShowImageOptions] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        setShowImageOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-card-container">
      <div className="profile-header">
        <div className="profile-image-container">
          <div className="image-wrapper">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="profile-img" />
            ) : (
              <FaUserCircle size={100} color="#0073b1" />
            )}

            {/* Symbol on avatar */}
            <div className="avatar-symbol">
              <FaStar color="#fff" size={14} />
            </div>

            {/* Plus button */}
            <button
              onClick={() => setShowImageOptions(!showImageOptions)}
              className="upload-btn"
            >
              <FaPlus />
            </button>

            {/* Camera and Gallery options */}
            {showImageOptions && (
              <div className="image-option-box">
                <button onClick={() => cameraInputRef.current.click()}>
                  <FaCamera /> Camera
                </button>
                <button onClick={() => fileInputRef.current.click()}>
                  <FaImage /> Gallery
                </button>
              </div>
            )}

            {/* Hidden inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
          </div>
        </div>

        <div className="profile-info">
          <h2 className="title">Flutter Developer</h2>
          <p className="location">Madurai, Tamil Nadu, India</p>
          <input
            type="text"
            value={experience}
            placeholder="Add your experience..."
            onChange={(e) => setExperience(e.target.value)}
            className="experience-input"
          />
        </div>
      </div>

      <div className="profile-actions">
        <button className="profile-btn">
          <FaCog /> Settings
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
