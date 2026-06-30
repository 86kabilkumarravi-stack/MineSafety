import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Users, Settings, HardHat, AlertTriangle, Play, FileText, Bell, CheckSquare, User } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../../context/LanguageContext';
import { useSidebar } from '../../context/SidebarContext';

const Sidebar = () => {
  const { role, logout } = useAuth();
  const { t } = useLanguage();
  const { isSidebarOpen } = useSidebar();

  const getLinks = () => {
    switch (role) {
      case 'ADMIN':
        return [
          { path: '/admin', label: t('dashboard'), icon: Shield },
          { path: '/admin/users', label: 'User Management', icon: Users },
          { path: '/admin/equipment-analytics', label: 'Equipment Analytics', icon: Settings },
          { path: '/admin/hazards', label: 'Hazard Reports', icon: AlertTriangle },
          { path: '/admin/sos', label: 'SOS Alerts', icon: Bell },
          { path: '/admin/reports', label: 'Reports', icon: FileText },
          { path: '/admin/profile', label: t('myProfile'), icon: User }
        ];
      case 'STAFF':
        return [
          { path: '/staff', label: t('dashboard'), icon: Shield },
          { path: '/staff/equipment', label: 'Equipment Management', icon: HardHat },
          { path: '/staff/assign', label: 'Assign Equipment', icon: Settings },
          { path: '/staff/return', label: 'Return Equipment', icon: FileText },
          { path: '/staff/videos', label: 'Video Management', icon: Play },
          { path: '/staff/hazards', label: 'Hazard Management', icon: AlertTriangle },
          { path: '/staff/profile', label: t('myProfile'), icon: User }
        ];
      case 'WORKER':
        return [
          { path: '/worker', label: t('dashboard'), icon: Shield },
          { path: '/worker/equipment', label: t('myEquipment'), icon: HardHat },
          { path: '/worker/videos', label: t('safetyVideos'), icon: Play },
          { path: '/worker/checklist', label: t('dailyChecklist'), icon: CheckSquare },
          { path: '/worker/report-hazard', label: t('reportHazard'), icon: AlertTriangle },
          { path: '/worker/sos', label: t('sosEmergency'), icon: Bell },
          { path: '/worker/profile', label: t('myProfile'), icon: User }
        ];
      default:
        return [];
    }
  };

  const links = getLinks();
  const consoleLabel = role === 'ADMIN' ? t('adminConsole') : role === 'STAFF' ? t('staffConsole') : t('workerConsole');

  return (
    <aside className={`sidebar ${!isSidebarOpen ? 'collapsed' : ''}`}>
      <Link to="/" className="brand">
        <BrandLogo size={44} />
        <div>
          <strong>MineSafe</strong>
          <small>{consoleLabel}</small>
        </div>
      </Link>
      <nav>
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              <Icon size={18} className="nav-icon" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="sidebar-footer">
        <button onClick={logout} className="logout-btn">
          {t('signOut')}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
