import React from 'react';
import { useLocation } from 'react-router-dom';
import Button from './Button';
import Icon from '../AppIcon';


const ContextualActionBar = ({ actions = [], className = '' }) => {
  const location = useLocation();

  // Define context-specific actions based on current route
  const getContextualActions = () => {
    switch (location?.pathname) {
      case '/landlord-dashboard':
        return [
          {
            label: 'Add Property',
            icon: 'Plus',
            variant: 'default',
            onClick: () => console.log('Add property'),
            primary: true
          },
          {
            label: 'View Reports',
            icon: 'BarChart3',
            variant: 'outline',
            onClick: () => console.log('View reports')
          },
          {
            label: 'Collect Rent',
            icon: 'CreditCard',
            variant: 'outline',
            onClick: () => console.log('Collect rent')
          }
        ];
      
      case '/tenant-dashboard':
        return [
          {
            label: 'Pay Rent',
            icon: 'CreditCard',
            variant: 'default',
            onClick: () => console.log('Pay rent'),
            primary: true
          },
          {
            label: 'Request Maintenance',
            icon: 'Wrench',
            variant: 'outline',
            onClick: () => console.log('Request maintenance')
          },
          {
            label: 'Contact Landlord',
            icon: 'MessageSquare',
            variant: 'outline',
            onClick: () => console.log('Contact landlord')
          }
        ];
      
      case '/property-listing-management':
        return [
          {
            label: 'Add Property',
            icon: 'Plus',
            variant: 'default',
            onClick: () => console.log('Add property'),
            primary: true
          },
          {
            label: 'Bulk Edit',
            icon: 'Edit3',
            variant: 'outline',
            onClick: () => console.log('Bulk edit')
          },
          {
            label: 'Export Data',
            icon: 'Download',
            variant: 'ghost',
            onClick: () => console.log('Export data')
          }
        ];
      
      case '/property-search-browse':
        return [
          {
            label: 'Save Search',
            icon: 'Bookmark',
            variant: 'outline',
            onClick: () => console.log('Save search')
          },
          {
            label: 'Set Alerts',
            icon: 'Bell',
            variant: 'outline',
            onClick: () => console.log('Set alerts')
          },
          {
            label: 'Filter',
            icon: 'Filter',
            variant: 'ghost',
            onClick: () => console.log('Filter')
          }
        ];
      
      default:
        return [];
    }
  };

  const contextActions = actions?.length > 0 ? actions : getContextualActions();

  if (contextActions?.length === 0) {
    return null;
  }

  return (
    <div className={`flex items-center justify-end space-x-3 ${className}`}>
      {/* Desktop Actions */}
      <div className="hidden md:flex items-center space-x-3">
        {contextActions?.map((action, index) => (
          <Button
            key={index}
            variant={action?.variant || 'outline'}
            size="sm"
            onClick={action?.onClick}
            iconName={action?.icon}
            iconPosition="left"
            className={action?.primary ? 'shadow-sm' : ''}
          >
            {action?.label}
          </Button>
        ))}
      </div>
      {/* Mobile Actions - Show primary action and overflow menu */}
      <div className="md:hidden flex items-center space-x-2">
        {/* Primary Action */}
        {contextActions?.find(action => action?.primary) && (
          <Button
            variant="default"
            size="sm"
            onClick={contextActions?.find(action => action?.primary)?.onClick}
            iconName={contextActions?.find(action => action?.primary)?.icon}
            iconPosition="left"
          >
            {contextActions?.find(action => action?.primary)?.label}
          </Button>
        )}

        {/* Overflow Menu for Secondary Actions */}
        {contextActions?.filter(action => !action?.primary)?.length > 0 && (
          <div className="relative">
            <Button
              variant="outline"
              size="icon"
              onClick={() => console.log('Toggle overflow menu')}
            >
              <Icon name="MoreVertical" size={16} />
            </Button>
            {/* Overflow menu would be implemented with state management */}
          </div>
        )}
      </div>
      {/* Floating Action Button for Mobile (when scrolling) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        {contextActions?.find(action => action?.primary) && (
          <Button
            variant="default"
            size="lg"
            onClick={contextActions?.find(action => action?.primary)?.onClick}
            className="rounded-full shadow-modal w-14 h-14 p-0"
          >
            <Icon name={contextActions?.find(action => action?.primary)?.icon} size={24} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ContextualActionBar;