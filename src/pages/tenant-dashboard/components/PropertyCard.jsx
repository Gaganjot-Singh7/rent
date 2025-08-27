import React from 'react';

import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyCard = ({ property, landlord }) => {
  return (
    <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={property?.image}
          alt={property?.address}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <div className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
            Active Lease
          </div>
        </div>
      </div>
      <div className="p-4 md:p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
              {property?.address}
            </h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} />
                <span>Lease: {property?.leaseStart} - {property?.leaseEnd}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="DollarSign" size={16} />
                <span className="font-medium text-foreground">
                  ${property?.rent?.toLocaleString()}/month
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted rounded-lg mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
              <Icon name="User" size={20} color="white" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">{landlord?.name}</p>
              <p className="text-xs text-muted-foreground">{landlord?.role}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="MessageSquare"
            iconPosition="left"
          >
            Message
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="default"
            size="sm"
            iconName="CreditCard"
            iconPosition="left"
            fullWidth
          >
            Pay Rent
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Wrench"
            iconPosition="left"
            fullWidth
          >
            Maintenance
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;