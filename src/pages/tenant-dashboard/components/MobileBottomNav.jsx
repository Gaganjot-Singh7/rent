import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const MobileBottomNav = () => {
  const location = useLocation();

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: 'Home',
      path: '/tenant-dashboard',
      badge: null
    },
    {
      id: 'payments',
      label: 'Payments',
      icon: 'CreditCard',
      path: '/tenant-payments',
      badge: null
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: 'MessageSquare',
      path: '/tenant-messages',
      badge: 3
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: 'User',
      path: '/tenant-profile',
      badge: null
    }
  ];

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems?.map((item) => (
          <Link
            key={item?.id}
            to={item?.path}
            className={`flex flex-col items-center justify-center p-2 rounded-lg transition-smooth min-w-0 flex-1 ${
              isActive(item?.path)
                ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <div className="relative">
              <Icon 
                name={item?.icon} 
                size={20} 
                className="mb-1"
              />
              {item?.badge && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-error rounded-full text-xs flex items-center justify-center text-error-foreground font-medium">
                  {item?.badge > 9 ? '9+' : item?.badge}
                </span>
              )}
            </div>
            <span className="text-xs font-medium truncate">
              {item?.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileBottomNav;