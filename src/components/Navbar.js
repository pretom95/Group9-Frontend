import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#00695c",
        padding: "10px 20px",
        color: "#fff",
      }}
    >
      <h2 style={{ margin: 0 }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Healthcare System
        </Link>
      </h2>

      <div>
        {user ? (
          <>
            <span style={{ marginRight: "15px" }}>
              {user.role}: {user.email}
            </span>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#004d40",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "#fff",
                textDecoration: "none",
                marginRight: "15px",
              }}
            >
              Login
            </Link>
            <Link to="/register" style={{ color: "#fff", textDecoration: "none" }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
