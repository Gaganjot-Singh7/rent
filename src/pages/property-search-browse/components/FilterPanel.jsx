import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  onApplyFilters, 
  onClearFilters,
  className = '' 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const propertyTypes = [
    'Apartment',
    'House',
    'Townhouse',
    'Studio',
    'Villa',
    'Duplex'
  ];

  const amenities = [
    'Air Conditioning',
    'Balcony',
    'Gym',
    'Pool',
    'Parking',
    'Garden',
    'Dishwasher',
    'Laundry',
    'Internet',
    'Security'
  ];

  const handleLocalFilterChange = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handlePriceRangeChange = (type, value) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev?.priceRange,
        [type]: parseInt(value) || 0
      }
    }));
  };

  const handleAmenityToggle = (amenity) => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: prev?.amenities?.includes(amenity)
        ? prev?.amenities?.filter(a => a !== amenity)
        : [...(prev?.amenities || []), amenity]
    }));
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApplyFilters?.(localFilters);
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      priceRange: { min: 0, max: 5000 },
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
      amenities: [],
      petFriendly: false,
      furnished: false,
      parking: false,
      radius: 10
    };
    setLocalFilters(clearedFilters);
    onClearFilters?.(clearedFilters);
  };

  const FilterSection = ({ title, children, defaultOpen = true }) => {
    const [isExpanded, setIsExpanded] = useState(defaultOpen);

    return (
      <div className="border-b border-border pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left mb-3"
        >
          <h3 className="font-medium text-foreground">{title}</h3>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground"
          />
        </button>
        {isExpanded && children}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Filter Panel */}
      <div className={`
        fixed lg:relative
        ${isOpen ? 'bottom-0' : '-bottom-full lg:bottom-auto'}
        left-0 right-0 lg:left-auto lg:right-auto
        bg-card border-t lg:border-t-0 lg:border border-border
        rounded-t-lg lg:rounded-lg
        shadow-modal lg:shadow-card
        z-50 lg:z-auto
        transition-all duration-300 ease-in-out
        max-h-[80vh] lg:max-h-none
        overflow-hidden
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border lg:hidden">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Filter Content */}
        <div className="p-4 overflow-y-auto max-h-[calc(80vh-120px)] lg:max-h-none">
          {/* Price Range */}
          <FilterSection title="Price Range">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="number"
                  label="Min Price"
                  placeholder="0"
                  value={localFilters?.priceRange?.min || ''}
                  onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  label="Max Price"
                  placeholder="5000"
                  value={localFilters?.priceRange?.max || ''}
                  onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                />
              </div>
              <div className="text-sm text-muted-foreground">
                Weekly rent in AUD
              </div>
            </div>
          </FilterSection>

          {/* Bedrooms & Bathrooms */}
          <FilterSection title="Rooms">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Bedrooms
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4]?.map(num => (
                    <Button
                      key={num}
                      variant={localFilters?.bedrooms === num ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleLocalFilterChange('bedrooms', num)}
                      className="aspect-square"
                    >
                      {num}+
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Bathrooms
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4]?.map(num => (
                    <Button
                      key={num}
                      variant={localFilters?.bathrooms === num ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleLocalFilterChange('bathrooms', num)}
                      className="aspect-square"
                    >
                      {num}+
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </FilterSection>

          {/* Property Type */}
          <FilterSection title="Property Type">
            <div className="grid grid-cols-2 gap-2">
              {propertyTypes?.map(type => (
                <Button
                  key={type}
                  variant={localFilters?.propertyType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleLocalFilterChange('propertyType', type)}
                >
                  {type}
                </Button>
              ))}
            </div>
          </FilterSection>

          {/* Search Radius */}
          <FilterSection title="Search Radius">
            <div className="space-y-3">
              <Input
                type="range"
                label={`Within ${localFilters?.radius || 10}km`}
                min="1"
                max="50"
                value={localFilters?.radius || 10}
                onChange={(e) => handleLocalFilterChange('radius', parseInt(e?.target?.value))}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1km</span>
                <span>50km</span>
              </div>
            </div>
          </FilterSection>

          {/* Amenities */}
          <FilterSection title="Amenities">
            <div className="grid grid-cols-2 gap-2">
              {amenities?.map(amenity => (
                <Checkbox
                  key={amenity}
                  label={amenity}
                  checked={localFilters?.amenities?.includes(amenity) || false}
                  onChange={() => handleAmenityToggle(amenity)}
                />
              ))}
            </div>
          </FilterSection>

          {/* Additional Options */}
          <FilterSection title="Additional Options">
            <div className="space-y-3">
              <Checkbox
                label="Pet Friendly"
                checked={localFilters?.petFriendly || false}
                onChange={(e) => handleLocalFilterChange('petFriendly', e?.target?.checked)}
              />
              <Checkbox
                label="Furnished"
                checked={localFilters?.furnished || false}
                onChange={(e) => handleLocalFilterChange('furnished', e?.target?.checked)}
              />
              <Checkbox
                label="Parking Available"
                checked={localFilters?.parking || false}
                onChange={(e) => handleLocalFilterChange('parking', e?.target?.checked)}
              />
            </div>
          </FilterSection>
        </div>

        {/* Action Buttons */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleClear}
              className="flex-1"
            >
              Clear All
            </Button>
            <Button
              variant="default"
              onClick={handleApply}
              className="flex-1"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;