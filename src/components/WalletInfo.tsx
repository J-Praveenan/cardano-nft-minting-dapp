"use client";

import { useWallet, useAddress } from "@meshsdk/react";

export default function WalletInfo() {
  const { connected, name } = useWallet();
  const address = useAddress();

  if (!connected) return null;

  return (
    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

      <div>
        <p className="text-xl text-gray-500 font-bold">Wallet</p>
        <p className="font-semibold">{name}</p>
      </div>

      <div className="text-right">
        <p className="text-xl text-gray-500">Address</p>
        <p className="text-xs text-gray-600">
          {address?.slice(0, 12)}...{address?.slice(-6)}
        </p>
      </div>
    </div>
  );
}