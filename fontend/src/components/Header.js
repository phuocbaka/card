import React from "react";
import {
  FaHome,
  FaWallet,
  FaHistory,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaSignInAlt,
} from "react-icons/fa";
import "./Header.css";
import { useNavigate } from "react-router-dom";

const Header = ({ open, setOpen }) => {
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem("token");

  const handleAuthAction = () => {
    if (isLoggedIn) {
      // 🔴 LOGOUT
      localStorage.removeItem("token");
      localStorage.removeItem("adminToken");
      setOpen(false);
      navigate("/login", { replace: true });
    } else {
      // 🔵 LOGIN
      setOpen(false);
      navigate("/login");
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="menu-icon" onClick={() => setOpen(true)}>
          三
        </div>

        <div className="logo">Sample</div>

        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search Product"
            className="search-bar"
          />
        </div>

        <div className="profile-area">🔔</div>
      </header>

      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <div className="close-icon" onClick={() => setOpen(false)}>
          ✕
        </div>

        <ul className="menu">
          <li onClick={() => { navigate("/"); setOpen(false); }}>
            <FaHome /> Home
          </li>
          <li><FaHistory /> History</li>
          <li><FaWallet /> Wallet</li>
          <li><FaUser /> User Profile</li>
          <li><FaCog /> Settings</li>
        </ul>

        <div className="user-group">
          <div className="user-item">
            <span className="user-icon">👤</span>
            <span className="user-name">
              {isLoggedIn ? "Sarif Hossain" : "Guest"}
            </span>
          </div>

          {/* 🔥 LOGIN / LOGOUT BUTTON */}
          <button className="logout" onClick={handleAuthAction}>
            {isLoggedIn ? (
              <>
                <FaSignOutAlt /> Log Out
              </>
            ) : (
              <>
                <FaSignInAlt /> Log In
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
