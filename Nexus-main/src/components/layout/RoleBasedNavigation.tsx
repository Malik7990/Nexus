import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, Users, MessageSquare, Bell, FileText, 
  Settings, HelpCircle, Handshake, Calendar, Video,
  Wallet, TrendingUp, Search, PieChart, Building
} from 'lucide-react';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
          isActive
            ? 'bg-primary-100 text-primary-700'
            : 'text-gray-700 hover:bg-gray-100'
        }`
      }
    >
      <div className="mr-3">{icon}</div>
      {label}
    </NavLink>
  );
};

export const RoleBasedNavigation: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null;
  
  // Common navigation items for all users
  const commonNavItems = [
    { to: '/dashboard', icon: <Home size={20} />, label: 'Dashboard' },
    { to: '/messages', icon: <MessageSquare size={20} />, label: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, label: 'Notifications' },
    { to: '/documents', icon: <FileText size={20} />, label: 'Documents' },
    { to: '/payments', icon: <Wallet size={20} />, label: 'Payments' },
    { to: '/calendar', icon: <Calendar size={20} />, label: 'Calendar' },
    { to: '/video-calls', icon: <Video size={20} />, label: 'Video Calls' },
    { to: '/settings', icon: <Settings size={20} />, label: 'Settings' },
    { to: '/help', icon: <HelpCircle size={20} />, label: 'Help & Support' },
  ];
  
  // Role-specific navigation items
  const roleSpecificNavItems = user.role === 'entrepreneur' 
    ? [
        { to: '/investors', icon: <Users size={20} />, label: 'Find Investors' },
        { to: '/deals', icon: <Handshake size={20} />, label: 'Deals & Funding' },
        { to: '/metrics', icon: <TrendingUp size={20} />, label: 'Startup Metrics' },
      ]
    : [
        { to: '/entrepreneurs', icon: <Search size={20} />, label: 'Find Startups' },
        { to: '/portfolio', icon: <PieChart size={20} />, label: 'Portfolio' },
        { to: '/deals', icon: <Building size={20} />, label: 'Investment Deals' },
      ];
  
  // Combine common and role-specific items
  const navItems = [...roleSpecificNavItems, ...commonNavItems];
  
  return (
    <nav className="space-y-1 mt-5">
      {navItems.map((item) => (
        <NavItem
          key={item.to}
          to={item.to}
          icon={item.icon}
          label={item.label}
        />
      ))}
    </nav>
  );
};