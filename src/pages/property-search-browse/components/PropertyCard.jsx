import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PropertyCard = ({ property, onSave, onUnsave, className = '' }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(property?.isSaved || false);

  const handleSaveToggle = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    if (isSaved) {
      onUnsave?.(property?.id);
      setIsSaved(false);
    } else {
      onSave?.(property?.id);
      setIsSaved(true);
    }
  };

  const nextImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property?.images?.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property?.images?.length - 1 : prev - 1
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(price);
  };

  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-success text-success-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'unavailable':
        return 'bg-error text-error-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border shadow-card hover:shadow-modal transition-smooth overflow-hidden ${className}`}>
      <Link to={`/property/${property?.id}`} className="block">
        {/* Image Gallery */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <Image
            src={property?.images?.[currentImageIndex]}
            alt={`${property?.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Image Navigation */}
          {property?.images?.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-smooth"
              >
                <Icon name="ChevronLeft" size={16} color="white" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-smooth"
              >
                <Icon name="ChevronRight" size={16} color="white" />
              </button>

              {/* Image Indicators */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                {property?.images?.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-smooth ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Save Button */}
          <button
            onClick={handleSaveToggle}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-smooth"
          >
            <Icon 
              name={isSaved ? "Heart" : "Heart"} 
              size={16} 
              className={isSaved ? "text-error fill-current" : "text-muted-foreground"}
            />
          </button>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {property?.hasVirtualTour && (
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                Virtual Tour
              </span>
            )}
            {property?.featured && (
              <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                Featured
              </span>
            )}
          </div>

          {/* Availability Status */}
          <div className="absolute bottom-3 left-3">
            <span className={`px-2 py-1 rounded text-xs font-medium ${getAvailabilityColor(property?.availability)}`}>
              {property?.availability?.charAt(0)?.toUpperCase() + property?.availability?.slice(1)}
            </span>
          </div>
        </div>

        {/* Property Details */}
        <div className="p-4">
          {/* Price and Title */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-semibold text-lg text-foreground line-clamp-1">
                {property?.title}
              </h3>
              <div className="text-right">
                <div className="text-xl font-bold text-primary">
                  {formatPrice(property?.price)}
                </div>
                <div className="text-sm text-muted-foreground">
                  per {property?.rentPeriod}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground flex items-center">
              <Icon name="MapPin" size={14} className="mr-1" />
              {property?.address}
            </p>
          </div>

          {/* Property Features */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Icon name="Bed" size={16} className="mr-1" />
                <span>{property?.bedrooms}</span>
              </div>
              <div className="flex items-center">
                <Icon name="Bath" size={16} className="mr-1" />
                <span>{property?.bathrooms}</span>
              </div>
              <div className="flex items-center">
                <Icon name="Car" size={16} className="mr-1" />
                <span>{property?.parking}</span>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {property?.propertyType}
            </div>
          </div>

          {/* Amenities */}
          {property?.amenities && property?.amenities?.length > 0 && (
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {property?.amenities?.slice(0, 3)?.map((amenity, index) => (
                  <span
                    key={index}
                    className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs"
                  >
                    {amenity}
                  </span>
                ))}
                {property?.amenities?.length > 3 && (
                  <span className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs">
                    +{property?.amenities?.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Available Date */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Available: {new Date(property.availableDate)?.toLocaleDateString('en-AU')}
            </span>
            {property?.distance && (
              <span className="text-muted-foreground">
                {property?.distance}km away
              </span>
            )}
          </div>
        </div>
      </Link>
      {/* Action Buttons */}
      <div className="px-4 pb-4 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          iconName="Phone"
          iconPosition="left"
        >
          Contact
        </Button>
        <Button
          variant="default"
          size="sm"
          className="flex-1"
          iconName="Calendar"
          iconPosition="left"
        >
          Inspect
        </Button>
      </div>
    </div>
  );
};

export default PropertyCard;