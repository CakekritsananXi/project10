import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Target, 
  Lightbulb, 
  Calendar, 
  BarChart3, 
  Users, 
  FolderOpen,
  Bot 
} from 'lucide-react';

interface NavigationProps {}

const Navigation: React.FC<NavigationProps> = () => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'strategy', label: 'Strategy', icon: Target },
    { id: 'ideation', label: 'Ideation', icon: Lightbulb },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'collaboration', label: 'Collaboration', icon: Users },
    { id: 'library', label: 'Asset Library', icon: FolderOpen },
    { id: 'automation', label: 'Automation', icon: Bot },
  ];

  const location = useLocation();
  const currentPage = location.pathname.slice(1) || 'dashboard';

  return (
    <nav className="w-64 bg-white border-r border-neutral-200 h-screen fixed left-0 top-0 z-40">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-8 h-8 bg-gradient-to-r from-sage to-warm-blue rounded-lg"></div>
          <h1 className="text-xl font-bold text-neutral-900">SocialHub</h1>
        </div>

        <ul className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentPage === item.id;

            return (
              <li key={item.id}>
                <Link
                  to={`/${item.id === 'dashboard' ? '' : item.id}`}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                    isActive
                      ? 'bg-sage text-white shadow-md'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* User Profile Section */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-neutral-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center">
            <span className="text-white font-medium">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-neutral-900 truncate">John Doe</div>
            <div className="text-sm text-neutral-600 truncate">Content Manager</div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;