"use client";

export default function NFTCard({ asset, metadata, onBurn, onShare }: any) {
  return (
    <div className="bg-white p-4 rounded-xl shadow w-full max-w-sm">

      {metadata?.image && (
        <div className="w-full h-48 mt-3 rounded overflow-hidden bg-gray-100">
          <img
            src={metadata.image.replace(
              "ipfs://",
              "https://ipfs.io/ipfs/"
            )}
            className="w-full h-full object-cover"
            alt="NFT"
          />
        </div>
      )}

      <p className="font-bold text-lg truncate mt-4">
        Name: {metadata?.name || "Unknown"}
      </p>

      <p className="text-sm mt-3 text-gray-600 line-clamp-2">
        Description: {metadata?.description || "No description"}
      </p>


       <div className="flex gap-3 mt-4">
        <button
          onClick={() => onBurn(metadata?.name)}
          className="bg-red-500 hover:bg-red-600 text-white w-full mt-4 py-2 rounded"
        >
          Burn
        </button>

        <button
          onClick={() => onShare(asset)}
          className="bg-blue-500 hover:bg-blue-600 text-white w-full mt-4 py-2 rounded"
        >
          Share
        </button>
      </div>
    </div>
  );
}