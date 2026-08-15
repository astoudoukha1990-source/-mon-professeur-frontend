import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { T } from "../theme.js";
import { api, CLASSES } from "../api/client.js";

export default function StudentLogin() {
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !studentClass) return setError("Merci de renseigner ton nom et ta classe.");
    setLoading(true);
    setError("");
    try {
      const { student } = await api.studentLogin(name.trim(), studentClass);
      localStorage.setItem("student", JSON.stringify(student));
      navigate("/eleve/accueil");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: T.paper, minHeight: "100vh" }} className="flex items-center justify-center px-5">
      <form onSubmit={submit} style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-xl p-6 max-w-sm w-full space-y-4">
        <h2 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-2xl font-bold">Connexion élève</h2>
        <div>
          <label style={{ color: T.inkSoft }} className="text-sm font-semibold block mb-1">Ton prénom et nom</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={{ borderColor: T.paperLine }} className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2" placeholder="Ex. Léa Martin" />
        </div>
        <div>
          <label style={{ color: T.inkSoft }} className="text-sm font-semibold block mb-1">Ta classe</label>
          <div className="flex flex-wrap gap-2">
            {CLASSES.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setStudentClass(c)}
                style={{
                  background: studentClass === c ? T.board : "transparent",
                  color: studentClass === c ? T.chalk : T.ink,
                  borderColor: T.board,
                }}
                className="px-3 py-1.5 rounded-full border text-sm font-semibold"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {error && <p style={{ color: T.red }} className="text-sm">{error}</p>}
        <button disabled={loading} type="submit" style={{ background: T.margin, color: "#fff" }} className="w-full py-2.5 rounded-lg font-semibold disabled:opacity-60">
          {loading ? "Connexion..." : "Entrer dans le cahier"}
        </button>
      </form>
    </div>
  );
}
