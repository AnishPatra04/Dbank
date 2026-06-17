import React from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "▣" },
  { id: "faucet", label: "Faucet", icon: "⛁" },
  { id: "transfer", label: "Transfer", icon: "⇄" },
  { id: "activity", label: "Activity", icon: "☰" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  return (
    <motion.aside
      className={`sidebar${isOpen ? " open" : ""}`}
      initial={{ x: -240 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">D</div>
        <span className="sidebar-logo-text gradient-text">DBank</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link${activeTab === item.id ? " active" : ""}`}
            onClick={() => {
              setActiveTab(item.id);
              if (window.innerWidth <= 768) setIsOpen(false);
            }}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: "12px", fontSize: "11px", color: "var(--text-muted)", textAlign: "center", borderTop: "var(--border-glass)" }}>
        DBank v1.0
        <br />
        Powered by ICP
      </div>
    </motion.aside>
  );
}

export default Sidebar;
