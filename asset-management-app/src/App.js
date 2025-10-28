import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ServerManagementPage from './pages/ServerManagementPage';
import DatabaseManagementPage from './pages/DatabaseManagementPage';
import UserManagementPage from './pages/UserManagementPage';
import AuditLogsPage from './pages/AuditLogsPage';
import MainLayout from './components/MainLayout';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="servers" element={<ServerManagementPage />} />
            <Route path="databases" element={<DatabaseManagementPage />} />
            <Route
              path="users"
              element={
                <ProtectedRoute role="admin">
                  <UserManagementPage />
                </ProtectedRoute>
              }
            />
            <Route path="audit-logs" element={<AuditLogsPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
