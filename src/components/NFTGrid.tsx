import NFTCard from "./NFTCard";

export default function NFTGrid({ assets, metadataMap, onBurn, onShare }: any) {
  return (
    <div className="grid grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-6">
      {assets?.map((asset: any, i: number) => (
        <NFTCard
          key={i}
          asset={asset}
          metadata={metadataMap[asset.unit]}
          onBurn={onBurn}
          onShare={onShare}
        />
      ))}
    </div>
  );
}