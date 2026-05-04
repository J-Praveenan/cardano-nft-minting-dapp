# 🚀 Cardano NFT Minting & Burning DApp

A modern decentralized application (DApp) for minting and burning NFTs on the Cardano blockchain.  
Built using **Next.js, MeshJS, Blockfrost, and Pinata (IPFS)**, this project enables seamless NFT creation and asset management.

---

## ✨ Features

- 🔗 Connect Cardano wallets (Lace, Nami, Eternl)
- 🪙 Mint custom NFTs with metadata
- 🔥 Burn NFTs securely
- 💼 View wallet balance and assets
- 🖼 Upload NFT images via **Pinata (IPFS)**
- ⚡ Fast and user-friendly UI

---

## 🛠 Tech Stack

- **Frontend:** Next.js + TypeScript + Tailwind CSS  
- **Blockchain:** Cardano  
- **SDK:** MeshJS  
- **API Provider:** Blockfrost  
- **Storage:** Pinata (IPFS)  
- **Wallet Integration:** @meshsdk/react  

---

## 📦 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/J-Praveenan/cardano-nft-minting-dapp.git
cd cardano-nft-minting-dapp

```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Add environment variables
Create a .env.local file and add:
```bash
NEXT_PUBLIC_BLOCKFROST=your_blockfrost_project_id
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt
```
🔑 How to get Pinata JWT
1. Go to 👉 https://app.pinata.cloud
2. Sign up / Login
3. Navigate to API Keys
4. Create a new key
5. Copy the JWT token

### 4️⃣ Run the project
```bash
npm run dev
```
🌐 Local Development

Open in browser:

👉 http://localhost:3000

---
# 📸 NFT Metadata Fields
1. Token Name
2. Description
3. Media Type (image/png, image/jpeg)
4. Image (uploaded to IPFS via Pinata)
---
# 🚀 Future Improvements
1. NFT preview before minting
2. Transaction history
3. Advanced metadata support
4. Multi-file uploads


