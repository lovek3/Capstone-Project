import React, { useState } from "react";

export default function HabitForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate({ title, description });
    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={submit} className="bg-white border rounded-xl p-4 space-y-3">
      <div className="font-semibold">Add a habit</div>
      <div>
        <label className="text-sm">Title</label>
        <input className="w-full border rounded-lg p-2" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="e.g., Drink water" />
      </div>
      <div>
        <label className="text-sm">Description (optional)</label>
        <input className="w-full border rounded-lg p-2" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="e.g., 8 glasses" />
      </div>
      <button className="bg-slate-900 text-white rounded-lg px-4 py-2">Add</button>
    </form>
  );
}
