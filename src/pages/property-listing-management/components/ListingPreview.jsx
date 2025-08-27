import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ListingPreview = ({ formData }) => {
  const primaryImage = formData?.images?.find(img => img?.isPrimary) || formData?.images?.[0];
  const imageCount = formData?.images?.length || 0;
  
  const formatAddress = () => {
    if (!formData?.address) return 'Property Address';
    const { street, suburb, state } = formData?.address;
    return `${street || ''}, ${suburb || ''}, ${state || ''}`?.replace(/^,\s*|,\s*$/g, '');
  };

  const getPropertyTypeLabel = () => {
    const types = {
      apartment: 'Apartment',
      house: 'House',
      townhouse: 'Townhouse',
      studio: 'Studio',
      duplex: 'Duplex',
      villa: 'Villa'
    };
    return types?.[formData?.propertyType] || 'Property';
  };

  const getBedroomLabel = () => {
    if (formData?.bedrooms === '0') return 'Studio';
    if (formData?.bedrooms === '1') return '1 Bed';
    return `${formData?.bedrooms} Beds`;
  };

  const getBathroomLabel = () => {
    if (formData?.bathrooms === '1') return '1 Bath';
    return `${formData?.bathrooms} Baths`;
  };

  const getSelectedAmenities = () => {
    if (!formData?.amenities) return [];
    
    const amenityLabels = {
      airConditioning: 'Air Con',
      dishwasher: 'Dishwasher',
      pool: 'Pool',
      gym: 'Gym',
      balcony: 'Balcony',
      parking: 'Parking',
      laundry: 'Laundry',
      garden: 'Garden'
    };
    
    return Object.entries(formData?.amenities)?.filter(([key, value]) => value)?.map(([key]) => amenityLabels?.[key] || key)?.slice(0, 6); // Show max 6 amenities
  };

  const selectedAmenities = getSelectedAmenities();

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden sticky top-6">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground flex items-center">
          <Icon name="Eye" size={18} className="mr-2" />
          Live Preview
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          How your listing will appear to tenants
        </p>
      </div>
      {/* Property Card Preview */}
      <div className="p-4">
        <div className="bg-background rounded-lg border border-border overflow-hidden shadow-card">
          {/* Property Image */}
          <div className="relative aspect-video bg-muted">
            {primaryImage ? (
              <Image
                src={primaryImage?.url}
                alt="Property preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Icon name="ImageIcon" size={32} className="text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No image uploaded</p>
                </div>
              </div>
            )}
            
            {/* Image Count Badge */}
            {imageCount > 0 && (
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center">
                <Icon name="Camera" size={12} className="mr-1" />
                {imageCount}
              </div>
            )}
            
            {/* Price Badge */}
            {formData?.weeklyRent && (
              <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-md font-semibold">
                ${formData?.weeklyRent}/week
              </div>
            )}
          </div>

          {/* Property Details */}
          <div className="p-4">
            {/* Title */}
            <h4 className="font-semibold text-foreground mb-2 line-clamp-2">
              {formData?.title || `${getPropertyTypeLabel()} for Rent`}
            </h4>

            {/* Address */}
            <p className="text-sm text-muted-foreground mb-3 flex items-center">
              <Icon name="MapPin" size={14} className="mr-1 flex-shrink-0" />
              {formatAddress()}
            </p>

            {/* Property Features */}
            <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
              {formData?.bedrooms && (
                <div className="flex items-center">
                  <Icon name="Bed" size={14} className="mr-1" />
                  {getBedroomLabel()}
                </div>
              )}
              
              {formData?.bathrooms && (
                <div className="flex items-center">
                  <Icon name="Bath" size={14} className="mr-1" />
                  {getBathroomLabel()}
                </div>
              )}
              
              {formData?.parking && formData?.parking !== '0' && (
                <div className="flex items-center">
                  <Icon name="Car" size={14} className="mr-1" />
                  {formData?.parking} Car
                </div>
              )}
            </div>

            {/* Property Type & Size */}
            <div className="flex items-center justify-between mb-3 text-sm">
              <span className="bg-muted px-2 py-1 rounded text-muted-foreground">
                {getPropertyTypeLabel()}
              </span>
              
              {formData?.floorArea && (
                <span className="text-muted-foreground">
                  {formData?.floorArea} sqm
                </span>
              )}
            </div>

            {/* Amenities */}
            {selectedAmenities?.length > 0 && (
              <div className="mb-3">
                <div className="flex flex-wrap gap-1">
                  {selectedAmenities?.map((amenity, index) => (
                    <span
                      key={index}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Description Preview */}
            {formData?.description && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {formData?.description}
              </p>
            )}

            {/* Availability */}
            {formData?.availability?.type && (
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-muted-foreground">Available:</span>
                <span className="font-medium text-foreground">
                  {formData?.availability?.type === 'immediate' ?'Now' 
                    : formData?.availability?.date || 'TBD'
                  }
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                iconName="Heart"
                iconPosition="left"
              >
                Save
              </Button>
              
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                iconName="MessageSquare"
                iconPosition="left"
              >
                Inquire
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Preview Actions */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1"
            iconName="Smartphone"
            iconPosition="left"
          >
            Mobile View
          </Button>
          
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1"
            iconName="Monitor"
            iconPosition="left"
          >
            Desktop View
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Preview updates automatically as you edit
        </p>
      </div>
    </div>
  );
};

export default ListingPreview;