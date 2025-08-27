import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LocationMap = ({ formData, updateFormData, errors }) => {
  const [mapLoaded, setMapLoaded] = useState(true);
  const [isValidatingAddress, setIsValidatingAddress] = useState(false);

  // Mock coordinates for Sydney CBD
  const defaultCoordinates = {
    lat: -33.8688,
    lng: 151.2093
  };

  const coordinates = formData?.coordinates || defaultCoordinates;
  const fullAddress = formData?.address ? 
    `${formData?.address?.street}, ${formData?.address?.suburb}, ${formData?.address?.state} ${formData?.address?.postcode}` : 
    'Sydney NSW 2000';

  const validateAddress = async () => {
    setIsValidatingAddress(true);
    
    // Mock address validation
    setTimeout(() => {
      updateFormData('coordinates', {
        lat: -33.8688 + (Math.random() - 0.5) * 0.01,
        lng: 151.2093 + (Math.random() - 0.5) * 0.01
      });
      setIsValidatingAddress(false);
    }, 1500);
  };

  const handleCoordinateChange = (field, value) => {
    updateFormData('coordinates', {
      ...coordinates,
      [field]: parseFloat(value) || 0
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Property Location</h3>
      <div className="space-y-6">
        {/* Address Validation */}
        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="MapPin" size={20} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Current Address</p>
              <p className="text-sm text-muted-foreground">{fullAddress}</p>
            </div>
          </div>
          
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={validateAddress}
            loading={isValidatingAddress}
            iconName="Search"
            iconPosition="left"
          >
            Validate
          </Button>
        </div>

        {/* Interactive Map */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground">Map Location</h4>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Info" size={14} />
              <span>Click on map to adjust pin location</span>
            </div>
          </div>
          
          <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
            {mapLoaded ? (
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Property Location"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${coordinates?.lat},${coordinates?.lng}&z=16&output=embed`}
                className="border-0"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Loading map...</p>
                </div>
              </div>
            )}
            
            {/* Map Controls Overlay */}
            <div className="absolute top-4 right-4 space-y-2">
              <Button
                type="button"
                size="icon"
                variant="secondary"
                onClick={() => window.open(`https://maps.google.com?q=${coordinates?.lat},${coordinates?.lng}`, '_blank')}
                title="Open in Google Maps"
              >
                <Icon name="ExternalLink" size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Manual Coordinates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            label="Latitude"
            type="number"
            step="0.000001"
            placeholder="-33.8688"
            value={coordinates?.lat || ''}
            onChange={(e) => handleCoordinateChange('lat', e?.target?.value)}
            error={errors?.coordinates?.lat}
            description="Decimal degrees (e.g., -33.8688)"
          />
          
          <Input
            label="Longitude"
            type="number"
            step="0.000001"
            placeholder="151.2093"
            value={coordinates?.lng || ''}
            onChange={(e) => handleCoordinateChange('lng', e?.target?.value)}
            error={errors?.coordinates?.lng}
            description="Decimal degrees (e.g., 151.2093)"
          />
        </div>

        {/* Nearby Amenities */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Nearby Amenities</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: 'Train', label: 'Central Station', distance: '0.8 km' },
              { icon: 'ShoppingBag', label: 'Westfield Sydney', distance: '0.3 km' },
              { icon: 'GraduationCap', label: 'University of Sydney', distance: '2.1 km' },
              { icon: 'Hospital', label: 'Sydney Hospital', distance: '0.5 km' },
              { icon: 'Coffee', label: 'Cafes & Restaurants', distance: '0.1 km' },
              { icon: 'Trees', label: 'Hyde Park', distance: '0.4 km' }
            ]?.map((amenity, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={amenity?.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {amenity?.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {amenity?.distance}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location Notes */}
        <div>
          <Input
            label="Location Notes"
            type="text"
            placeholder="Additional location information (e.g., near bus stop, quiet street)"
            value={formData?.locationNotes || ''}
            onChange={(e) => updateFormData('locationNotes', e?.target?.value)}
            description="Optional notes about the property's location and surroundings"
          />
        </div>
      </div>
    </div>
  );
};

export default LocationMap;