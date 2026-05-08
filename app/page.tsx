'use client'

import {
  doABI,
  doAddress,
 
} from "@/do";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Head from "next/head";
import { useEffect, useState } from "react";
import { formatEther } from "viem/utils";
import { useAccount, useBalance, useContractRead } from "wagmi";
import { readContract, waitForTransaction, writeContract } from "wagmi/actions";
import { getConfig } from "wagmi";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});



export default function Home(): JSX.Element | null {
  const { address, isConnected } = useAccount();

  const [isMounted, setIsMounted] = useState<boolean>(false);
  
  const [names, setNames] = useState<string>("");

  names = useContractRead({
    abi: doABI,
    address: doAddress,
    functionName: "getName",
  });

  console.log(names);

 

  async function setNamesArray (): Promise<Proposal | undefined> {
    try {
      console.log("tching proposal with id:", id);
     
      
  

      return {};
     }  catch (error) {
      console.error(error);
      window.alert(error);
    }
  }

  
   

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  if (!isConnected)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ConnectButton />
      </div>
    );

   return (
    <div className={inter.className}>
      </div>
     )
     
     }
    