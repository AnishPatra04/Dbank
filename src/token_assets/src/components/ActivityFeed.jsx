import React from "react";
import { motion } from "framer-motion";

const mockActivities = [
  {
    id: 1,
    type: "faucet",
    title: "Faucet Claim",
    description: "Claimed from DBank Faucet",
    amount: "+10,000",
    positive: true,
    date: "Just now",
  },
  {
    id: 2,
    type: "receive",
    title: "Deposit",
    description: "Incoming transfer received",
    amount: "+500",
    positive: true,
    date: "2 hours ago",
  },
  {
    id: 3,
    type: "send",
    title: "Transfer Sent",
    description: "Outgoing transfer to another wallet",
    amount: "-250",
    positive: false,
    date: "1 day ago",
  },
  {
    id: 4,
    type: "faucet",
    title: "Faucet Claim",
    description: "Claimed from DBank Faucet",
    amount: "+10,000",
    positive: true,
    date: "3 days ago",
  },
];

const activityIcons = {
  faucet: "⛁",
  receive: "↓",
  send: "↑",
};

function ActivityFeed() {
  return (
    <motion.div
      className="glass-card section-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="section-card-header">
        <h3 className="section-card-title">
          <span className="neon-text">☰</span> Recent Activity
        </h3>
        <div className="section-card-icon">📊</div>
      </div>

      <div className="activity-list">
        {mockActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            className="activity-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            <div className="activity-item-left">
              <div className={`activity-item-icon ${activity.type}`}>
                {activityIcons[activity.type]}
              </div>
              <div className="activity-item-info">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>
            </div>
            <div className="activity-item-amount">
              <div className={`value ${activity.positive ? "positive" : "negative"}`}>
                {activity.amount} DBK
              </div>
              <div className="date">{activity.date}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default ActivityFeed;
