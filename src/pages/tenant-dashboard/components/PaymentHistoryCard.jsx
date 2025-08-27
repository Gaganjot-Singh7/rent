import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentHistoryCard = ({ payments }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedPayments = showAll ? payments : payments?.slice(0, 3);

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'pending':
        return 'text-warning';
      case 'failed':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getPaymentStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'failed':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-AU', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Payment History</h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Export
        </Button>
      </div>
      <div className="space-y-3">
        {displayedPayments?.map((payment) => (
          <div
            key={payment?.id}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-smooth"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                payment?.status === 'completed' ? 'bg-success/10' : 
                payment?.status === 'pending' ? 'bg-warning/10' : 'bg-error/10'
              }`}>
                <Icon 
                  name={getPaymentStatusIcon(payment?.status)} 
                  size={16} 
                  className={getPaymentStatusColor(payment?.status)}
                />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">
                  ${payment?.amount?.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(payment?.date)} • {payment?.method}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-xs font-medium capitalize ${getPaymentStatusColor(payment?.status)}`}>
                {payment?.status}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
              >
                <Icon name="Download" size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {payments?.length > 3 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            fullWidth
          >
            {showAll ? 'Show Less' : `View All ${payments?.length} Payments`}
          </Button>
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-foreground">
              ${payments?.filter(p => p?.status === 'completed')?.reduce((sum, p) => sum + p?.amount, 0)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Paid</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {payments?.filter(p => p?.status === 'completed')?.length}
            </p>
            <p className="text-xs text-muted-foreground">Payments Made</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistoryCard;