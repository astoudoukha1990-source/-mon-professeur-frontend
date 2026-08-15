import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { T } from "../theme.js";
import { api } from "../api/client.js";

export default function TeacherLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { token, teacher } = await api.teacherLogin(email, password);
      localStorage.setItem("teacher_token", token);
      localStorage.setItem("teacher", JSON.stringify(teacher));
      navigate("/professeur/tableau-de-bord");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: T.paper, minHeight: "100vh" }} className="flex items-center justify-center px-5">
      <form onSubmit={submit} style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-xl p-6 max-w-sm w-full space-y-4">
        <h2 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-2xl font-bold">Connexion professeur</h2>
        <div>
          <label style={{ color: T.inkSoft }} className="text-sm font-semibold block mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ borderColor: T.paperLine }} className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2" />
        </div>
        <div>
          <label style={{ color: T.inkSoft }} className="text-sm font-semibold block mb-1">Mot de passe</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ borderColor: T.paperLine }} className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2" />
        </div>
        {error && <p style={{ color: T.red }} className="text-sm">{error}</p>}
        <button disabled={loading} type="submit" style={{ background: T.board, color: T.chalk }} className="w-full py-2.5 rounded-lg font-semibold disabled:opacity-60">
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
