import React, {
useEffect,
useState,
useCallback,
} from "react";

import {
AnimatePresence,
motion,
} from "framer-motion";

import {
logout,
isAuthenticated,
getIdentity,
} from "../Auth";

import {
createActor,
canisterId,
} from "../../../declarations/token";

import Sidebar from "./Sidebar";
import LoginHero from "./LoginHero";
import WalletCard from "./WalletCard";
import DBankFaucet from "./DBankFaucet";
import DBankTransfer from "./DBankTransfer";
import ActivityFeed from "./ActivityFeed";
import SettingsPage from "./SettingsPage";

function App() {

const [isLoggedIn, setIsLoggedIn] =
useState(false);

const [principal, setPrincipal] =
useState("");

const [balance, setBalance] =
useState(0);

const [activeTab, setActiveTab] =
useState("dashboard");

const [sidebarOpen, setSidebarOpen] =
useState(false);

const [loading, setLoading] =
useState(true);

const fetchBalance =
useCallback(async () => {

  try {

    const identity =
      await getIdentity();

    const principalId =
      identity.getPrincipal();

    const authenticatedActor =
      createActor(canisterId, {
        agentOptions: {
          identity,
        },
      });

    const result =
      await authenticatedActor.balanceOf(
        principalId
      );

    const numBalance =
      Number(result);

    console.log(
      "Authenticated balance:",
      numBalance
    );

    setBalance(numBalance);

  } catch (error) {

    console.log(
      "Error fetching balance:",
      error
    );
  }
}, []);

useEffect(() => {

async function loadIdentity() {

  try {

    const authenticated =
      await isAuthenticated();

    if (authenticated) {

      const identity =
        await getIdentity();

      setIsLoggedIn(true);

      const principalText =
        identity
          .getPrincipal()
          .toText();

      setPrincipal(principalText);

      await fetchBalance();
    }

  } catch (error) {

    console.log(
      "Auth error:",
      error
    );

  } finally {

    setLoading(false);
  }
}

loadIdentity();

}, [fetchBalance]);

const handlePayout = async () => {

await fetchBalance();

};

const handleTransfer = async () => {

await fetchBalance();

};

const shortPrincipal =
principal
? principal.slice(0, 5) +
"..." +
principal.slice(-5)
: "";

if (loading) {

return (

  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background:
        "var(--bg-primary)",
    }}
  >

    <motion.div
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
      style={{
        color:
          "var(--text-secondary)",
        fontSize: "14px",
      }}
    >

      Loading DBank...

    </motion.div>

  </div>
);

}

if (!isLoggedIn) {

return <LoginHero />;

}

return (

<div className="dashboard-layout">

  <Sidebar
    activeTab={activeTab}
    setActiveTab={setActiveTab}
    isOpen={sidebarOpen}
    setIsOpen={setSidebarOpen}
  />

  <main className="main-content">

    <div className="topnav">

      <div className="topnav-left">

        <div>

          <h2
            style={{
              fontSize: "20px",
              fontWeight: "700",
              letterSpacing:
                "-0.02em",
            }}
          >

            {activeTab ===
              "dashboard" &&
              "Dashboard"}

            {activeTab ===
              "faucet" &&
              "Faucet"}

            {activeTab ===
              "transfer" &&
              "Transfer"}

            {activeTab ===
              "activity" &&
              "Activity"}

            {activeTab ===
              "settings" &&
              "Settings"}

          </h2>

        </div>

      </div>

      <div className="topnav-right">

        <div className="connection-status">

          <span className="connection-dot" />

          ICP

        </div>

        <div
          className="topnav-principal"
          title={principal}
        >

          <span>🔑</span>

          {shortPrincipal}

        </div>

        <button
          className="glow-button secondary small"
          onClick={logout}
          style={{
            padding: "8px 14px",
          }}
        >

          Logout

        </button>

      </div>

    </div>

    <AnimatePresence mode="wait">

      {activeTab ===
        "dashboard" && (

        <motion.div
          key="dashboard"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
        >

          <WalletCard
            principal={principal}
            balance={balance}
          />

          <div className="cards-grid">

            <DBankFaucet
              onPayout={
                handlePayout
              }
            />

            <DBankTransfer
              onTransfer={
                handleTransfer
              }
            />

          </div>

          <ActivityFeed />

        </motion.div>
      )}

      {activeTab ===
        "faucet" && (

        <motion.div
          key="faucet"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          style={{
            maxWidth: "600px",
          }}
        >

          <WalletCard
            principal={principal}
            balance={balance}
          />

          <DBankFaucet
            onPayout={
              handlePayout
            }
          />

        </motion.div>
      )}

      {activeTab ===
        "transfer" && (

        <motion.div
          key="transfer"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          style={{
            maxWidth: "600px",
          }}
        >

          <WalletCard
            principal={principal}
            balance={balance}
          />

          <DBankTransfer
            onTransfer={
              handleTransfer
            }
          />

        </motion.div>
      )}

      {activeTab ===
        "activity" && (

        <motion.div
          key="activity"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          style={{
            maxWidth: "600px",
          }}
        >

          <ActivityFeed />

        </motion.div>
      )}

      {activeTab ===
        "settings" && (

        <motion.div
          key="settings"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
        >

          <SettingsPage
            principal={principal}
          />

        </motion.div>
      )}

    </AnimatePresence>

  </main>

</div>

);
}

export default App;