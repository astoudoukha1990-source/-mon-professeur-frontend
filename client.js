const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function authHeaders() {
  const token = localStorage.getItem("teacher_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Erreur serveur");
  return data;
}

export const api = {
  // Auth
  teacherLogin: (email, password) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).then(handle),

  studentLogin: (name, studentClass) =>
    fetch(`${BASE_URL}/auth/student-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, studentClass }),
    }).then(handle),

  // PDFs
  listPdfsTeacher: () => fetch(`${BASE_URL}/pdfs`, { headers: authHeaders() }).then(handle),
  listPdfsPublic: (studentClass) =>
    fetch(`${BASE_URL}/pdfs/public?studentClass=${encodeURIComponent(studentClass)}`).then(handle),
  uploadPdf: (file) => {
    const form = new FormData();
    form.append("file", file);
    return fetch(`${BASE_URL}/pdfs`, { method: "POST", headers: authHeaders(), body: form }).then(handle);
  },
  togglePdf: (id) =>
    fetch(`${BASE_URL}/pdfs/${id}/toggle`, { method: "PATCH", headers: authHeaders() }).then(handle),
  setPdfClasses: (id, classes) =>
    fetch(`${BASE_URL}/pdfs/${id}/classes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ classes }),
    }).then(handle),
  deletePdf: (id) => fetch(`${BASE_URL}/pdfs/${id}`, { method: "DELETE", headers: authHeaders() }).then(handle),

  // QCMs
  listQcmsTeacher: () => fetch(`${BASE_URL}/qcms`, { headers: authHeaders() }).then(handle),
  listQcmsPublic: (studentClass) =>
    fetch(`${BASE_URL}/qcms/public?studentClass=${encodeURIComponent(studentClass)}`).then(handle),
  createQcm: (payload) =>
    fetch(`${BASE_URL}/qcms`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(payload),
    }).then(handle),
  updateQcm: (id, payload) =>
    fetch(`${BASE_URL}/qcms/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(payload),
    }).then(handle),
  toggleQcm: (id) =>
    fetch(`${BASE_URL}/qcms/${id}/toggle`, { method: "PATCH", headers: authHeaders() }).then(handle),
  deleteQcm: (id) => fetch(`${BASE_URL}/qcms/${id}`, { method: "DELETE", headers: authHeaders() }).then(handle),
  submitAttempt: (qcmId, payload) =>
    fetch(`${BASE_URL}/qcms/${qcmId}/attempts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(handle),

  // Students
  listStudents: (studentClass) =>
    fetch(`${BASE_URL}/students${studentClass ? `?studentClass=${studentClass}` : ""}`, { headers: authHeaders() }).then(handle),
  importStudents: (rows) =>
    fetch(`${BASE_URL}/students/import`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ rows }),
    }).then(handle),
  deleteStudent: (id) => fetch(`${BASE_URL}/students/${id}`, { method: "DELETE", headers: authHeaders() }).then(handle),

  // Stats
  getStats: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/stats/overview${qs ? `?${qs}` : ""}`, { headers: authHeaders() }).then(handle);
  },
};

export const CLASSES = ["6eJ", "6eB", "6eV", "3eEM"];
