import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsCard = () => {
  const quickActions = [
    {
      id: 'pay-rent',
      title: 'Pay Rent',
      description: 'Make your monthly rent payment',
      icon: 'CreditCard',
      color: 'text-success bg-success/10 hover:bg-success/20',
      action: () => console.log('Pay rent clicked')
    },
    {
      id: 'maintenance',
      title: 'Request Maintenance',
      description: 'Report an issue or request repairs',
      icon: 'Wrench',
      color: 'text-warning bg-warning/10 hover:bg-warning/20',
      action: () => console.log('Maintenance request clicked')
    },
    {
      id: 'message',
      title: 'Message Landlord',
      description: 'Send a message to your landlord',
      icon: 'MessageSquare',
      color: 'text-primary bg-primary/10 hover:bg-primary/20',
      action: () => console.log('Message landlord clicked')
    },
    {
      id: 'documents',
      title: 'Upload Documents',
      description: 'Add documents to your vault',
      icon: 'Upload',
      color: 'text-secondary bg-secondary/10 hover:bg-secondary/20',
      action: () => console.log('Upload documents clicked')
    },
    {
      id: 'inspection',
      title: 'Schedule Inspection',
      description: 'Request a property inspection',
      icon: 'Search',
      color: 'text-accent bg-accent/10 hover:bg-accent/20',
      action: () => console.log('Schedule inspection clicked')
    },
    {
      id: 'emergency',
      title: 'Emergency Contact',
      description: 'Contact for urgent issues',
      icon: 'Phone',
      color: 'text-error bg-error/10 hover:bg-error/20',
      action: () => console.log('Emergency contact clicked')
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="Settings"
          iconPosition="left"
        >
          Customize
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className={`flex items-center space-x-3 p-4 rounded-lg border border-border transition-smooth ${action?.color}`}
          >
            <div className="flex-shrink-0">
              <Icon name={action?.icon} size={20} />
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="font-medium text-sm text-foreground">
                {action?.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {action?.description}
              </p>
            </div>
            <Icon name="ChevronRight" size={16} className="text-muted-foreground flex-shrink-0" />
          </button>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Need help?</span>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              iconName="HelpCircle"
              iconPosition="left"
            >
              FAQ
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="MessageCircle"
              iconPosition="left"
            >
              Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsCard;