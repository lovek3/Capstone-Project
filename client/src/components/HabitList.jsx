import React, { useMemo } from "react";

export default function HabitList({ habits, doneMap, onToggleToday, onDelete }) {
  const today = useMemo(() => {
    const d = new Date();
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const da = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${da}`;
  }, []);

  return (
    <div className="bg-white border rounded-xl p-4">
      <div className="font-semibold mb-3">Your habits</div>
      <div className="space-y-3">
        {habits.map(h => {
          const done = !!doneMap.get(String(h.habitId || h._id));
          return (
            <div key={String(h.habitId || h._id)} className="border rounded-lg p-3 flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{h.title}</div>
                {h.description ? <div className="text-sm text-slate-600">{h.description}</div> : null}
                <div className="text-xs text-slate-500 mt-1">Today: {today}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleToday(String(h.habitId || h._id))}
                  className={`px-3 py-2 rounded-lg text-sm ${done ? "bg-green-600 text-white" : "bg-slate-900 text-white"}`}
                >
                  {done ? "Done" : "Mark done"}
                </button>
                <button
                  onClick={() => onDelete(String(h.habitId || h._id))}
                  className="px-3 py-2 rounded-lg text-sm border"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
        {habits.length === 0 ? <div className="text-sm text-slate-600">No habits yet. Add your first habit.</div> : null}
      </div>
    </div>
  );
}
