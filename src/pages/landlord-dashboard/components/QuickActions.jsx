import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onActionClick }) => {
  const quickActions = [
    {
      id: 'add-property',
      label: 'Add Property',
      icon: 'Plus',
      variant: 'default',
      description: 'List a new rental property'
    },
    {
      id: 'generate-report',
      label: 'Generate Report',
      icon: 'FileText',
      variant: 'outline',
      description: 'Create financial reports'
    },
    {
      id: 'collect-rent',
      label: 'Collect Rent',
      icon: 'CreditCard',
      variant: 'outline',
      description: 'Send payment reminders'
    },
    {
      id: 'tenant-communication',
      label: 'Message Tenants',
      icon: 'MessageSquare',
      variant: 'outline',
      description: 'Send announcements'
    },
    {
      id: 'schedule-inspection',
      label: 'Schedule Inspection',
      icon: 'Calendar',
      variant: 'outline',
      description: 'Plan property visits'
    },
    {
      id: 'maintenance-overview',
      label: 'Maintenance Hub',
      icon: 'Wrench',
      variant: 'outline',
      description: 'Manage repair requests'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <p className="text-sm text-muted-foreground mt-1">Frequently used management tools</p>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickActions?.map((action) => (
            <Button
              key={action?.id}
              variant={action?.variant}
              onClick={() => onActionClick(action?.id)}
              iconName={action?.icon}
              iconPosition="left"
              className="h-auto p-4 flex-col items-start text-left space-y-2"
            >
              <div className="flex items-center space-x-2 w-full">
                <span className="font-medium">{action?.label}</span>
              </div>
              <span className="text-xs text-muted-foreground font-normal">
                {action?.description}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;