import React from "react";

export default function SplashScreen() {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #1c1c1c, #3a3a3a, #555)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          overflow: "hidden",
          border: "4px solid white",
          animation: "zoomIn 2s ease-out",
        }}
      >
        <img
          src="assets/job.png"
          alt="logo"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <h1 style={{ color: "white", marginTop: "1.5rem", fontSize: "2.2rem" }}>
        ProJob Portal
      </h1>
      <style>{`
        @keyframes zoomIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
