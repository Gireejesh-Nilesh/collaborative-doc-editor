import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LayoutDashboard, FileText, Users, LogOut } from "lucide-react";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div style={styles.navWrapper}>
      <nav style={styles.navContainer}>
        {/* Left Side: Brand Logo Entity */}
        <Link to="/" style={styles.logoGroup}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          <span style={styles.logoText}>Nexora</span>
        </Link>

        {/* Middle Section: Floating Navigation Links Context */}
        <div style={styles.linksCenterPool}>
          <Link to="/" style={styles.navLinkItem}>
            Home
          </Link>

          {/* Conditional Dashboard Router Mapping */}
          <Link
            to={isLoggedIn ? "/dashboard" : "/login"}
            style={styles.navLinkItem}
          >
            Dashboard
          </Link>

          {/* Conditional Display for Authenticated States */}
          {isLoggedIn ? (
            <>
              <Link to="/workspace" style={styles.navLinkItem}>
                Workspace
              </Link>
              <Link to="/friends" style={styles.navLinkItem}>
                Friends Network
              </Link>
            </>
          ) : (
            <>
              <a href="#about" style={styles.navLinkItem}>
                About Us
              </a>
              <a href="#pricing" style={styles.navLinkItem}>
                Pricing
              </a>
              <a href="#blog" style={styles.navLinkItem}>
                Blog
              </a>
              <a href="#contact" style={styles.navLinkItem}>
                Contact
              </a>
            </>
          )}
        </div>

        {/* Right Side: Account Actions Profile or High Contrast Pill Button */}
        <div style={styles.rightAuthZone}>
          {isLoggedIn ? (
            <div style={styles.avatarDropdownWrapper}>
              <button
                style={styles.avatarCircleBtn}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
              </button>
              {showDropdown && (
                <div style={styles.profileDropdownMenu}>
                  <div style={styles.dropdownInfoTitle}>
                    Operator: {user?.username}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setShowDropdown(false);
                      navigate("/");
                    }}
                    style={styles.logoutBtnAction}
                  >
                    <LogOut size={14} /> Close Session
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" style={styles.actionPillBtn}>
              Login
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
};

// Precise Styles Matching the Glassmorphism Attachment Frame
const styles = {
  navWrapper: {
    position: "fixed", // ✅ Locks layout bar to browser viewport top edge
    top: 0,
    left: 0,
    width: "100%",
    padding: "1.25rem 2rem 0.5rem 2rem",
    background: "transparent", // Let background gradient bleed under glass layers
    display: "flex",
    justifyContent: "center",
    boxSizing: "border-box",
    zIndex: 1000, // ✅ Elevates it safely above background animations
  },
  navContainer: {
    width: "100%",
    maxWidth: "1200px",
    height: "62px",
    background: "rgba(255, 255, 255, 0.03)", // Translucent core glass body
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "30px", // High round curvature border structure
    border: "1px solid rgba(255, 255, 255, 0.07)", // Ultra light white outer frame
    padding: "0 1.5rem 0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow:
      "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    boxSizing: "border-box",
  },
  logoGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    textDecoration: "none",
  },
  logoText: {
    color: "#ffffff",
    fontSize: "1.2rem",
    fontWeight: "700",
    letterSpacing: "-0.3px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  linksCenterPool: {
    display: "flex",
    alignItems: "center",
    gap: "2rem",
  },
  navLinkItem: {
    color: "rgba(255, 255, 255, 0.75)", // Elegant dim gray-white matching typography text
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "color 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
    fontFamily: "Inter, system-ui, sans-serif",
    cursor: "pointer",
  },
  rightAuthZone: {
    display: "flex",
    alignItems: "center",
  },
  actionPillBtn: {
    background: "#ffffff", // High contrast brilliant pure white fill block
    color: "#0a0516",
    padding: "0.6rem 1.6rem",
    borderRadius: "20px",
    fontSize: "0.9rem",
    fontWeight: "600",
    textDecoration: "none",
    boxShadow: "0 4px 14px rgba(255, 255, 255, 0.12)",
    transition: "transform 0.2s ease, opacity 0.2s ease",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  avatarDropdownWrapper: {
    position: "relative",
  },
  avatarCircleBtn: {
    background: "rgba(255, 255, 255, 0.1)",
    color: "#ffffff",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    fontWeight: "600",
    fontSize: "0.95rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  profileDropdownMenu: {
    position: "absolute",
    right: 0,
    marginTop: "0.75rem",
    background: "#120c24",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "12px",
    width: "180px",
    padding: "0.5rem",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
    zIndex: 100,
  },
  dropdownInfoTitle: {
    padding: "0.5rem",
    fontSize: "0.8rem",
    color: "rgba(255, 255, 255, 0.5)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    marginBottom: "0.4rem",
  },
  logoutBtnAction: {
    width: "100%",
    background: "transparent",
    border: "none",
    color: "#ff6b6b",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.5rem",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "0.85rem",
    borderRadius: "6px",
  },
};

export default Navbar;
