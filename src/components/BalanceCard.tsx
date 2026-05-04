"use client";

import { useLovelace, useWallet } from "@meshsdk/react";

export default function BalanceCard() {
  const lovelace = useLovelace();
  const { connected } = useWallet();

  if (!connected) return null;

  const ada = lovelace
    ? (parseInt(lovelace) / 1_000_000).toFixed(2)
    : "0";

  return (
    <div className="bg-white p-4 rounded-xl shadow text-center">

      <p className="text-xl text-gray-500 pd-4">Balance</p>
      <p className="text-2xl font-bold text-green-600">
        {ada} ADA
      </p>

    </div>
  );
}