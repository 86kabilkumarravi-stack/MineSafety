import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';

import Home from '../pages/public/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Admin Pages
import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/admin/Dashboard';
import UserManagement from '../pages/admin/UserManagement';
import EquipmentAnalytics from '../pages/admin/EquipmentAnalytics';
import HazardReports from '../pages/admin/HazardReports';
import SOSAlerts from '../pages/admin/SOSAlerts';
import AdminReports from '../pages/admin/Reports';

// Staff Pages
import StaffLayout from '../layouts/StaffLayout';
import StaffDashboard from '../pages/staff/Dashboard';
import EquipmentManagement from '../pages/staff/EquipmentManagement';
import AssignEquipment from '../pages/staff/AssignEquipment';
import ReturnEquipment from '../pages/staff/ReturnEquipment';
import VideoManagement from '../pages/staff/VideoManagement';
import HazardManagement from '../pages/staff/HazardManagement';

// Worker Pages
import WorkerLayout from '../layouts/WorkerLayout';
import WorkerDashboard from '../pages/worker/Dashboard';
import Profile from '../pages/common/Profile';
import MyEquipment from '../pages/worker/MyEquipment';
import SafetyVideos from '../pages/worker/SafetyVideos';
import DailyChecklist from '../pages/worker/DailyChecklist';
import ReportHazard from '../pages/worker/ReportHazard';
import SOS from '../pages/worker/SOS';

import { useAuth } from '../context/AuthContext';

const AppRoutes = () => {
  const { user, role } = useAuth();

  const getDefaultRedirect = () => {
    if (!user) return <Navigate to="/login" replace />;
    return <Navigate to={`/${role.toLowerCase()}`} replace />;
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={!user ? <Login /> : getDefaultRedirect()} />
      <Route path="/register" element={!user ? <Register /> : getDefaultRedirect()} />

      {/* Admin Panel */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout title="System Administrator Dashboard" />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="staff" element={<UserManagement />} />
        <Route path="workers" element={<UserManagement />} />
        <Route path="equipment-analytics" element={<EquipmentAnalytics />} />
        <Route path="hazards" element={<HazardReports />} />
        <Route path="sos" element={<SOSAlerts />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* Staff Panel */}
      <Route 
        path="/staff" 
        element={
          <ProtectedRoute allowedRoles={['STAFF']}>
            <StaffLayout title="Safety Supervisor Console" />
          </ProtectedRoute>
        }
      >
        <Route index element={<StaffDashboard />} />
        <Route path="equipment" element={<EquipmentManagement />} />
        <Route path="assign" element={<AssignEquipment />} />
        <Route path="return" element={<ReturnEquipment />} />
        <Route path="videos" element={<VideoManagement />} />
        <Route path="hazards" element={<HazardManagement />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* Worker Panel */}
      <Route 
        path="/worker" 
        element={
          <ProtectedRoute allowedRoles={['WORKER']}>
            <WorkerLayout title="Miner Operations Panel" />
          </ProtectedRoute>
        }
      >
        <Route index element={<WorkerDashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="equipment" element={<MyEquipment />} />
        <Route path="videos" element={<SafetyVideos />} />
        <Route path="checklist" element={<DailyChecklist />} />
        <Route path="report-hazard" element={<ReportHazard />} />
        <Route path="sos" element={<SOS />} />
      </Route>

      <Route path="*" element={getDefaultRedirect()} />
    </Routes>
  );
};

export default AppRoutes;
