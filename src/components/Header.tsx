"use client";

import WalletActions from "./WalletActions";

export default function Header() {
  return (
    <div className="bg-white shadow-md rounded-2xl px-6 py-4 mb-6 relative">
      <div className="text-center flex flex-col items-center gap-2">

        <img
            src="/cardano.png"
            alt="Cardano"
            className="w-10 h-10"
          />

        <div className="flex items-center gap-2 justify-center">

          <h1 className="text-xl font-bold text-gray-800">
            Cardano NFT Minting & Burning
          </h1>
        </div>

        <p className="text-sm text-gray-500">
          Create, manage and burn your NFTs on Cardano
        </p>
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2">
        <WalletActions />
      </div>
    </div>
  );
}