import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const location = useLocation();

  // Mock notifications based on user role and context
  useEffect(() => {
    const userRole = location?.pathname?.includes('landlord') ? 'landlord' : 'tenant';
    
    const mockNotifications = userRole === 'landlord' ? [
      {
        id: 1,
        type: 'payment',
        title: 'Rent Payment Received',
        message: 'John Doe has paid rent for Unit 2A',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        read: false,
        priority: 'normal',
        icon: 'CreditCard'
      },
      {
        id: 2,
        type: 'maintenance',
        title: 'Maintenance Request',
        message: 'New maintenance request for Unit 1B - Plumbing issue',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        read: false,
        priority: 'high',
        icon: 'Wrench'
      },
      {
        id: 3,
        type: 'application',
        title: 'New Rental Application',
        message: 'Sarah Smith applied for Unit 3C',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: true,
        priority: 'normal',
        icon: 'FileText'
      }
    ] : [
      {
        id: 1,
        type: 'payment',
        title: 'Rent Due Reminder',
        message: 'Your rent payment is due in 3 days',
        timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
        read: false,
        priority: 'high',
        icon: 'CreditCard'
      },
      {
        id: 2,
        type: 'maintenance',
        title: 'Maintenance Update',
        message: 'Your maintenance request has been scheduled for tomorrow',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
        read: false,
        priority: 'normal',
        icon: 'Wrench'
      },
      {
        id: 3,
        type: 'message',
        title: 'Message from Landlord',
        message: 'Property inspection scheduled for next week',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        read: true,
        priority: 'normal',
        icon: 'MessageSquare'
      }
    ];

    setNotifications(mockNotifications);

    // Mock contextual alerts based on current page
    const contextualAlerts = getContextualAlerts();
    setAlerts(contextualAlerts);
  }, [location?.pathname]);

  const getContextualAlerts = () => {
    switch (location?.pathname) {
      case '/landlord-dashboard':
        return [
          {
            id: 'payment-overdue',
            type: 'warning',
            title: 'Overdue Payments',
            message: '2 tenants have overdue rent payments',
            action: 'View Details',
            onAction: () => console.log('View overdue payments')
          }
        ];
      
      case '/tenant-dashboard':
        return [
          {
            id: 'rent-due',
            type: 'warning',
            title: 'Rent Due Soon',
            message: 'Your rent payment is due in 3 days',
            action: 'Pay Now',
            onAction: () => console.log('Pay rent')
          }
        ];
      
      case '/property-listing-management':
        return [
          {
            id: 'listing-performance',
            type: 'info',
            title: 'Listing Performance',
            message: 'Your property at 123 Main St has received 15 views this week',
            action: 'View Analytics',
            onAction: () => console.log('View analytics')
          }
        ];
      
      default:
        return [];
    }
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(n => 
        n?.id === notificationId ? { ...n, read: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev?.map(n => ({ ...n, read: true }))
    );
  };

  const dismissAlert = (alertId) => {
    setAlerts(prev => prev?.filter(a => a?.id !== alertId));
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'normal': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getAlertStyles = (type) => {
    switch (type) {
      case 'success':
        return 'bg-success/10 border-success/20 text-success-foreground';
      case 'warning':
        return 'bg-warning/10 border-warning/20 text-warning-foreground';
      case 'error':
        return 'bg-error/10 border-error/20 text-error-foreground';
      case 'info':
      default:
        return 'bg-primary/10 border-primary/20 text-primary-foreground';
    }
  };

  return (
    <>
      {/* Contextual Alerts */}
      {alerts?.length > 0 && (
        <div className="space-y-3 mb-6">
          {alerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`flex items-center justify-between p-4 rounded-lg border transition-smooth ${getAlertStyles(alert?.type)}`}
            >
              <div className="flex items-start space-x-3">
                <Icon 
                  name={alert?.type === 'warning' ? 'AlertTriangle' : alert?.type === 'error' ? 'AlertCircle' : 'Info'} 
                  size={20} 
                  className="mt-0.5 flex-shrink-0"
                />
                <div>
                  <h4 className="font-medium text-sm">{alert?.title}</h4>
                  <p className="text-sm opacity-90 mt-1">{alert?.message}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                {alert?.action && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={alert?.onAction}
                    className="text-current hover:bg-current/10"
                  >
                    {alert?.action}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => dismissAlert(alert?.id)}
                  className="text-current hover:bg-current/10 w-8 h-8"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Notification Bell (for Header integration) */}
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsNotificationPanelOpen(!isNotificationPanelOpen)}
          className="relative"
        >
          <Icon name="Bell" size={20} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full text-xs flex items-center justify-center text-error-foreground font-medium">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>

        {/* Notification Panel */}
        {isNotificationPanelOpen && (
          <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-50 max-h-96 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold text-popover-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Mark all read
                </Button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications?.length > 0 ? (
                notifications?.map((notification) => (
                  <div
                    key={notification?.id}
                    className={`flex items-start space-x-3 p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-smooth cursor-pointer ${
                      !notification?.read ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => markAsRead(notification?.id)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      notification?.priority === 'high' ? 'bg-error/10' : 'bg-primary/10'
                    }`}>
                      <Icon 
                        name={notification?.icon} 
                        size={16} 
                        className={notification?.priority === 'high' ? 'text-error' : 'text-primary'}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm text-popover-foreground truncate">
                          {notification?.title}
                        </h4>
                        {!notification?.read && (
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 ml-2"></div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {notification?.message}
                      </p>
                      <p className={`text-xs mt-2 ${getPriorityColor(notification?.priority)}`}>
                        {formatTimestamp(notification?.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <Icon name="Bell" size={32} className="mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No notifications</p>
                </div>
              )}
            </div>

            {notifications?.length > 0 && (
              <div className="p-3 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-center"
                  onClick={() => console.log('View all notifications')}
                >
                  View All Notifications
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default NotificationSystem;