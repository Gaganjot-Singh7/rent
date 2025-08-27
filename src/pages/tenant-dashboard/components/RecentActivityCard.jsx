import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivityCard = ({ activities }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedActivities = showAll ? activities : activities?.slice(0, 5);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'payment':
        return 'CreditCard';
      case 'message':
        return 'MessageSquare';
      case 'maintenance':
        return 'Wrench';
      case 'document':
        return 'FileText';
      case 'notice':
        return 'Bell';
      case 'inspection':
        return 'Search';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'payment':
        return 'text-success bg-success/10';
      case 'message':
        return 'text-primary bg-primary/10';
      case 'maintenance':
        return 'text-warning bg-warning/10';
      case 'document':
        return 'text-secondary bg-secondary/10';
      case 'notice':
        return 'text-accent bg-accent/10';
      case 'inspection':
        return 'text-muted-foreground bg-muted/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diff = now - activityTime;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return activityTime?.toLocaleDateString('en-AU', {
      day: '2-digit',
      month: 'short'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
        >
          Refresh
        </Button>
      </div>
      {displayedActivities?.length > 0 ? (
        <div className="space-y-3">
          {displayedActivities?.map((activity) => (
            <div
              key={activity?.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/30 transition-smooth"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-medium">{activity?.title}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {activity?.description}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-muted-foreground">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                  {activity?.actionRequired && (
                    <span className="text-xs font-medium text-warning bg-warning/10 px-2 py-1 rounded-full">
                      Action Required
                    </span>
                  )}
                </div>
              </div>
              {activity?.actionable && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 flex-shrink-0"
                >
                  <Icon name="ChevronRight" size={14} />
                </Button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Icon name="Activity" size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No recent activity</p>
        </div>
      )}
      {activities?.length > 5 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            fullWidth
          >
            {showAll ? 'Show Less' : `View All ${activities?.length} Activities`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecentActivityCard;