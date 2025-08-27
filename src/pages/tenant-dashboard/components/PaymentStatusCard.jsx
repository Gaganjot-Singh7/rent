import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentStatusCard = ({ paymentStatus, nextDueDate, amount }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'text-success bg-success/10 border-success/20';
      case 'due':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'overdue':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return 'CheckCircle';
      case 'due':
        return 'Clock';
      case 'overdue':
        return 'AlertCircle';
      default:
        return 'Calendar';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'paid':
        return 'Rent Paid';
      case 'due':
        return 'Payment Due';
      case 'overdue':
        return 'Payment Overdue';
      default:
        return 'No Payment Due';
    }
  };

  const getDaysUntilDue = () => {
    const today = new Date();
    const dueDate = new Date(nextDueDate);
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Payment Status</h3>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(paymentStatus)}`}>
          <Icon name={getStatusIcon(paymentStatus)} size={16} />
          <span>{getStatusText(paymentStatus)}</span>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div>
            <p className="text-sm text-muted-foreground">Next Payment</p>
            <p className="text-lg font-semibold text-foreground">
              ${amount?.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Due Date</p>
            <p className="text-sm font-medium text-foreground">{nextDueDate}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {getDaysUntilDue()}
            </p>
          </div>
        </div>

        {paymentStatus !== 'paid' && (
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              iconName="CreditCard"
              iconPosition="left"
              fullWidth
            >
              Pay Now
            </Button>
            <Button
              variant="outline"
              iconName="Calendar"
              iconPosition="left"
              fullWidth
            >
              Schedule Payment
            </Button>
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Payment Methods</span>
            <div className="flex items-center space-x-2">
              <Icon name="CreditCard" size={16} className="text-muted-foreground" />
              <Icon name="Smartphone" size={16} className="text-muted-foreground" />
              <Icon name="Building2" size={16} className="text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentStatusCard;