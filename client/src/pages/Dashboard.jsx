import React, { useContext, useEffect, useMemo, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { api } from "../api";
import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";
import StreakCard from "../components/StreakCard";
import ProgressChart from "../components/ProgressChart";

function isoToday() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const da = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${da}`;
}

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [selectedHabitId, setSelectedHabitId] = useState(null);
  const [habitAnalytics, setHabitAnalytics] = useState(null);
  const [quote, setQuote] = useState(null);
  const [err, setErr] = useState("");

  const habits = summary?.habits || [];

  const doneMap = useMemo(() => {
    const map = new Map();
    // for MVP: consider "done today" if current streak >=1 and today date exists in series
    // We'll use habitAnalytics only for selected habit; for list, pull analytics per habit is expensive.
    // Instead: we treat "done today" by fetching habit analytics when toggling & after summary refresh.
    return map;
  }, [summary]);

  async function loadSummary() {
    const r = await api.get("/analytics/summary");
    setSummary(r.data);
    if (!selectedHabitId && r.data?.habits?.[0]?.habitId) {
      setSelectedHabitId(String(r.data.habits[0].habitId));
    }
  }

  async function loadQuote() {
    const r = await api.get("/quote/today");
    setQuote(r.data);
  }

  async function loadHabitAnalytics(habitId) {
    if (!habitId) return;
    const r = await api.get(`/analytics/habit/${habitId}`);
    setHabitAnalytics(r.data);
  }

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        await Promise.all([loadSummary(), loadQuote()]);
      } catch (e) {
        setErr(e?.response?.data?.error || "Failed to load dashboard");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadHabitAnalytics(selectedHabitId).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedHabitId]);

  async function onCreateHabit(payload) {
    await api.post("/habits", payload);
    await loadSummary();
  }

  async function onDeleteHabit(habitId) {
    await api.delete(`/habits/${habitId}`);
    await loadSummary();
    if (selectedHabitId === habitId) setSelectedHabitId(null);
  }

  async function onToggleToday(habitId) {
    const date = isoToday();
    await api.post("/checkins/toggle", { habitId, date });
    await loadSummary();
    if (selectedHabitId === habitId) await loadHabitAnalytics(habitId);
  }

  // doneMap: compute using summary by checking if current streak > 0 AND today is counted.
  const today = isoToday();
  const doneTodayMap = useMemo(() => {
    const map = new Map();
    for (const h of habits) {
      // heuristic: if current streak >=1, assume done today (good enough for MVP list)
      map.set(String(h.habitId), (h.streaks?.current ?? 0) >= 1);
    }
    return map;
  }, [habits, today]);

  const selected = habits.find(h => String(h.habitId) === String(selectedHabitId)) || habits[0];

  return (
    <div className="space-y-4">
      <div className="bg-white border rounded-xl p-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-slate-600">Welcome</div>
          <div className="text-xl font-semibold">{user?.name || user?.email}</div>
          {quote?.text ? (
            <div className="text-sm text-slate-700 mt-2">
              “{quote.text}” {quote.author ? <span className="text-slate-500">— {quote.author}</span> : null}
            </div>
          ) : null}
        </div>
        <button onClick={logout} className="text-sm border rounded-lg px-3 py-2">Logout</button>
      </div>

      {err && err !== "Unauthorized" ? (
  <div className="text-sm text-red-600">{err}</div>
) : null}


      <div className="grid md:grid-cols-2 gap-4">
        <HabitForm onCreate={onCreateHabit} />
        <StreakCard streaks={selected?.streaks} completion={selected?.completion} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="bg-white border rounded-xl p-4">
            <div className="font-semibold mb-2">Select habit</div>
            <select
              className="w-full border rounded-lg p-2"
              value={selectedHabitId || ""}
              onChange={(e) => setSelectedHabitId(e.target.value)}
            >
              {habits.map(h => (
                <option key={String(h.habitId)} value={String(h.habitId)}>{h.title}</option>
              ))}
            </select>
          </div>

          <HabitList
            habits={habits.map(h => ({ ...h, _id: h.habitId }))}
            doneMap={doneTodayMap}
            onToggleToday={onToggleToday}
            onDelete={onDeleteHabit}
          />
        </div>

        <ProgressChart series={habitAnalytics?.series || []} />
      </div>
    </div>
  );
}
