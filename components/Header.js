"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Wrench,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Settings,
} from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => router.push("/");

  return (
    <>
      <header className="header">
        {/* Search Container */}
        <div className="search-wrapper">
          <div className="search-container">
            <input type="text" placeholder="Search" />
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="header-right">
          <div className="header-icons">
            <Wrench size={20} />
            <div className="divider" />
            <Bell size={20} />
          </div>

          {/* Profile */}
          <div className="profile" onClick={() => setIsOpen(!isOpen)}>
            <img
              src="https://i.imgur.com/9QK1gfS.png"
              alt="user"
              className="profile-img"
            />
            <span className="profile-name">Saad Ahmed</span>
            <ChevronDown
              size={16}
              style={{
                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "0.2s",
              }}
            />

            {/* Dropdown */}
            {isOpen && (
              <div className="dropdown">
                <div onClick={() => router.push("/profile")}>
                  <User size={16} /> My Profile
                </div>
                <div onClick={() => router.push("/settings")}>
                  <Settings size={16} /> Settings
                </div>
                <div className="dropdown-divider" />
                <div className="logout" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <style jsx>{`
        .header {
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
          padding: 0 30px;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        /* Wrapper ensures input + icon stay together */
        .search-wrapper {
          display: flex;
          flex: 1;
          max-width: 450px;
          min-width: 120px;
        }

        .search-container {
          position: relative;
          width: 100%;
        }

        .search-container input {
          width: 100%;
          padding: 8px 15px 8px 40px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          font-size: 14px;
          outline: none;
          box-sizing: border-box;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #a0aec0;
          pointer-events: none;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .header-icons {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #4a5568;
        }

        .divider {
          width: 1px;
          height: 20px;
          background: #e2e8f0;
        }

        .profile {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          position: relative;
        }

        .profile-img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
        }

        .profile-name {
          font-size: 14px;
          font-weight: 600;
          color: #2d3748;
        }

        .dropdown {
          position: absolute;
          top: 55px;
          right: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          width: 180px;
          overflow: hidden;
        }

        .dropdown div {
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          cursor: pointer;
        }

        .dropdown div:hover {
          background: #f8fafc;
        }

        .dropdown-divider {
          height: 1px;
          background: #e2e8f0;
        }

        .logout {
          color: #e53e3e;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .search-wrapper {
            max-width: 280px;
          }
        }

        /* Mobile */
        @media (max-width: 767px) {
          .header {
            padding: 0 15px 0 60px; /* space for sidebar toggle */
          }

          .search-wrapper {
            max-width: 160px;
          }

          .search-container input {
            padding-left: 35px;
          }

          .profile-name {
            display: none;
          }
        }
      `}</style>
    </>
  );
}