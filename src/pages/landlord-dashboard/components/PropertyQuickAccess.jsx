import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyQuickAccess = ({ properties, onPropertySelect }) => {
  const getOccupancyColor = (status) => {
    switch (status) {
      case 'occupied': return 'bg-success text-success-foreground';
      case 'vacant': return 'bg-warning text-warning-foreground';
      case 'maintenance': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getOccupancyIcon = (status) => {
    switch (status) {
      case 'occupied': return 'Users';
      case 'vacant': return 'Home';
      case 'maintenance': return 'Wrench';
      default: return 'Building2';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">My Properties</h3>
          <Button variant="ghost" size="sm" iconName="Plus" iconPosition="left">
            Add Property
          </Button>
        </div>
      </div>
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {properties?.map((property) => (
          <div
            key={property?.id}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer"
            onClick={() => onPropertySelect(property)}
          >
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={property?.image}
                alt={property?.address}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{property?.address}</h4>
              <p className="text-sm text-muted-foreground">{property?.type} • {property?.bedrooms} bed</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getOccupancyColor(property?.status)}`}>
                  <Icon name={getOccupancyIcon(property?.status)} size={12} className="mr-1" />
                  {property?.status?.charAt(0)?.toUpperCase() + property?.status?.slice(1)}
                </span>
                <span className="text-sm font-medium text-foreground">${property?.rent}/month</span>
              </div>
            </div>
            <div className="flex flex-col items-end space-y-1">
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Icon name="MoreVertical" size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-border">
        <Button variant="outline" className="w-full" iconName="Building2" iconPosition="left">
          View All Properties
        </Button>
      </div>
    </div>
  );
};

export default PropertyQuickAccess;