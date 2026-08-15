import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ListChecks } from "lucide-react";
import { T } from "../theme.js";
import { api } from "../api/client.js";

export default function StudentHome() {
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("student") || "null");
  const [pdfs, setPdfs] = useState([]);
  const [qcms, setQcms] = useState([]);

  useEffect(() => {
    if (!student) { navigate("/eleve"); return; }
    api.listPdfsPublic(student.class).then(setPdfs).catch(() => {});
    api.listQcmsPublic(student.class).then(setQcms).catch(() => {});
  }, [student]);

  if (!student) return null;

  return (
    <div style={{ background: T.paper, minHeight: "100vh" }}>
      <div style={{ background: T.board }} className="px-5 py-4">
        <p style={{ color: T.chalk, fontFamily: "'Kalam', cursive" }} className="text-xl font-bold">
          Bonjour {student.name} — {student.class}
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-6 space-y-8">
        <section>
          <h2 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-lg font-bold mb-3 flex items-center gap-2">
            <FileText size={18} style={{ color: T.margin }} /> Documents
          </h2>
          {pdfs.length === 0 ? (
            <p style={{ color: T.inkSoft }} className="text-sm italic">Aucun document disponible pour l'instant.</p>
          ) : (
            <ul className="space-y-2">
              {pdfs.map((p) => (
                <li key={p.id} style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-lg p-3 flex items-center justify-between">
                  <span style={{ color: T.ink }} className="text-sm font-medium">{p.name}</span>
                  <a
                    href={`${import.meta.env.VITE_API_URL || "http://localhost:4000/api"}/pdfs/${p.id}/file`}
                    target="_blank" rel="noreferrer"
                    style={{ color: T.margin }}
                    className="text-sm font-semibold hover:underline"
                  >
                    Ouvrir
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-lg font-bold mb-3 flex items-center gap-2">
            <ListChecks size={18} style={{ color: T.margin }} /> Cours et QCM
          </h2>
          {qcms.length === 0 ? (
            <p style={{ color: T.inkSoft }} className="text-sm italic">Aucun QCM disponible pour l'instant.</p>
          ) : (
            <ul className="space-y-2">
              {qcms.map((q) => (
                <li key={q.id} style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-lg p-3 flex items-center justify-between">
                  <div>
                    <p style={{ color: T.ink }} className="text-sm font-semibold">{q.title}</p>
                    <p style={{ color: T.inkSoft }} className="text-xs">{q.questions.length} questions</p>
                  </div>
                  <button
                    onClick={() => navigate(`/eleve/cours/${q.id}`)}
                    style={{ background: T.margin, color: "#fff" }}
                    className="text-sm font-semibold px-3 py-1.5 rounded-lg"
                  >
                    Commencer
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
