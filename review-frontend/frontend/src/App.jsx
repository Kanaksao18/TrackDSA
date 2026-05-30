import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

import DSATracker from "./pages/DSATracker";
import Subjects from "./pages/Subjects";
import Analytics from "./pages/Analytics";
import MockInterviews from "./pages/MockInterviews";
import ResumeMode from "./pages/ResumeMode";
import ContentPage from "./pages/ContentPage";


import AdminDashboard from "./admin/AdminDashboard";
import AdminSubjects from "./admin/AdminSubjects";
import AdminTopics from "./admin/AdminTopics";
import AdminContent from "./admin/AdminContent";
import AdminMockInterviews from "./admin/AdminMockInterviews";
import Users from "./admin/Users";


export default function App() {
  return (
    <Routes>

      {/* 🔓 Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🔐 Protected (USER + ADMIN) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dsa" element={<DSATracker />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/mocks" element={<MockInterviews />} />
        <Route path="/resume" element={<ResumeMode />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/content/:id" element={<ContentPage />} />

        {/* 🔥 ADMIN ONLY */}
        <Route element={<AdminRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/subjects" element={<AdminSubjects />} />
          <Route path="/admin/topics" element={<AdminTopics />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route
            path="/admin/mock-interviews"
            element={<AdminMockInterviews />}
          />
        </Route>
      </Route>

      {/* ❌ Fallback */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}
