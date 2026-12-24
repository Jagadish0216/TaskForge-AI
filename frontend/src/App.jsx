import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import ProtectedRoute from './components/layout/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';

import LandingPage from './pages/LandingPage';
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'));
const Onboarding = lazy(() => import('./pages/Onboarding'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AiWorkspace = lazy(() => import('./pages/AiWorkspace'));
import AiErrorBoundary from './components/common/AiErrorBoundary';
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Tasks = lazy(() => import('./pages/Tasks'));
const TaskDetails = lazy(() => import('./pages/TaskDetails'));
const CalendarPage = lazy(() => import('./pages/Calendar'));
const Reports = lazy(() => import('./pages/Reports'));
const NotificationsPage = lazy(() => import('./pages/Notifications'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const SearchPage = lazy(() => import('./pages/Search'));
const Workspace = lazy(() => import('./pages/Workspace'));
const Team = lazy(() => import('./pages/Team'));
const ActivityCenter = lazy(() => import('./pages/ActivityCenter'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Admin imports
import AdminRoute from './components/layout/AdminRoute';
import AdminLayout from './components/layout/AdminLayout';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/AdminUsers'));
const AdminProjects = lazy(() => import('./pages/AdminProjects'));
const AdminTasks = lazy(() => import('./pages/AdminTasks'));
const AdminTeams = lazy(() => import('./pages/AdminTeams'));
const AdminReports = lazy(() => import('./pages/AdminReports'));
const AdminAnalytics = lazy(() => import('./pages/AdminAnalytics'));
const AdminAuditLogs = lazy(() => import('./pages/AdminAuditLogs'));
const AdminSystemSettings = lazy(() => import('./pages/AdminSystemSettings'));
const AdminAnnouncements = lazy(() => import('./pages/AdminAnnouncements'));
const AdminAiUsage = lazy(() => import('./pages/AdminAiUsage'));
const AdminProfile = lazy(() => import('./pages/AdminProfile'));

export function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#0f172a',
                color: '#f8fafc',
                fontSize: '13px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
              },
            }}
          />

          <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm text-slate-500">Loading…</div>}>
          <Routes>
            {/* Public SaaS Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Public Authentication Split Screens & Recovery */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/onboarding" element={<Onboarding />} />

            {/* Protected Main Application Layout Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route
                  path="/ai-workspace"
                  element={
                    <AiErrorBoundary>
                      <AiWorkspace />
                    </AiErrorBoundary>
                  }
                />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/tasks/:id" element={<TaskDetails />} />
                <Route path="/workspace" element={<Workspace />} />
                <Route path="/team" element={<Team />} />
                <Route path="/activity" element={<ActivityCenter />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/search" element={<SearchPage />} />
              </Route>
            </Route>

            {/* Gated Administrative Portal Routes */}
            <Route element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/projects" element={<AdminProjects />} />
                <Route path="/admin/tasks" element={<AdminTasks />} />
                <Route path="/admin/teams" element={<AdminTeams />} />
                <Route path="/admin/reports" element={<AdminReports />} />
                <Route path="/admin/analytics" element={<AdminAnalytics />} />
                <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
                <Route path="/admin/system-settings" element={<AdminSystemSettings />} />
                <Route path="/admin/announcements" element={<AdminAnnouncements />} />
                <Route path="/admin/ai-usage" element={<AdminAiUsage />} />
                <Route path="/admin/profile" element={<AdminProfile />} />
              </Route>
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
