import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll, className = '' }) => {
  const formatFilterLabel = (key, value) => {
    switch (key) {
      case 'priceRange':
        return `$${value?.min} - $${value?.max}`;
      case 'bedrooms':
        return `${value}+ bed${value > 1 ? 's' : ''}`;
      case 'bathrooms':
        return `${value}+ bath${value > 1 ? 's' : ''}`;
      case 'propertyType':
        return value;
      case 'location':
        return value;
      case 'radius':
        return `Within ${value}km`;
      case 'amenities':
        return Array.isArray(value) ? value?.join(', ') : value;
      case 'petFriendly':
        return 'Pet Friendly';
      case 'furnished':
        return 'Furnished';
      case 'parking':
        return 'Parking Available';
      default:
        return value;
    }
  };

  const filterEntries = Object.entries(activeFilters)?.filter(([key, value]) => {
    if (Array.isArray(value)) return value?.length > 0;
    if (typeof value === 'object' && value !== null) return Object.keys(value)?.length > 0;
    return value !== null && value !== undefined && value !== '';
  });

  if (filterEntries?.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <div className="flex flex-wrap gap-2">
        {filterEntries?.map(([key, value]) => (
          <div
            key={key}
            className="flex items-center bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm border border-primary/20"
          >
            <span className="mr-2">{formatFilterLabel(key, value)}</span>
            <button
              onClick={() => onRemoveFilter(key)}
              className="hover:bg-primary/20 rounded-full p-0.5 transition-smooth"
            >
              <Icon name="X" size={14} />
            </button>
          </div>
        ))}
      </div>
      {filterEntries?.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear all
        </Button>
      )}
      <div className="text-sm text-muted-foreground ml-2">
        {filterEntries?.length} filter{filterEntries?.length > 1 ? 's' : ''} applied
      </div>
    </div>
  );
};

export default FilterChips;