import React from "react";
import { FaHome, FaWallet, FaHistory, FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">Sample</h2>

      {/* Menu */}
      <ul className="menu">
        <li className="active"><FaHome /> Home</li>
        <li><FaHistory /> History</li>
        <li><FaWallet /> Wallet</li>
        <li><FaUser /> User Profile</li>
        <li><FaCog /> Settings</li>
      </ul>

      {/* Nhóm user + logout */}
      <div className="user-group">
        <div className="user-item">
          <span className="user-icon">👤</span>
          <span className="user-name">Sarif Hossain</span>
        </div>
        <button className="logout"><FaSignOutAlt /> Log Out</button>
      </div>
    </div>
  );
};

export default Sidebar;
