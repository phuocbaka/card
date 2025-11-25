import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <input
        type="text"
        placeholder="Search Product"
        className="search-bar"
      />

      <div className="profile-area">
        {/* Icon thông báo */}
        <div className="notification">🔔</div>
      </div>
    </header>
  );
};

export default Header;
