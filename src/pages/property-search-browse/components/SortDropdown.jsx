import React, { useState, useRef, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ currentSort, onSortChange, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: 'relevance', label: 'Best Match', icon: 'Star' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'TrendingUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'TrendingDown' },
    { value: 'date-new', label: 'Newest First', icon: 'Clock' },
    { value: 'date-old', label: 'Oldest First', icon: 'History' },
    { value: 'distance', label: 'Distance', icon: 'MapPin' },
    { value: 'bedrooms', label: 'Bedrooms', icon: 'Bed' },
    { value: 'size', label: 'Property Size', icon: 'Square' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  const getCurrentSortLabel = () => {
    const current = sortOptions?.find(option => option?.value === currentSort);
    return current ? current?.label : 'Sort by';
  };

  const getCurrentSortIcon = () => {
    const current = sortOptions?.find(option => option?.value === currentSort);
    return current ? current?.icon : 'ArrowUpDown';
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        iconName={getCurrentSortIcon()}
        iconPosition="left"
        className="min-w-[140px] justify-between"
      >
        <span className="truncate">{getCurrentSortLabel()}</span>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="ml-2 flex-shrink-0"
        />
      </Button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-modal z-50 py-1">
          <div className="px-3 py-2 border-b border-border">
            <h4 className="text-sm font-medium text-popover-foreground">Sort by</h4>
          </div>
          
          {sortOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleSortSelect(option?.value)}
              className={`
                flex items-center w-full px-3 py-2 text-left hover:bg-muted transition-smooth
                ${currentSort === option?.value ? 'bg-primary/10 text-primary' : 'text-popover-foreground'}
              `}
            >
              <Icon 
                name={option?.icon} 
                size={16} 
                className="mr-3 flex-shrink-0"
              />
              <span className="text-sm">{option?.label}</span>
              {currentSort === option?.value && (
                <Icon 
                  name="Check" 
                  size={16} 
                  className="ml-auto flex-shrink-0"
                />
              )}
            </button>
          ))}

          <div className="px-3 py-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Showing results sorted by {getCurrentSortLabel()?.toLowerCase()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;