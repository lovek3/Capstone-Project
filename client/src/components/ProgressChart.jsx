import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ProgressChart({ series }) {
  const labels = (series || []).map(s => s.date.slice(5));
  const values = (series || []).map(s => s.done);

  const data = {
    labels,
    datasets: [
      {
        label: "Completed",
        data: values,
        fill: true,
        tension: 0.35,
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      y: { min: 0, max: 1, ticks: { stepSize: 1 } }
    }
  };

  return (
    <div className="bg-white border rounded-xl p-4">
      <div className="font-semibold mb-2">Last 30 days</div>
      <Line data={data} options={options} />
    </div>
  );
}
