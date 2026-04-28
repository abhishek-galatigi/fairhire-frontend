import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function WhatIf() {

  const [bias, setBias] = useState(70);

  const handleChange = () => {
    let base = 70;
    let reduction = 0;

    if (document.getElementById("gender").checked) reduction += 20;
    if (document.getElementById("age").checked) reduction += 15;
    if (document.getElementById("zip").checked) reduction += 10;

    setBias(base - reduction);
  };

  const data = [
    { name: "Before", score: 70 },
    { name: "After", score: bias },
  ];

  return (
    <div className="bg-white/5 p-6 rounded-xl shadow-lg backdrop-blur-lg">

      <h1 className="text-3xl font-bold mb-4">
        🎛️ What-If Simulator
      </h1>

      {/* Toggles */}
      <div className="flex gap-6 mb-6">

        <label className="flex items-center gap-2 cursor-pointer hover:text-sky-400 transition">
          <input type="checkbox" id="gender" onChange={handleChange} />
          🚻 Gender
        </label>

        <label className="flex items-center gap-2 cursor-pointer hover:text-sky-400 transition">
          <input type="checkbox" id="age" onChange={handleChange} />
          ⏳ Age
        </label>

        <label className="flex items-center gap-2 cursor-pointer hover:text-sky-400 transition">
          <input type="checkbox" id="zip" onChange={handleChange} />
          📍 Zip Code
        </label>

      </div>

      {/* Result */}
      <h2 className="text-2xl text-sky-400 font-bold">
        New Bias Score: {bias}
      </h2>

      <p className="text-green-400 mt-2">
        Bias Reduced: {((70 - bias) / 70 * 100).toFixed(1)}%
      </p>

      {/* Chart */}
      <div className="mt-6">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
        <p className="mt-4 text-gray-300">
  Removing selected features reduces bias by eliminating proxy correlations.
</p>
      </div>

    </div>
  );
}