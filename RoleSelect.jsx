import React from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, User } from "lucide-react";
import { T } from "../theme.js";

export default function RoleSelect() {
  const navigate = useNavigate();
  return (
    <div style={{ background: T.paper, minHeight: "100vh" }} className="flex items-center justify-center px-5">
      <div className="max-w-md w-full text-center">
        <h1 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-4xl font-bold mb-2">
          Mon Professeur
        </h1>
        <p style={{ color: T.inkSoft }} className="text-sm mb-10">
          Le cahier de classe numérique. Qui es-tu ?
        </p>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/eleve")}
            style={{ background: "#FFFDF6", borderColor: T.paperLine, color: T.ink }}
            className="border rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-md transition-shadow"
          >
            <User size={28} style={{ color: T.margin }} />
            <span style={{ fontFamily: "'Kalam', cursive" }} className="font-bold">Élève</span>
          </button>
          <button
            onClick={() => navigate("/professeur")}
            style={{ background: T.board, color: T.chalk }}
            className="rounded-xl p-6 flex flex-col items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <GraduationCap size={28} />
            <span style={{ fontFamily: "'Kalam', cursive" }} className="font-bold">Professeur</span>
          </button>
        </div>
      </div>
    </div>
  );
}
