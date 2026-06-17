import React, { useState } from "react";

import { motion } from "framer-motion";

import { token } from "../../../declarations/token";

function DBankFaucet({ onPayout }) {

  const [isDisabled, setDisabled] =
    useState(false);

  const [buttonText, setText] =
    useState("Claim 10,000 DBK");

  const [status, setStatus] =
    useState(null);

  async function handleClick() {

    setDisabled(true);

    setText("Claiming...");

    setStatus(null);

    try {

      const result =
        await token.payOut();

      setText(result);

      if (result === "Success") {

        setStatus("success");

        if (onPayout) {
          onPayout();
        }

      } else {

        setStatus("error");
      }

      setTimeout(() => {

        setText(
          "Claim 10,000 DBK"
        );

        setDisabled(false);

      }, 3000);

    } catch (error) {

      console.log(error);

      setStatus("error");

      setText("Claim Failed");

      setDisabled(false);
    }
  }

  return (

    <motion.div
      className="glass-card section-card"
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
    >

      <div className="section-card-header">

        <h3 className="section-card-title">

          <span className="neon-text">
            ⛁
          </span>

          {" "}DBank Faucet

        </h3>

      </div>

      <p className="faucet-description">
        Claim free DBK tokens.
      </p>

      <div className="faucet-amount">

        <span className="neon-text">
          10,000 DBK
        </span>

      </div>

      <button
        className="glow-button"
        onClick={handleClick}
        disabled={isDisabled}
        style={{
          width: "100%",
        }}
      >

        {buttonText}

      </button>

      {status === "success" && (

        <div
          className="transfer-status success"
          style={{
            marginTop: "16px",
          }}
        >

          Tokens claimed successfully.

        </div>
      )}

      {status === "error" && (

        <div
          className="transfer-status error"
          style={{
            marginTop: "16px",
          }}
        >

          Transaction failed.

        </div>
      )}

    </motion.div>
  );
}

export default DBankFaucet;