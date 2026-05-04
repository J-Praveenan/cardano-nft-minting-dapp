"use client";

import { useState, useEffect } from "react";

export default function MintModal({
  show,
  setShow,
  tokenName,
  setTokenName,
  description,
  setDescription,
  mediaType,
  setMediaType,
  setFile,
  handleMint,
  loading,
}: any) {

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [setShow]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={() => setShow(false)} 
    >
      <div
        className="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl"
        onClick={(e) => e.stopPropagation()} 
      >
       
        <h2 className="text-2xl font-bold mb-5 text-gray-800">
          Mint NFT
        </h2>

        
        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">
            Token Name
          </label>
          <input
            placeholder="My NFT"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={tokenName}
            onChange={(e) => setTokenName(e.target.value)}
          />
        </div>

        
        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            placeholder="Describe your NFT..."
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        
        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">
            Media Type
          </label>
          <select
            className="w-full p-2 border rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
          >
            <option value="image/png">image/png</option>
            <option value="image/jpeg">image/jpeg</option>
          </select>
        </div>

        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/png, image/jpeg"
            className="w-full text-sm"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </div>

     
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setShow(false)}
            className="px-4 py-2 rounded text-white bg-red-600 hover:bg-red-700 cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleMint}
            disabled={loading || !tokenName}
            className={`px-4 py-2 rounded text-white ${
              loading
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
            }`}
          >
            {loading ? "Minting..." : "Mint NFT"}
          </button>
        </div>
      </div>
    </div>
  );
}