# 🤝 MultiversX Token Escrow DApp

![MultiversX](https://img.shields.io/badge/MultiversX-Black?style=for-the-badge&logo=multiversx&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-Black?style=for-the-badge&logo=rust&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)

> A trustless, peer-to-peer token exchange platform built on the MultiversX blockchain.

**Short description (e.g. GitHub “About”):** MultiversX devnet escrow DApp — Rust `multiversx-sc` contract plus React/Vite frontend with `@multiversx/sdk-dapp` (xPortal, DeFi Wallet, Web Wallet), offer creation, and ESDT balances.

![App Screenshot Placeholder](https://via.placeholder.com/1000x500.png?text=DApp+Screenshot+Here)

## 📖 Project Overview

The **MultiversX Token Escrow DApp** facilitates secure, trustless P2P token exchanges. It allows users to create an "offer" by locking a specific amount of an ESDT token into a smart contract and requesting a specific amount of another ESDT token in return from a designated receiver. The smart contract acts as an impartial escrow agent, ensuring that the swap only occurs when the exact conditions are met, eliminating counterparty risk.

## ✨ Key Features

- **🛡️ Secure Escrow Logic**: Fully decentralized token locking and swapping mechanism driven by a Rust smart contract.
- **🔌 Multi-Wallet Integration**: Seamless connection support for **xPortal App**, **DeFi Wallet Extension**, and **Web Wallet** via `@multiversx/sdk-dapp`.
- **⚡ Real-Time Notifications**: Instant transaction status tracking and toast notifications directly in the UI.
- **💎 Premium UI/UX**: A modern, glassmorphism-inspired design with dynamic responsiveness.

## 🏗️ Architecture

The project is divided into two main components:

1.  **Smart Contract (Rust)**: Built using the `multiversx-sc` framework. It handles the core logic for safely depositing tokens, verifying the correct requested tokens are sent by the correct receiver, executing the atomic swap, and allowing the creator to cancel pending offers.
2.  **Frontend (React/Vite)**: A blazing-fast single-page application built with React, TypeScript, and Vite. It utilizes `@multiversx/sdk-dapp` to handle wallet connections, transaction signing, and blockchain queries.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

-   **[Node.js](https://nodejs.org/en/)** (v18 or higher)
-   **[Rust Toolchain](https://rustup.rs/)** (for compiling the contract)
-   **[mxpy](https://docs.multiversx.com/sdk-and-tools/sdk-py/installing-mxpy/)** (MultiversX Python SDK/CLI)

## 🚀 Installation & Deployment

### 1. Smart Contract Deployment

```bash
# Clone the repository
git clone https://github.com/yourusername/multiversx-escrow-dapp.git
cd multiversx-escrow-dapp

# Build the smart contract
mxpy contract build

# Deploy to Devnet (Make sure your wallet PEM is configured)
mxpy contract deploy --bytecode output/token-escrow.wasm \
  --recall-nonce --pem="~/my-wallet.pem" \
  --gas-limit=20000000 --send --proxy="https://devnet-gateway.multiversx.com" \
  --chain="D"
```

### 2. Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install @multiversx/sdk-dapp axios react-router-dom

# (Optional) Update the CONTRACT_ADDRESS in src/components/CreateOffer.tsx
# to match your newly deployed contract address.

# Start the development server
npm run dev
```

## ⚙️ Smart Contract Endpoints

| Endpoint | Payable | Description | Arguments |
| :--- | :---: | :--- | :--- |
| `createOffer` | Yes (ESDT) | Creates a new escrow offer by locking the sent ESDT tokens. | `receiver: Address`<br>`requested_token: TokenIdentifier`<br>`requested_amount: BigUint` |
| `acceptOffer` | Yes (ESDT) | Accepts a specific offer. Swaps tokens if the exact requested tokens are sent by the correct receiver. | `offer_id: u64` |
| `cancelOffer` | No | Cancels an unaccepted offer and refunds the locked tokens to the creator. | `offer_id: u64` |

*Additionally, the contract includes `getOffer` and `getUserOffers` view functions for fetching state.*

## 🌐 Testnet Deployment

The latest version of the smart contract is deployed on the MultiversX Devnet.

-   **Contract Address**: `erd1qqqqqqqqqqqqqpgqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqllq24z` *(Placeholder)*
-   **Explorer Link**: [View on Devnet Explorer](https://devnet-explorer.multiversx.com/accounts/erd1qqqqqqqqqqqqqpgqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqllq24z) *(Placeholder)*

## 🔮 Future Roadmap

-   [ ] **Multi-asset Escrow**: Allow swapping multiple different tokens in a single transaction.
-   [ ] **Time-lock Features**: Automatically expire offers after a set block number or timestamp.
-   [ ] **Partial Fills**: Enable receivers to accept a fraction of the requested offer.
-   [ ] **Mainnet Launch**: Full audit and deployment to the MultiversX Mainnet.

---
*Built with ❤️ for the MultiversX Ecosystem.*