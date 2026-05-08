"use client";

import { useState } from "react";

export default function TransferModal({
  show,
  onClose,
  onTransfer,
  asset,
}: any) {
  const [receiver, setReceiver] = useState("");

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl">

        <h2 className="text-2xl font-bold mb-4">
          Share NFT
        </h2>

        <p className="text-sm text-gray-500 mb-2">
          Enter receiver wallet address
        </p>

        <textarea
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          className="w-full border p-3 rounded-lg text-sm"
          rows={4}
          placeholder="addr_test1..."
        />

        <div className="flex gap-3 mt-5">

          <button
            onClick={onClose}
            className="w-full bg-gray-200 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={() => onTransfer(receiver)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
          >
            Send NFT
          </button>

        </div>
      </div>
    </div>
  );
}