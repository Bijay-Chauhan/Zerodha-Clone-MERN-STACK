import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/profileMenu.css";

const ProfileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("userInfo") || "{}");

  const fullName = user.fullName || "Trader";
  const email = user.email || "Welcome to Zerodha";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");

    window.location.href = "http://localhost:3000/login";
  };

  return (
    <div className="profile-menu-wrapper" ref={menuRef}>
      <button
        className={`profile-trigger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open profile menu"
      >
        <div className="profile-avatar">{fullName.charAt(0).toUpperCase()}</div>

        <span className="profile-trigger-name">{fullName}</span>

        <span className="profile-chevron">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-header">
            <div className="profile-avatar profile-avatar-large">
              {fullName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-user-details">
              <h4>{fullName}</h4>
              <p>{email}</p>
            </div>
          </div>

          <div className="profile-divider"></div>

          <button
            className="profile-dropdown-item"
            onClick={() => {
              setIsOpen(false);
              navigate("/profile");
            }}
          >
            <span>👤</span>
            My Profile
          </button>

          <div className="profile-divider"></div>

          <button
            className="profile-dropdown-item logout-item"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>

          <div className="profile-dropdown-footer">
            <span>ZERODHA TRADING PLATFORM</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
