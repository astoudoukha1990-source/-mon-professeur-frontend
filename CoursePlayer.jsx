import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Lock, CheckCircle2 } from "lucide-react";
import { T } from "../theme.js";
import { api } from "../api/client.js";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function CoursePlayer() {
  const { qcmId } = useParams();
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("student") || "null");
  const videoRef = useRef(null);

  const [qcm, setQcm] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!student) { navigate("/eleve"); return; }
    api.listQcmsPublic(student.class).then((list) => {
      const found = list.find((q) => String(q.id) === String(qcmId));
      setQcm(found || null);
    });
  }, [qcmId]);

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    if (v.currentTime / v.duration >= 0.9) setUnlocked(true);
  };

  const startQuiz = () => {
    const prepared = shuffle(qcm.questions).map((q) => ({ ...q, answers: shuffle(q.answers) }));
    setQuestions(prepared);
    setStarted(true);
  };

  const toggleAnswer = (questionId, answerId, multiple) => {
    setSelected((prev) => {
      const current = prev[questionId] || [];
      if (multiple) {
        return {
          ...prev,
          [questionId]: current.includes(answerId)
            ? current.filter((a) => a !== answerId)
            : [...current, answerId],
        };
      }
      return { ...prev, [questionId]: [answerId] };
    });
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      const res = await api.submitAttempt(qcm.id, {
        studentId: student.id,
        answersJson: selected,
        videoWatched: unlocked,
      });
      setResult(res);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!qcm) {
    return (
      <div style={{ background: T.paper, minHeight: "100vh" }} className="flex items-center justify-center">
        <p style={{ color: T.inkSoft }}>Chargement du cours...</p>
      </div>
    );
  }

  if (result) {
    const passed = Number(result.score) >= 10;
    return (
      <div style={{ background: T.paper, minHeight: "100vh" }} className="flex items-center justify-center px-5">
        <div
          style={{
            border: `4px solid ${T.red}`,
            color: T.red,
            transform: "rotate(-4deg)",
            fontFamily: "'Kalam', cursive",
          }}
          className="rounded-2xl p-8 text-center bg-white/70"
        >
          <p className="text-sm font-bold tracking-widest mb-1">RÉSULTAT</p>
          <p className="text-5xl font-bold mb-2">{result.score} / 20</p>
          <p className="text-sm">{result.correctCount} / {result.total} bonnes réponses</p>
          <p className="mt-3 font-bold">{passed ? "Bravo ! ✔" : "À revoir"}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: T.paper, minHeight: "100vh" }}>
      <div className="max-w-2xl mx-auto px-5 py-6 space-y-5">
        <h1 style={{ color: T.ink, fontFamily: "'Kalam', cursive" }} className="text-2xl font-bold">{qcm.title}</h1>

        {!started && (
          <>
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              onTimeUpdate={onTimeUpdate}
              onError={() => setUnlocked(true)}
              style={{ borderColor: T.paperLine }}
              className="w-full rounded-lg border bg-black aspect-video"
            >
              <source src={qcm.videoUrl || ""} />
            </video>

            <button
              disabled={!unlocked}
              onClick={startQuiz}
              style={{
                background: unlocked ? T.margin : "#C9BFA0",
                color: "#fff",
              }}
              className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              {unlocked ? <CheckCircle2 size={18} /> : <Lock size={18} />}
              {unlocked ? "Commencer le QCM" : "Regarde au moins 90% de la vidéo pour débloquer le QCM"}
            </button>
          </>
        )}

        {started && (
          <div style={{ background: "#FFFDF6", borderColor: T.paperLine }} className="border rounded-xl p-5 space-y-4">
            <p style={{ color: T.inkSoft }} className="text-xs">
              Question {current + 1} / {questions.length}
            </p>
            <p style={{ color: T.ink }} className="font-semibold">{questions[current].text}</p>
            <div className="space-y-2">
              {questions[current].answers.map((a) => {
                const chosen = (selected[questions[current].id] || []).includes(a.id);
                return (
                  <button
                    key={a.id}
                    onClick={() => toggleAnswer(questions[current].id, a.id, questions[current].multiple)}
                    style={{
                      borderColor: chosen ? T.green : T.paperLine,
                      background: chosen ? "#E7F0EA" : "transparent",
                      color: T.ink,
                    }}
                    className="w-full text-left border rounded-lg px-3 py-2 text-sm"
                  >
                    {a.text}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between pt-2">
              <button
                disabled={current === 0}
                onClick={() => setCurrent((c) => c - 1)}
                style={{ color: T.inkSoft }}
                className="text-sm font-semibold disabled:opacity-40"
              >
                Précédent
              </button>
              {current < questions.length - 1 ? (
                <button
                  onClick={() => setCurrent((c) => c + 1)}
                  style={{ background: T.board, color: T.chalk }}
                  className="px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Suivant
                </button>
              ) : (
                <button
                  disabled={submitting}
                  onClick={submit}
                  style={{ background: T.margin, color: "#fff" }}
                  className="px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-60"
                >
                  {submitting ? "Envoi..." : "Valider le QCM"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
