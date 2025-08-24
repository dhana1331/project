import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Top Navigation Bar (Notes)
const Navbar = () => (
  <nav
    style={{
      width: "100%",
      padding: "18px 0 12px 32px",
      background: "#fff",
      borderBottom: "1px solid #eee",
      fontWeight: "bold",
      fontSize: "1.25em",
      letterSpacing: "0.4px",
    }}
  >
    Notes
  </nav>
);

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    // Registration logic goes here
    alert("Account created!");
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "350px",
            border: "1px solid #eee",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            padding: "32px",
            background: "#fff",
          }}
        >
          <h2 style={{ marginBottom: "24px", fontWeight: 500 }}>SignUp</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={e => { setName(e.target.value); setError(""); }}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "1em",
                background: "#fafafa"
              }}
              autoFocus
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => { setEmail(e.target.value); setError(""); }}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "1em",
                background: "#fafafa"
              }}
            />
            <div style={{ position: "relative", marginBottom: "16px" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(""); }}
                style={{
                  width: "100%",
                  padding: "12px 38px 12px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  fontSize: "1em",
                  background: "#fafafa",
                  boxSizing: "border-box",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#888",
                  cursor: "pointer",
                  fontSize: "1.3em",
                  userSelect: "none",
                  background: "#fafafa",
                  padding: "0 2px",
                  lineHeight: 1,
                }}
                title={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? (
                  <span>&#128065;&#xFE0E;</span> // Eye open icon 👁️
                ) : (
                  <span>&#128584;&#xFE0E;</span> // Eye closed icon 🙈
                )}
              </span>
            </div>
            {error && <span style={{ color: "red", fontSize: "0.9em" }}>{error}</span>}
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#1877f2",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                fontSize: "1em",
                marginTop: "10px",
                marginBottom: "8px",
                cursor: "pointer",
              }}
            >
              Create Account
            </button>
          </form>
          <div style={{ fontSize: "0.98em", textAlign: "center", marginTop: "8px" }}>
            Already have an account?{" "}
            <a href="/login" style={{ color: "#1877f2", textDecoration: "underline" }}>
              Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
