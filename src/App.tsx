import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import StudentLayout from "./layouts/StudentLayout";

import LandingPage from "./pages/LandingPage";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/student/Dashboard";
import Careers from "./pages/student/Careers";
import CareerDetail from "./pages/student/CareerDetail";
import Evidence from "./pages/student/Evidence";
import CVUpload from "./pages/student/CVUpload";
import TranscriptUpload from "./pages/student/TranscriptUpload";
import SkillGap from "./pages/student/SkillGap";
import Jobs from "./pages/student/Jobs";
import JobDetail from "./pages/student/JobDetail";
import Profile from "./pages/student/Profile";
import Settings from "./pages/student/Settings";

export default function App() {
  return (
    <Routes>

      {/* =========================
          PUBLIC WEBSITE
      ========================== */}

      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:careerId" element={<CareerDetail />} />
        
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:jobId" element={<JobDetail />} />
      </Route>


      {/* =========================
          AUTHENTICATION
      ========================== */}

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>


      {/* =========================
          STUDENT APPLICATION
      ========================== */}

      <Route element={<StudentLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/cv-upload" element={<CVUpload />} />
        <Route path="/transcript-upload" element={<TranscriptUpload />} />
      </Route>


      {/* =========================
          UNKNOWN URL
      ========================== */}

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}