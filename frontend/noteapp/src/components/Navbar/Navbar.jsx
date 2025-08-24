import React from "react";

const Navbar = ({ userName, onLogout }) => {
  const getInitials = (name) => {
    if (!name) return "";
    // Split by space and take first letter from up to two words
    return name
      .split(" ")
      .map((n) => n[0].toUpperCase())
      .slice(0, 2)
      .join("");
  };

  return (
    <nav
      style={{
        padding: "16px 32px",
        background: "#fff",
        borderBottom: "1px solid #eee",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.4em" }}>Notes</div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#e9e9f9",
            color: "#555",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "1em",
          }}
        >
          {getInitials(userName)}
        </div>
        <span>{userName}</span>
        <button
          onClick={onLogout}
          style={{
            background: "none",
            border: "none",
            color: "#1877f2",
            cursor: "pointer",
            fontSize: "1em",
            marginLeft: "12px",
            textDecoration: "underline",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
