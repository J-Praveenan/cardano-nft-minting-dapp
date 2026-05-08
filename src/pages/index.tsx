import { useState, useEffect } from "react";
import { useWallet, useAssets, CardanoWallet } from "@meshsdk/react";
import MintModal from "@/components/MintModal";
import NFTGrid from "@/components/NFTGrid";
import Header from "@/components/Header";
import WalletInfo from "@/components/WalletInfo";
import BalanceCard from "@/components/BalanceCard";
import TransferModal from "@/components/TransferModal";
import { BlockfrostProvider, MeshTxBuilder } from "@meshsdk/core";

export default function Home() {
  const { wallet, connected } = useWallet();
  const assets = useAssets();

  const [showMint, setShowMint] = useState(false);
  const [metadataMap, setMetadataMap] = useState<any>({});
  const [tokenName, setTokenName] = useState("");
  const [description, setDescription] = useState("");
  const [mediaType, setMediaType] = useState("image/png");
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  const handleMint = async () => {
    if (!wallet || !file || !tokenName) return;

    try {
      setLoading(true);

      // 🔹 Upload to IPFS
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
          },
          body: formData,
        }
      );

      const data = await res.json();
      const imageIPFS = `ipfs://${data.IpfsHash}`;

      // 🔹 Blockchain mint logic
      const utxos = await wallet.getUtxos();
      const changeAddress = await wallet.getChangeAddress();

      const { ForgeScript, resolveScriptHash, stringToHex, MeshTxBuilder } =
        await import("@meshsdk/core");

      const forgingScript = ForgeScript.withOneSignature(changeAddress);
      const policyId = resolveScriptHash(forgingScript);
      const tokenNameHex = stringToHex(tokenName);

      const txBuilder = new MeshTxBuilder({
        fetcher: new (await import("@meshsdk/core")).BlockfrostProvider(
          process.env.NEXT_PUBLIC_BLOCKFROST!
        ),
      });

      const unsignedTx = await txBuilder
        .mint("1", policyId, tokenNameHex)
        .mintingScript(forgingScript)
        .metadataValue(721, {
          [policyId]: {
            [tokenName]: {
              name: tokenName,
              image: imageIPFS,
              mediaType: mediaType,
              description: description,
            },
          },
        })
        .changeAddress(changeAddress)
        .selectUtxosFrom(utxos)
        .complete();

      const signedTx = await wallet.signTx(unsignedTx);
      const txHash = await wallet.submitTx(signedTx);

      alert("NFT Minted 🚀");
      console.log(txHash);

      setShowMint(false); // close modal
    } catch (err) {
      console.error(err);
      alert("Mint failed");
    } finally {
      setLoading(false);
    }
  };


  const handleBurn = async (assetName: string) => {
    if (!wallet) return;

    try {
      setLoading(true);

      const utxos = await wallet.getUtxos();
      const changeAddress = await wallet.getChangeAddress();

      const { ForgeScript, resolveScriptHash, stringToHex, MeshTxBuilder } =
        await import("@meshsdk/core");

      const forgingScript = ForgeScript.withOneSignature(changeAddress);
      const policyId = resolveScriptHash(forgingScript);
      const tokenHex = stringToHex(assetName);

      const txBuilder = new MeshTxBuilder({
        fetcher: new (await import("@meshsdk/core")).BlockfrostProvider(
          process.env.NEXT_PUBLIC_BLOCKFROST!
        ),
      });

      const unsignedTx = await txBuilder
        .mint("-1", policyId, tokenHex)
        .mintingScript(forgingScript)
        .changeAddress(changeAddress)
        .selectUtxosFrom(utxos)
        .complete();

      const signedTx = await wallet.signTx(unsignedTx);
      const txHash = await wallet.submitTx(signedTx);

      alert("NFT Burned 🔥");
      console.log(txHash);
    } catch (err) {
      console.error(err);
      alert("Burn failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (receiver: string) => {
    try {
      if (!wallet || !selectedAsset) return;

      const provider = new BlockfrostProvider(process.env.NEXT_PUBLIC_BLOCKFROST!);

      const txBuilder = new MeshTxBuilder({
        fetcher: provider,
        verbose: true,
      });

      const changeAddress =
        await wallet.getChangeAddress();

      const utxos = await wallet.getUtxos();

      const txHex = await txBuilder
        .txOut(receiver, [
          {
            unit: selectedAsset.unit,
            quantity: "1",
          },
        ])

        .changeAddress(changeAddress)

        .selectUtxosFrom(utxos)

        .complete();

      const signedTx =
        await wallet.signTx(txHex);

      const txHash =
        await wallet.submitTx(signedTx);

      alert("NFT transferred successfully!");

      console.log(txHash);
      setShowTransfer(false);


    } catch (error) {
      console.log(error);
      alert("Transfer failed");
    }
  };
  
  // Fetch metadata
  useEffect(() => {
    const fetchData = async () => {
      const result: any = {};

      for (const asset of assets ?? []) {
        const res = await fetch(
          `https://cardano-preprod.blockfrost.io/api/v0/assets/${asset.unit}`,
          {
            headers: {
              project_id: process.env.NEXT_PUBLIC_BLOCKFROST!,
            },
          }
        );
        const data = await res.json();
        result[asset.unit] = data.onchain_metadata;
      }

      setMetadataMap(result);
    };

    if (assets) fetchData();
  }, [assets]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
       
          <Header />

          {connected && (

            <>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <WalletInfo />
              <BalanceCard />
            </div>
          

          <div className="text-right mb-4">
            <button
              onClick={() => setShowMint(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              + Mint NFT
            </button>
          </div>

          
            <NFTGrid
              assets={assets}
              metadataMap={metadataMap}
              onBurn={handleBurn}
              onShare={(asset: any) => {
                setSelectedAsset(asset);
                setShowTransfer(true);
              }}
            />

            <TransferModal
              show={showTransfer}
              asset={selectedAsset}
              onClose={() => setShowTransfer(false)}
              onTransfer={handleTransfer}
            />
     
      


      <MintModal
        show={showMint}
        setShow={setShowMint}
        tokenName={tokenName}
        setTokenName={setTokenName}
        description={description}
        setDescription={setDescription}
        mediaType={mediaType}
        setMediaType={setMediaType}
        setFile={setFile}
        handleMint={handleMint}   
        loading={loading}  
      />

      </>

      )}

      {!connected && (
        <div className="flex flex-col items-center justify-center mt-20">
          <p className="text-gray-500 mt-4">Connect your wallet to start minting & burning NFTs</p>
        </div>
      )}
    </div>
  );
}
