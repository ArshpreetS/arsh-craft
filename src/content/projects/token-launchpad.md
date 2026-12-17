---
title: Token Launchpad
summary: Create a new Solana token and mint it in seconds, straight from your wallet.
status: Prototype
stack:
  - { label: React, icon: siReact }
  - { label: Solana, icon: siSolana }
  - { label: Zustand }
  - { label: Vite, icon: siVite }
cover: ../../assets/projects/token-launchpad.png
coverAlt: Token Launchpad with forms to create a token and mint coins to an address
repo: https://github.com/ArshpreetS/Solana-Token-launchpad
date: 2025-11-04
---

A small dApp for creating SPL tokens on Solana. Connect a wallet, give the token a name, symbol and decimals, then mint coins to any account address.

## Built with

- `@solana/web3.js` and `@solana/spl-token` for token creation and minting
- `@solana/spl-token-metadata` for on-chain metadata
- Solana wallet adapter for connecting wallets
- React with Zustand for state

## Next up

- Improve the UI
- Create liquidity pools through the Raydium APIs
- Options to edit token authorities
- Editable token metadata (the icon is currently hardcoded)
