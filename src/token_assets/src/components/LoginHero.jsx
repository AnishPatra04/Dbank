import React from "react";
import { motion } from "framer-motion";
import { login } from "../Auth";

function LoginHero() {
  return (
    <div className="login-page">
      <div className="login-container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="login-logo">
            <div className="login-logo-icon">D</div>
            <span className="login-logo-text gradient-text">DBank</span>
          </div>
        </motion.div>

        <motion.h1
          className="login-hero-title gradient-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Web3 Banking
          <br />
          on the Internet Computer
        </motion.h1>

        <motion.p
          className="login-hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          The next-generation decentralized bank built on ICP.
          Secure, fast, and borderless financial services powered by blockchain technology.
        </motion.p>

        <motion.div
          className="login-features"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="login-feature">
            <div className="login-feature-icon">⚡</div>
            <div className="login-feature-label">Instant Transfers</div>
          </div>
          <div className="login-feature">
            <div className="login-feature-icon">🔒</div>
            <div className="login-feature-label">Self-Custody</div>
          </div>
          <div className="login-feature">
            <div className="login-feature-icon">🌐</div>
            <div className="login-feature-label">ICP Native</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button
            id="loginButton"
            className="glow-button login-button"
            onClick={login}
          >
            <svg className="login-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13 12H3" />
            </svg>
            Connect with Internet Identity
          </button>
        </motion.div>

        <motion.p
          style={{ marginTop: "24px", fontSize: "12px", color: "var(--text-muted)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Powered by the Internet Computer Protocol
        </motion.p>
      </div>
    </div>
  );
}

export default LoginHero;
