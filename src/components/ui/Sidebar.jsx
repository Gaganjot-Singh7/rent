import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState({});

  // Mock user state - in real app this would come from auth context
  const userRole = location?.pathname?.includes('landlord') ? 'landlord' : 'tenant';

  const navigationSections = [
    {
      title: 'Overview',
      items: [
        {
          label: 'Dashboard',
          path: userRole === 'landlord' ? '/landlord-dashboard' : '/tenant-dashboard',
          icon: 'LayoutDashboard',
          roles: ['landlord', 'tenant']
        }
      ]
    },
    {
      title: 'Properties',
      items: userRole === 'landlord' ? [
        {
          label: 'My Properties',
          path: '/property-listing-management',
          icon: 'Building2',
          roles: ['landlord']
        },
        {
          label: 'Add Property',
          path: '/add-property',
          icon: 'Plus',
          roles: ['landlord']
        }
      ] : [
        {
          label: 'Browse Properties',
          path: '/property-search-browse',
          icon: 'Search',
          roles: ['tenant']
        },
        {
          label: 'Saved Properties',
          path: '/saved-properties',
          icon: 'Heart',
          roles: ['tenant']
        }
      ]
    },
    {
      title: 'Management',
      items: userRole === 'landlord' ? [
        {
          label: 'Tenants',
          path: '/tenants',
          icon: 'Users',
          roles: ['landlord']
        },
        {
          label: 'Maintenance',
          path: '/maintenance',
          icon: 'Wrench',
          roles: ['landlord']
        },
        {
          label: 'Payments',
          path: '/payments',
          icon: 'CreditCard',
          roles: ['landlord']
        }
      ] : [
        {
          label: 'My Lease',
          path: '/lease',
          icon: 'FileText',
          roles: ['tenant']
        },
        {
          label: 'Maintenance',
          path: '/maintenance-requests',
          icon: 'Wrench',
          roles: ['tenant']
        },
        {
          label: 'Payments',
          path: '/rent-payments',
          icon: 'CreditCard',
          roles: ['tenant']
        }
      ]
    }
  ];

  const toggleSection = (sectionTitle) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev?.[sectionTitle]
    }));
  };

  const isItemActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-40 bg-card border-r border-border transition-layout ${
      isCollapsed ? 'w-16' : 'w-64'
    } lg:translate-x-0`}>
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="text-lg font-semibold text-foreground">
              {userRole === 'landlord' ? 'Landlord Portal' : 'Tenant Portal'}
            </h2>
          )}
          {onToggleCollapse && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="ml-auto"
            >
              <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={20} />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-6">
            {navigationSections?.map((section) => (
              <div key={section?.title}>
                {!isCollapsed && (
                  <div className="px-4 mb-2">
                    <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {section?.title}
                    </h3>
                  </div>
                )}
                
                <div className="space-y-1 px-2">
                  {section?.items?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-smooth group ${
                        isItemActive(item?.path)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                      title={isCollapsed ? item?.label : undefined}
                    >
                      <Icon 
                        name={item?.icon} 
                        size={20} 
                        className={`${isCollapsed ? 'mx-auto' : 'mr-3'} flex-shrink-0`}
                      />
                      {!isCollapsed && (
                        <span className="truncate">{item?.label}</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Quick Actions */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                iconName="MessageSquare"
                iconPosition="left"
              >
                Support
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                iconName="Settings"
                iconPosition="left"
              >
                Settings
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <Button
                variant="outline"
                size="icon"
                title="Support"
              >
                <Icon name="MessageSquare" size={20} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="Settings"
              >
                <Icon name="Settings" size={20} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;