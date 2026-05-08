'use client'

import { doABI, doAddress } from "@/constants/do";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useEffect, useState } from "react";
import { useAccount, useContractRead } from "wagmi";
import { writeContract, waitForTransaction } from "wagmi/actions";
import { Inter } from "next/font/google";
import { useConfig } from "wagmi";
import { waitForTransactionReceipt } from "wagmi/actions";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function Home(): JSX.Element | null {
  const { address, isConnected } = useAccount();
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>("");
  const [blessingInput, setBlessingInput] = useState<string>("");
  const [index, setIndex] = useState<number>(0);

  const Config = useConfig()
  // ✅ READ — useContractRead (hook, runs automatically)
  // getName takes a uint8 index argument
  const { data: nameAtIndex, isLoading: nameLoading, refetch: refetchName } = useContractRead({
    abi: doABI,
    address: doAddress,
    functionName: "getName",
    args: [index],          // uint8 index — must be passed as args array
    enabled: true,          // set to false to disable auto-fetch
  });

  // ✅ READ — getBlessings (no args)
  const { data: blessings, refetch: refetchBlessings } = useContractRead({
    abi: doABI,
    address: doAddress,
    functionName: "getBlessings",
  });

  // ✅ READ — getRandomly (no args)
  const { data: randomPair } = useContractRead({
    abi: doABI,
    address: doAddress,
    functionName: "getRandomly",
  });

  console.log("nameAtIndex:", nameAtIndex);      // string
  console.log("blessings:", blessings);          // string[]
  console.log("randomPair:", randomPair);        // [string, string]

  // ✅ WRITE — setNamesArray
  async function handleSetName(): Promise<void> {
    try {
      const  hash  = await writeContract(Config, {
        abi: doABI,
        address: doAddress,
        functionName: "setNamesArray",
        args: [nameInput],   // string memory name
      });

      console.log("tx hash:", hash);
      await waitForTransactionReceipt(Config, { hash });
      console.log("setNamesArray confirmed!");
     alert('done')
      refetchName();         // optionally refresh read after write
    } catch (error) {
      console.error(error);
      window.alert(error);
    }
  }

  // ✅ WRITE — sendIntoBlessings
  async function handleSendBlessing(): Promise<void> {
    try {
      const  hash  = await writeContract(Config, {
        abi: doABI,
        address: doAddress,
        functionName: "sendIntoBlessings",
        args: [blessingInput],  // string memory blessing
      });

      await waitForTransactionReceipt(Config, { hash });
      console.log("sendIntoBlessings confirmed!");
      alert('done')
      refetchBlessings();
    } catch (error) {
      console.error(error);
      window.alert(error);
    }
  }

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // AFTER
if (!isConnected)
  return (
    <div className="flex justify-center items-center min-h-screen">
      <ConnectButton.Custom>
        {({ openConnectModal, isConnecting, mounted }) => (
          <button
            onClick={openConnectModal}
            disabled={isConnecting || !mounted}
            style={{
              background: "#000",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {isConnecting ? "Connecting..." : "Connect Wallet"}
          </button>
        )}
      </ConnectButton.Custom>
    </div>
  );

  return (
    <div className={inter.className}>
       <ConnectButton.Custom>
      {({ account, chain, openAccountModal, openChainModal, mounted }) => {
        if (!mounted || !account || !chain) return null;
        return (
          <div style={{ display: "flex", gap: "10px", padding: "16px" }}>
            <button
              onClick={openChainModal}
              style={{
                background: "#f0f0f0",
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "8px 14px",
                cursor: "pointer",
              }}
            >
              {chain.name}
            </button>

            <button
              onClick={openAccountModal}
              style={{
                background: "#000",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "8px 14px",
                cursor: "pointer",
              }}
            >
              {account.displayName} · {account.displayBalance}
            </button>
          </div>
        );
      }}
    </ConnectButton.Custom>

      {/* Read result */}
      <p>Name at index {index}: {nameLoading ? "loading..." : (nameAtIndex as string) ?? "none"}</p>
      <p>Random pair: {randomPair ? `${(randomPair as string[])[0]} / ${(randomPair as string[])[1]}` : "—"}</p>

      {/* Write: set name */}
      <input value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Enter name" />
      <button onClick={handleSetName}>Set Name</button>

      {/* Write: send blessing */}
      <input value={blessingInput} onChange={e => setBlessingInput(e.target.value)} placeholder="Enter blessing" />
      <button onClick={handleSendBlessing}>Send Blessing</button>
     <p>{`${nameAtIndex as string} is ${blessings}`} </p>
    </div>
  );
}