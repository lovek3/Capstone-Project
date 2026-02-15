import React from "react";

export default function StreakCard({ streaks, completion }) {
  return (
    <div className="bg-white border rounded-xl p-4">
      <div className="font-semibold mb-2">Streaks</div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="border rounded-lg p-3">
          <div className="text-slate-500">Current</div>
          <div className="text-2xl font-semibold">{streaks?.current ?? 0}</div>
        </div>
        <div className="border rounded-lg p-3">
          <div className="text-slate-500">Best</div>
          <div className="text-2xl font-semibold">{streaks?.best ?? 0}</div>
        </div>
        <div className="border rounded-lg p-3">
          <div className="text-slate-500">Week</div>
          <div className="text-2xl font-semibold">{completion?.week?.percent ?? 0}%</div>
        </div>
        <div className="border rounded-lg p-3">
          <div className="text-slate-500">Month</div>
          <div className="text-2xl font-semibold">{completion?.month?.percent ?? 0}%</div>
        </div>
      </div>
    </div>
  );
}
