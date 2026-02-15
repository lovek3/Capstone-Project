import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await register(name, email, password);
      nav("/login");
    } catch (e) {
      setErr(e?.response?.data?.error || "Registration failed");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white border rounded-xl p-6">
      <h1 className="text-xl font-semibold mb-4">Register</h1>
      {err ? <div className="mb-3 text-sm text-red-600">{err}</div> : null}
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="text-sm">Name</label>
          <input className="w-full border rounded-lg p-2" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Email</label>
          <input className="w-full border rounded-lg p-2" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Password</label>
          <input type="password" className="w-full border rounded-lg p-2" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button className="w-full bg-slate-900 text-white rounded-lg p-2">Create account</button>
      </form>
      <p className="text-sm mt-3">Already have an account? <Link className="underline" to="/login">Login</Link></p>
    </div>
  );
}
