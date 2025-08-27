import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AmenitiesForm = ({ formData, updateFormData }) => {
  const amenityCategories = [
    {
      title: 'Kitchen & Dining',
      amenities: [
        { key: 'dishwasher', label: 'Dishwasher', icon: 'Utensils' },
        { key: 'microwave', label: 'Microwave', icon: 'Zap' },
        { key: 'oven', label: 'Oven', icon: 'ChefHat' },
        { key: 'refrigerator', label: 'Refrigerator', icon: 'Snowflake' },
        { key: 'diningArea', label: 'Dining Area', icon: 'UtensilsCrossed' }
      ]
    },
    {
      title: 'Climate & Comfort',
      amenities: [
        { key: 'airConditioning', label: 'Air Conditioning', icon: 'Wind' },
        { key: 'heating', label: 'Heating', icon: 'Flame' },
        { key: 'ceiling_fans', label: 'Ceiling Fans', icon: 'Fan' },
        { key: 'fireplace', label: 'Fireplace', icon: 'Flame' }
      ]
    },
    {
      title: 'Laundry & Storage',
      amenities: [
        { key: 'laundry', label: 'Laundry Room', icon: 'Shirt' },
        { key: 'dryer', label: 'Dryer', icon: 'Wind' },
        { key: 'storage', label: 'Storage Space', icon: 'Package' },
        { key: 'walk_in_closet', label: 'Walk-in Closet', icon: 'Shirt' }
      ]
    },
    {
      title: 'Outdoor & Recreation',
      amenities: [
        { key: 'balcony', label: 'Balcony', icon: 'Home' },
        { key: 'garden', label: 'Garden', icon: 'Trees' },
        { key: 'pool', label: 'Swimming Pool', icon: 'Waves' },
        { key: 'gym', label: 'Gym/Fitness', icon: 'Dumbbell' },
        { key: 'bbq_area', label: 'BBQ Area', icon: 'Flame' }
      ]
    },
    {
      title: 'Security & Access',
      amenities: [
        { key: 'security_system', label: 'Security System', icon: 'Shield' },
        { key: 'intercom', label: 'Intercom', icon: 'Phone' },
        { key: 'secure_parking', label: 'Secure Parking', icon: 'Car' },
        { key: 'elevator', label: 'Elevator', icon: 'ArrowUp' }
      ]
    },
    {
      title: 'Technology & Connectivity',
      amenities: [
        { key: 'wifi', label: 'WiFi Ready', icon: 'Wifi' },
        { key: 'cable_tv', label: 'Cable TV Ready', icon: 'Tv' },
        { key: 'smart_home', label: 'Smart Home Features', icon: 'Smartphone' }
      ]
    }
  ];

  const handleAmenityChange = (amenityKey, checked) => {
    const currentAmenities = formData?.amenities || {};
    updateFormData('amenities', {
      ...currentAmenities,
      [amenityKey]: checked
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Property Amenities</h3>
      <div className="space-y-8">
        {amenityCategories?.map((category) => (
          <div key={category?.title}>
            <h4 className="font-medium text-foreground mb-4 flex items-center">
              {category?.title}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category?.amenities?.map((amenity) => (
                <div
                  key={amenity?.key}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={amenity?.icon} size={16} className="text-primary" />
                  </div>
                  
                  <Checkbox
                    label={amenity?.label}
                    checked={formData?.amenities?.[amenity?.key] || false}
                    onChange={(e) => handleAmenityChange(amenity?.key, e?.target?.checked)}
                    className="flex-1"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesForm;