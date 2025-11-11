import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleRegisterChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find((u) => u.email === form.email);

    if (existingUser) {
      alert("Email already exists! Please login.");
      navigate("/login");
    } else {
      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registered Successfully!");
      navigate("/login");
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleRegisterSubmit} style={formStyle}>
        <h2 style={{ textAlign: "center", color: "#1c1c1c" }}>Register</h2>
        {["name", "email", "password"].map((field) => (
          <div key={field} style={{ marginBottom: "1.2rem" }}>
            <label style={labelStyle}>
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type={field === "password" ? "password" : "text"}
              name={field}
              value={form[field]}
              onChange={handleRegisterChange}
              required
              style={inputStyle}
            />
          </div>
        ))}
        <button type="submit" style={buttonStyle}>
          Sign Up
        </button>
        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          Already have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(to right, #1c1c1c, #333)",
  fontFamily: "'Segoe UI', sans-serif",
};

const formStyle = {
  backgroundColor: "#f9f9f9",
  padding: "2.5rem",
  borderRadius: "15px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
  width: "100%",
  maxWidth: "400px",
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "10px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "1rem",
};

const labelStyle = {
  display: "block",
  marginBottom: "0.5rem",
  color: "#333",
};

const buttonStyle = {
  width: "100%",
  backgroundColor: "#1c1c1c",
  color: "#fff",
  padding: "0.8rem",
  borderRadius: "10px",
  border: "none",
  fontWeight: "bold",
  fontSize: "1rem",
  cursor: "pointer",
};

const linkStyle = {
  color: "#1c1c1c",
  fontWeight: "bold",
  cursor: "pointer",
};
