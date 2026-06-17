import React from "react";
import { motion } from "framer-motion";
import { logout } from "../Auth";

function SettingsPage({ principal }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <h2 className="section-title">
        <span className="neon-text">⚙</span> Settings
      </h2>
      <p className="section-subtitle">Manage your account settings and preferences.</p>

      <div className="glass-card section-card">
        <div className="settings-section">
          <div className="settings-section-title">Account</div>
          <div className="settings-item">
            <span className="settings-item-label">Principal ID</span>
            <span className="settings-item-value" style={{ fontSize: "11px" }}>
              {principal ? principal.slice(0, 8) + "..." + principal.slice(-8) : "—"}
            </span>
          </div>
          <div className="settings-item">
            <span className="settings-item-label">Network</span>
            <span className="settings-item-value">
              <span className="status-badge success">
                <span className="status-dot success" />
                Internet Computer (ICP)
              </span>
            </span>
          </div>
          <div className="settings-item">
            <span className="settings-item-label">Token</span>
            <span className="settings-item-value">DBK</span>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-title">Actions</div>
          <div className="settings-item">
            <span className="settings-item-label">Disconnect Wallet</span>
            <button className="glow-button danger small" onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-title">About</div>
          <div className="settings-item">
            <span className="settings-item-label">Version</span>
            <span className="settings-item-value">1.0.0</span>
          </div>
          <div className="settings-item">
            <span className="settings-item-label">Framework</span>
            <span className="settings-item-value">React + Motoko</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default SettingsPage;
