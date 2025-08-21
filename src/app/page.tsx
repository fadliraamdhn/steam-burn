"use client"

import { useState } from "react";
import SteamInput from "@/components/SteamInput";
import SteamRoast from "@/components/SteamRoastDemo";
import Quote from "@/components/Quotes";
import type { SteamRoastParts } from "@/type/roastProps";
import Navbar from "@/components/Navbar";
import { Github } from "lucide-react";

export default function Home() {
  const [roastData, setRoastData] = useState<SteamRoastParts | null>(null);
  
  return (
    <>
      <div className="fixed top-4 right-4 z-50">
        <Navbar/>
      </div>
      <main className="flex flex-col items-center justify-center min-h-screen text-center px-4 lg:px-12 py-12">
        <h1 className="relative font-poppins text-6xl lg:text-7xl font-extrabold mb-4 tracking-wide 
            bg-gradient-to-r from-black via-orange-300 to-red-500 
            bg-clip-text text-transparent animate-gradient-x"
        >
          Steam Burn
        </h1>
        <Quote/>
        <div className="mt-6">
          <SteamInput onRoast={setRoastData}/>
        </div>
          {roastData && <SteamRoast data={roastData} />}
      </main>
    </>
  );
}
