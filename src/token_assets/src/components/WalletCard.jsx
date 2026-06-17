import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { token } from "../../../declarations/token";

function AnimatedNumber({ value, symbol }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    setDisplay(value);
  }, [value]);

  return (
    <motion.span
      className="animated-number"
      key={display}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {display !== null && display !== undefined ? display.toLocaleString() : "—"}
    </motion.span>
  );
}

function WalletCard({ principal, balance, onBalanceChange }) {
  const [copied, setCopied] = useState(false);

  const handleCopyPrincipal = () => {
    if (principal) {
      navigator.clipboard.writeText(principal).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  const shortPrincipal = principal
    ? principal.slice(0, 5) + "..." + principal.slice(-5)
    : "";

  return (
    <motion.div
      className="glass-card wallet-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="wallet-card-bg" />

      <div className="wallet-balance-label">Total Balance</div>

      <div className="wallet-balance">
        <AnimatedNumber value={balance} symbol="DBK" />
        <span className="wallet-balance-symbol">DBK</span>
      </div>

      {principal && (
        <div className="wallet-principal">
          <span>{shortPrincipal}</span>
          <span
            className="wallet-principal-copy"
            onClick={handleCopyPrincipal}
            title={copied ? "Copied!" : "Copy principal"}
          >
            {copied ? "✓" : "⎘"}
          </span>
        </div>
      )}

      <motion.div
        style={{ marginTop: "16px" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="status-badge success">
          <span className="status-dot success" />
          Internet Computer
        </span>
      </motion.div>
    </motion.div>
  );
}

export default WalletCard;
