import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities, notifications }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'payment': return 'CreditCard';
      case 'maintenance': return 'Wrench';
      case 'application': return 'FileText';
      case 'message': return 'MessageSquare';
      case 'lease': return 'FileSignature';
      case 'inspection': return 'Eye';
      default: return 'Bell';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'payment': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'application': return 'text-primary';
      case 'message': return 'text-secondary';
      case 'lease': return 'text-accent';
      case 'inspection': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-error bg-error/5';
      case 'medium': return 'border-l-warning bg-warning/5';
      case 'low': return 'border-l-success bg-success/5';
      default: return 'border-l-muted bg-muted/5';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Urgent Notifications */}
      {notifications && notifications?.length > 0 && (
        <div className="bg-card border border-border rounded-lg shadow-card">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Urgent Notifications</h3>
              <Button variant="ghost" size="sm" iconName="Bell" iconPosition="left">
                View All
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {notifications?.slice(0, 3)?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-3 rounded-lg border-l-4 ${getPriorityColor(notification?.priority)}`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    notification?.priority === 'high' ? 'bg-error/10' : 
                    notification?.priority === 'medium' ? 'bg-warning/10' : 'bg-success/10'
                  }`}>
                    <Icon 
                      name={getActivityIcon(notification?.type)} 
                      size={16} 
                      className={
                        notification?.priority === 'high' ? 'text-error' : 
                        notification?.priority === 'medium' ? 'text-warning' : 'text-success'
                      }
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground text-sm">{notification?.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{notification?.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatTimestamp(notification?.timestamp)}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="w-6 h-6">
                    <Icon name="X" size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" iconName="Clock" iconPosition="left">
              View History
            </Button>
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {activities?.map((activity) => (
              <div key={activity?.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center flex-shrink-0">
                  <Icon 
                    name={getActivityIcon(activity?.type)} 
                    size={16} 
                    className={getActivityColor(activity?.type)}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground text-sm truncate">
                      {activity?.title}
                    </h4>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {formatTimestamp(activity?.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {activity?.description}
                  </p>
                  {activity?.property && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity?.property}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;