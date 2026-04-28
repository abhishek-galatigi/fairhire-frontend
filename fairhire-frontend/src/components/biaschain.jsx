import { useState,useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function BiasChain({ demo })  {

  const [scores, setScores] = useState([]);
  
  

  const analyze = () => {
    setScores([
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
    ]);
  };
useEffect(() => {
  if (demo) {
    analyze();
  }
}, [demo]);
  const getColor = (score) => {
    if (score < 40) return "bg-green-500/30";
    if (score < 70) return "bg-yellow-400/30";
    return "bg-red-500/30";
  };

  return (
    <div className="bg-white/5 p-6 rounded-xl shadow-lg backdrop-blur-lg">
      <h1 className="text-3xl font-bold mb-4">BiasChain Analysis</h1>

      <button
        onClick={analyze}
        className="bg-sky-400 hover:bg-sky-300 text-black px-4 py-2 rounded-lg transition"
      >
        Analyze
      </button>

      <div className="flex gap-4 mt-6">

        {scores.map((score, index) => (
          <div
            key={index}
            className={`p-5 rounded-xl text-white backdrop-blur-lg border border-white/10 shadow-lg ${getColor(score)}`}
          >
            <h3>Stage {index + 1}</h3>
            <p>Score: {score}</p>
          </div>
        ))}
        <ResponsiveContainer width="100%" height={300}>
  <BarChart
    data={scores.map((s, i) => ({
      name: `Stage ${i + 1}`,
      score: s,
    }))}
  >
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="score" fill="#38bdf8" />
  </BarChart>
</ResponsiveContainer>
<div className="mt-6 bg-white/5 p-4 rounded-xl">
  <h3 className="text-lg font-bold text-sky-400 mb-2">
    🧠 AI Explanation
  </h3>

  <p>
    Bias detected due to imbalance in gender distribution and proxy variables like zip code.
    Model shows higher preference toward certain groups.
  </p>
</div>

      </div>
    </div>
  );
}