import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      icon: 'Shield',
      title: 'Australian Compliant',
      description: 'Follows all Australian tenancy laws'
    },
    {
      icon: 'Lock',
      title: 'Bank-Level Security',
      description: '256-bit SSL encryption'
    },
    {
      icon: 'Award',
      title: 'Verified Platform',
      description: 'ACCC registered business'
    }
  ];

  return (
    <div className="bg-muted/50 rounded-lg p-6 mt-8">
      <h3 className="text-sm font-medium text-foreground mb-4 text-center">
        Trusted by thousands of Australians
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {trustBadges?.map((badge, index) => (
          <div key={index} className="text-center">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name={badge?.icon} size={20} className="text-primary" />
            </div>
            <h4 className="text-xs font-medium text-foreground">{badge?.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">{badge?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSignals;