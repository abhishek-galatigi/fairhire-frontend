import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function BiasLens() {

  const [score, setScore] = useState(100);
  const [feed, setFeed] = useState([]);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    if (!running) return;

    const interval = setInterval(() => {

      let change = Math.random() * 5;
      setScore(prev => Math.max(prev - change, 0));

      const gender = Math.random() > 0.5 ? "Male" : "Female";
      const decision = Math.random() > 0.5 ? "Hired" : "Rejected";

      setFeed(prev => [
        `${gender} candidate → ${decision}`,
        ...prev
      ]);

    }, 2000);

    return () => clearInterval(interval);

  }, [running]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">BiasLens Monitor</h1>

      <h2 className="text-3xl font-bold text-sky-400 mb-3">
  Fairness Score: {Math.floor(score)}
</h2>
<div className="w-64 h-64 mx-auto">
  <ResponsiveContainer>
    <PieChart>
      <Pie
        data={[
          { name: "Fair", value: score },
          { name: "Remaining", value: 100 - score },
        ]}
        dataKey="value"
        innerRadius={60}
        outerRadius={80}
      >
        <Cell fill="#22c55e" />
        <Cell fill="#1e293b" />
      </Pie>
    </PieChart>
  </ResponsiveContainer>
</div>

      <div className="space-x-3 mb-4">
        <button
          onClick={() => setRunning(true)}
          className="bg-green-400 text-black px-4 py-2 rounded"
        >
          Start
        </button>

        <button
          onClick={() => setRunning(false)}
          className="bg-red-400 text-black px-4 py-2 rounded"
        >
          Stop
        </button>
      </div>

      {/* Alert */}
      {score < 60 && (
        <p className="text-red-400 font-bold mb-3">
          ⚠️ Bias Alert: Fairness dropping!
        </p>
      )}

      {/* Feed */}
      <div className="bg-white/5 p-3 rounded-xl max-h-60 overflow-y-auto">
        {feed.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>

    </div>
  );
}