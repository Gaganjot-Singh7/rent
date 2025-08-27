import React from 'react';
import Icon from '../../../components/AppIcon';

const UserTypeSelector = ({ selectedType, onTypeChange }) => {
  const userTypes = [
    {
      id: 'tenant',
      label: 'I\'m a Tenant',
      description: 'Looking for a place to rent',
      icon: 'User'
    },
    {
      id: 'landlord',
      label: 'I\'m a Landlord',
      description: 'I have properties to rent',
      icon: 'Building2'
    }
  ];

  return (
    <div className="space-y-3 mb-6">
      <label className="block text-sm font-medium text-foreground mb-3">
        I am a... <span className="text-error">*</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {userTypes?.map((type) => (
          <div
            key={type?.id}
            onClick={() => onTypeChange(type?.id)}
            className={`relative p-4 border-2 rounded-lg cursor-pointer transition-smooth hover:border-primary/50 ${
              selectedType === type?.id
                ? 'border-primary bg-primary/5' :'border-border bg-card'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                selectedType === type?.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                <Icon name={type?.icon} size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground">{type?.label}</h3>
                <p className="text-sm text-muted-foreground">{type?.description}</p>
              </div>
            </div>
            {selectedType === type?.id && (
              <div className="absolute top-2 right-2">
                <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={12} color="white" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserTypeSelector;