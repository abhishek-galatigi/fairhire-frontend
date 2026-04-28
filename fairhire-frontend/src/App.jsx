import { useState } from "react";
import Sidebar from "./components/sidebar";
import BiasChain from "./components/biaschain";
import WhatIf from "./components/whatif";
import BiasLens from "./components/biaslens";

function App() {
  <h1 className="text-5xl text-red-500">TAILWIND TEST</h1>

  const [page, setPage] = useState("biaschain");
  const [demo, setDemo] = useState(false);

  return (
    <div className="flex h-screen bg-gradient-to-r from-slate-900 to-slate-800 text-white">

      <Sidebar setPage={setPage} setDemo={setDemo} />

      <div className="flex-1 p-6">
        <button
  onClick={() => setDemo(true)}
  className="bg-green-400 text-black px-3 py-1 rounded mb-3"
>
  🎬 Demo Mode
</button>
      
    {page === "biaschain" && <BiasChain />}
    {page === "whatif" && <WhatIf />}
    {page === "biaslens" && <BiasLens />}
  
      </div>

    </div>
  );
}

export default App;