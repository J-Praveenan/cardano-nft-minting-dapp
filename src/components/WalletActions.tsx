"use client";

import { useWallet, CardanoWallet } from "@meshsdk/react";

export default function WalletActions() {
  const { connected, disconnect } = useWallet();

  if (!connected) {
    return <CardanoWallet isDark={true} persist={true} />;
  }

  return (
    <button
      onClick={disconnect}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
    >
      Disconnect
    </button>
  );
}