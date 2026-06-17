import React, { useState } from "react";

import { motion } from "framer-motion";

import { token } from "../../../declarations/token";

import { Principal } from "@dfinity/principal";

function DBankTransfer({ onTransfer }) {

  const [recipientId, setId] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [status, setStatus] =
    useState(null);

  const [statusMessage, setStatusMessage] =
    useState("");

  const [isProcessing, setProcessing] =
    useState(false);

  async function handleClick() {

    if (!recipientId || !amount) {

      setStatus("error");

      setStatusMessage(
        "Fill all fields."
      );

      return;
    }

    setProcessing(true);

    try {

      const recipient =
        Principal.fromText(
          recipientId
        );

      const result =
        await token.transfer(
          recipient,
          Number(amount)
        );

      if (result === "Success") {

        setStatus("success");

        setStatusMessage(
          "Transfer successful."
        );

        if (onTransfer) {
          onTransfer();
        }

        setId("");

        setAmount("");

      } else {

        setStatus("error");

        setStatusMessage(result);
      }

    } catch (error) {

      console.log(error);

      setStatus("error");

      setStatusMessage(
        "Transfer failed."
      );

    } finally {

      setProcessing(false);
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
            ⇄
          </span>

          {" "}Transfer DBK

        </h3>

      </div>

      <div className="transfer-form">

        <input
          className="glass-input"
          type="text"
          placeholder="Recipient Principal"
          value={recipientId}
          onChange={(e) =>
            setId(e.target.value)
          }
        />

        <input
          className="glass-input"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button
          className="glow-button"
          onClick={handleClick}
          disabled={isProcessing}
        >

          {isProcessing
            ? "Processing..."
            : "Send DBK"}

        </button>

        {status && (

          <div
            className={`transfer-status ${status}`}
          >

            {statusMessage}

          </div>
        )}

      </div>

    </motion.div>
  );
}

export default DBankTransfer;