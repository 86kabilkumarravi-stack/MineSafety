import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Menu } from 'lucide-react';
import { useSidebar } from '../../context/SidebarContext';
import LanguageSelector from './LanguageSelector';

const Navbar = ({ title }) => {
  const { user } = useAuth();
  const { toggleSidebar } = useSidebar();

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={toggleSidebar} 
          className="sidebar-toggle-btn"
          aria-label="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>
        <div>
          <p>{user?.name || user?.username || 'Guest'}</p>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="top-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <LanguageSelector />
        <div className="profile-badge">
          <User size={16} />
          <span>{user?.designation || user?.roleName?.replace("ROLE_", "")}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
