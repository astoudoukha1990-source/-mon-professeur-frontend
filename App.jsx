import React from "react";
import { Routes, Route } from "react-router-dom";
import RoleSelect from "./pages/RoleSelect.jsx";
import StudentLogin from "./pages/StudentLogin.jsx";
import StudentHome from "./pages/StudentHome.jsx";
import CoursePlayer from "./pages/CoursePlayer.jsx";
import TeacherLogin from "./pages/TeacherLogin.jsx";
import TeacherDashboard from "./pages/TeacherDashboard.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RoleSelect />} />
      <Route path="/eleve" element={<StudentLogin />} />
      <Route path="/eleve/accueil" element={<StudentHome />} />
      <Route path="/eleve/cours/:qcmId" element={<CoursePlayer />} />
      <Route path="/professeur" element={<TeacherLogin />} />
      <Route path="/professeur/tableau-de-bord" element={<TeacherDashboard />} />
    </Routes>
  );
}
