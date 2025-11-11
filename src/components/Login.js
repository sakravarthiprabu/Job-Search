// components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (user) {
      alert(`Welcome back, ${user.name}`);
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Login</h2>
        {["email", "password"].map((field) => (
          <div key={field} style={{ marginBottom: "1rem" }}>
            <label>{field}</label>
            <input
              name={field}
              type={field === "password" ? "password" : "text"}
              value={form[field]}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
        ))}
        <button style={buttonStyle}>Login</button>
        <p>
          Don't have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(to right, #1c1c1c, #333)",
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
