import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FileText, ListChecks, BarChart3, LogOut } from "lucide-react";
import { T } from "../theme.js";
import TabEleves from "../components/TabEleves.jsx";
import TabPdfs from "../components/TabPdfs.jsx";
import TabQcms from "../components/TabQcms.jsx";
import TabStats from "../components/TabStats.jsx";

const TABS = [
  { id: "eleves", label: "Élèves", icon: Users },
  { id: "cours", label: "Cours (PDF)", icon: FileText },
  { id: "qcm", label: "QCM", icon: ListChecks },
  { id: "stats", label: "Statistiques", icon: BarChart3 },
];

export default function TeacherDashboard() {
  const [tab, setTab] = useState("eleves");
  const navigate = useNavigate();
  const teacher = JSON.parse(localStorage.getItem("teacher") || "null");

  useEffect(() => {
    if (!localStorage.getItem("teacher_token")) navigate("/professeur");
  }, []);

  const logout = () => {
    localStorage.removeItem("teacher_token");
    localStorage.removeItem("teacher");
    navigate("/professeur");
  };

  return (
    <div style={{ background: T.paper, minHeight: "100vh" }} className="relative">
      <div style={{ background: T.margin, width: 3 }} className="absolute left-10 top-0 bottom-0 hidden sm:block" />
      <div
        className="absolute inset-0 pointer-events-none hidden sm:block"
        style={{ backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 35px, ${T.paperLine} 36px)`, opacity: 0.35 }}
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:pl-16 sm:pr-8 py-8">
        <div style={{ background: T.board }} className="rounded-xl px-5 py-4 mb-6 shadow-sm flex items-center justify-between">
          <div>
            <p style={{ color: T.chalk, fontFamily: "'Kalam', cursive" }} className="text-2xl font-bold">
              Mon Professeur — {teacher?.name || "Espace enseignant"}
            </p>
            <p style={{ color: T.boardLine }} className="text-xs mt-0.5">
              Rien n'est visible des élèves tant que vous ne l'activez pas.
            </p>
          </div>
          <button onClick={logout} style={{ color: T.chalk }} className="flex items-center gap-1.5 text-xs font-semibold opacity-80 hover:opacity-100">
            <LogOut size={15} /> Déconnexion
          </button>
        </div>

        <div className="flex gap-1.5 mb-5 flex-wrap">
          {TABS.map((t) => {
            const active = tab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  background: active ? "#FFFDF6" : "#EADFC2",
                  color: T.ink,
                  fontFamily: "'Kalam', cursive",
                  borderColor: T.paperLine,
                  transform: active ? "translateY(0)" : "translateY(3px)",
                }}
                className="border border-b-0 rounded-t-lg px-4 py-2.5 text-sm font-bold flex items-center gap-2 transition-transform"
              >
                <Icon size={15} /> {t.label}
              </button>
            );
          })}
        </div>

        <div style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-b-xl rounded-tr-xl p-5 shadow-sm">
          {tab === "eleves" && <TabEleves />}
          {tab === "cours" && <TabPdfs />}
          {tab === "qcm" && <TabQcms />}
          {tab === "stats" && <TabStats />}
        </div>
      </div>
    </div>
  );
}
