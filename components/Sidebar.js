"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  DollarSign,
  Wallet,
  User,
  BarChart3,
  Users,
  Receipt,
  LogOut,
  Settings,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    router.push("/");
  };

  const menuStyle = (href) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    marginBottom: "8px",
    borderRadius: "8px",
    color: pathname === href ? "white" : "#9ca3af",
    backgroundColor: pathname === href ? "#229e4f" : "transparent",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "500",
    transition: "all 0.2s",
  });

  return (
    <>
      {/* ✅ Toggle Button (Mobile Only) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="sidebar-toggle"
        >
          <Menu size={20} color="white" />
        </button>
      )}

      {/* ✅ Overlay */}
      {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} />}

      {/* ✅ Sidebar */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        {/* Header */}
        <div className="sidebar-header">
          <h2>Hisab-ul-Khair</h2>
          <button onClick={() => setOpen(false)} className="sidebar-close">
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <Link href="/dashboard" style={menuStyle("/dashboard")} onClick={() => setOpen(false)}>
            <Home size={18} /> Dashboard
          </Link>

          <Link href="/donations" style={menuStyle("/donations")} onClick={() => setOpen(false)}>
            <BarChart3 size={18} /> Donation Tracking
          </Link>

          <Link href="/donors" style={menuStyle("/donors")} onClick={() => setOpen(false)}>
            <Users size={18} /> Donor Information
          </Link>

          <Link href="/expenses" style={menuStyle("/expenses")} onClick={() => setOpen(false)}>
            <Receipt size={18} /> Donation Record
          </Link>

          <Link href="/donation-management" style={menuStyle("/donation-management")} onClick={() => setOpen(false)}>
            <DollarSign size={18} /> Donation Management
          </Link>

          <Link href="/expense-management" style={menuStyle("/expense-management")} onClick={() => setOpen(false)}>
            <Wallet size={18} /> Expense Management
          </Link>

          <Link href="/fund-categories" style={menuStyle("/fund-categories")} onClick={() => setOpen(false)}>
            <User size={18} /> Fund Categories
          </Link>
        </nav>

        {/* Profile Card */}
        <div className="sidebar-profile">
          <p className="name">Saad Ahmed</p>
          <p className="role">Admin</p>

          <div className="profile-actions">
            <button>
              <Settings size={14} /> Accounts
            </button>

            <button onClick={handleLogout} className="logout">
              <LogOut size={14} /> Log out
            </button>
          </div>
        </div>
      </aside>

      {/* ✅ Styles */}
      <style jsx>{`
        .sidebar {
          width: 260px;
          background: #121212;
          color: white;
          min-height: 100vh;
          padding: 20px 15px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid #1f2937;
          position: fixed;
          top: 0;
          left: -260px;
          z-index: 1000;
          transition: left 0.3s ease;
        }

        .sidebar.open {
          left: 0;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .sidebar-header h2 {
          font-size: 1.25rem;
          font-weight: 600;
          font-family: serif;
          margin: 0;
        }

        .sidebar-close {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          display: block;
        }

        .sidebar-nav {
          flex: 1;
        }

        .sidebar-profile {
          background: white;
          border-radius: 6px;
          padding: 15px;
          color: #111827;
        }

        .name {
          margin: 0;
          font-weight: bold;
          font-size: 14px;
          color: #10a345;
        }

        .role {
          margin: 0;
          font-size: 12px;
          color: #9ca3af;
        }

        .profile-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
        }

        .profile-actions button {
          border: none;
          background: none;
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .logout {
          color: #f87171;
        }

        .sidebar-toggle {
          position: fixed;
          top: 15px;
          left: 15px;
          z-index: 1100;
          background: #229e4f;
          border: none;
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          display: block;
        }

        .sidebar-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 900;
        }

        /* ✅ Desktop رفتار */
        @media (min-width: 768px) {
          .sidebar {
            position: relative;
            left: 0;
          }

          .sidebar-toggle {
            display: none;
          }

          .sidebar-overlay {
            display: none;
          }

          .sidebar-close {
            display: none;
          }
        }
      `}</style>
    </>
  );
}