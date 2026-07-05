# DBank on the Internet Computer

A polished decentralized banking prototype built on the Internet Computer Protocol (ICP). This project combines a Motoko smart contract with a lightweight frontend interface to demonstrate canister-backed state management, secure token transfers, and direct frontend-to-canister communication without a traditional backend server.

![Motoko](https://img.shields.io/badge/Motoko-5.0-blue)
![ICP](https://img.shields.io/badge/Internet%20Computer-Protocol-29abe2)
![DFX](https://img.shields.io/badge/DFX-SDK-ff6b6b)
![React](https://img.shields.io/badge/React-17-61dafb)

## Overview

This repository showcases a simple decentralized banking experience where user balances and account-related logic are managed inside a Motoko canister. The frontend provides an accessible interface for interacting with the canister directly, making it a strong example of how decentralized applications can be built on ICP.

## Tech Stack

- Motoko
- Internet Computer Protocol (ICP)
- DFX SDK
- JavaScript
- HTML
- CSS
- Node.js
- Internet Identity

## Features

- Secure authentication flow through Internet Identity
- Persistent balance management stored inside the Motoko canister
- Faucet-style token claim flow for testing and demo purposes
- Direct token transfers between principals
- Local deployment and development workflow using DFX
- Frontend interaction with blockchain-backed canister logic

## Architecture

```text
React Frontend (HTML/CSS/JavaScript)
        ↓
DFX-generated declarations
        ↓
Motoko smart contract
        ↓
Internet Computer canister
```

This project does not rely on a traditional backend server such as Node.js or Express. Instead, the application logic and persistent state live inside the canister on the Internet Computer.

## Project Structure

- src/token/main.mo — Motoko canister logic and public methods
- src/token_assets/src — frontend UI and React components
- src/declarations — generated declarations for interacting with the backend canister
- dfx.json — canister configuration for local and network deployment
- package.json — frontend dependencies and development scripts

## Installation

Make sure you have Node.js and the DFX SDK installed before getting started.

1. Clone the repository.
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the local Internet Computer replica:
   ```bash
   dfx start --background
   ```
4. Deploy the canisters locally:
   ```bash
   dfx deploy
   ```

## Running Locally

Once the canisters are deployed, start the frontend development server:

```bash
npm start
```

Then open the local frontend URL provided by the development server in your browser.

## Screenshots

<img width="1896" height="1027" alt="image" src="https://github.com/user-attachments/assets/67c906e6-399b-4a62-bc20-65381cc75f86" />
<img width="1913" height="1037" alt="image" src="https://github.com/user-attachments/assets/bc59960e-970e-438c-a365-990aff6e2787" />
<img width="1908" height="1035" alt="image" src="https://github.com/user-attachments/assets/0c6155fb-25a3-4d05-8f8c-db3ce1469cf4" />
<img width="1887" height="1017" alt="image" src="https://github.com/user-attachments/assets/bd5998bf-f5ca-4e17-b26a-3638a38109a1" />
<img width="1897" height="1026" alt="image" src="https://github.com/user-attachments/assets/1850bb02-0a66-46a7-b468-a19b8703a10d" />



## Demo

🎥 Demo Video



https://github.com/user-attachments/assets/8fd58f12-1704-41cc-bbe9-bed0cbf69d11





## Learning Objectives

This project demonstrates:

- Decentralized application development on ICP
- Smart contract development using Motoko
- Canister deployment and local development with DFX
- Persistent blockchain-backed storage
- Frontend-to-canister communication in a real web application

## Future Improvements

- Improved Internet Identity authentication experience
- Transaction history and activity tracking
- Better UI/UX and responsive design
- Multi-user support and richer account management
- Deployment to the ICP mainnet
