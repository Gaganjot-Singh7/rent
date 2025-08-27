import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MaintenanceRequestsCard = ({ requests }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedRequests = showAll ? requests : requests?.slice(0, 2);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10 border-success/20';
      case 'in-progress':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'pending':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'cancelled':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'in-progress':
        return 'Clock';
      case 'pending':
        return 'AlertCircle';
      case 'cancelled':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-AU', {
      day: '2-digit',
      month: 'short'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Maintenance Requests</h3>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
        >
          New Request
        </Button>
      </div>
      {displayedRequests?.length > 0 ? (
        <div className="space-y-4">
          {displayedRequests?.map((request) => (
            <div
              key={request?.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-smooth"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-foreground text-sm">
                      {request?.title}
                    </h4>
                    <span className={`text-xs font-medium capitalize ${getPriorityColor(request?.priority)}`}>
                      {request?.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {request?.description}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>#{request?.id}</span>
                    <span>{formatDate(request?.createdAt)}</span>
                    {request?.assignedTo && (
                      <span>Assigned to {request?.assignedTo}</span>
                    )}
                  </div>
                </div>
                <div className={`flex items-center space-x-2 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(request?.status)}`}>
                  <Icon name={getStatusIcon(request?.status)} size={12} />
                  <span className="capitalize">{request?.status?.replace('-', ' ')}</span>
                </div>
              </div>

              {request?.images && request?.images?.length > 0 && (
                <div className="flex space-x-2 mb-3">
                  {request?.images?.slice(0, 3)?.map((image, index) => (
                    <div key={index} className="relative w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`Maintenance issue ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {request?.images?.length > 3 && (
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">
                        +{request?.images?.length - 3}
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={14} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{request?.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageSquare"
                    iconPosition="left"
                  >
                    Chat
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8"
                  >
                    <Icon name="MoreVertical" size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Icon name="Wrench" size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground mb-4">No maintenance requests</p>
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
          >
            Create First Request
          </Button>
        </div>
      )}
      {requests?.length > 2 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            fullWidth
          >
            {showAll ? 'Show Less' : `View All ${requests?.length} Requests`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default MaintenanceRequestsCard;