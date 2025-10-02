import React from 'react';
import { 
  Home, 
  Users, 
  BarChart3, 
  ShoppingBag, 
  Settings,
  LogOut
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Art', isActive: false },
    { icon: Users, label: 'Urban Balance', isActive: false },
    { icon: BarChart3, label: 'AI Insights', isActive: false },
    { icon: ShoppingBag, label: 'Storytelling', isActive: false },
    { icon: ShoppingBag, label: 'Shut', isActive: false },
    { icon: Users, label: 'Community', isActive: true }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">🌍</div>
          <span className="logo-text">EcoPath</span>
        </div>
      </div>

      <div className="user-profile">
        <div className="user-avatar">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" alt="User" />
        </div>
        <div className="user-info">
          <div className="user-name">art</div>
          <div className="user-handle">@art</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <div 
            key={index} 
            className={`nav-item ${item.isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>
        <div className="nav-item logout">
          <LogOut size={20} />
          <span>Log out</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
