import React, { useState, useRef, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SearchBar = ({ onSearch, onLocationSearch, className = '' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches] = useState([
    'Melbourne CBD',
    'South Yarra',
    'Fitzroy',
    'Richmond'
  ]);
  const searchRef = useRef(null);

  const popularAreas = [
    'Melbourne CBD',
    'South Yarra',
    'Fitzroy',
    'Richmond',
    'St Kilda',
    'Carlton',
    'Prahran',
    'Collingwood'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLocationChange = (value) => {
    setLocationQuery(value);
    
    if (value?.length > 2) {
      const filtered = popularAreas?.filter(area =>
        area?.toLowerCase()?.includes(value?.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setLocationQuery(suggestion);
    setShowSuggestions(false);
    onLocationSearch?.(suggestion);
  };

  const handleSearch = () => {
    onSearch?.({ query: searchQuery, location: locationQuery });
    setShowSuggestions(false);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <div className="flex flex-col md:flex-row gap-3 p-4 bg-card rounded-lg border border-border shadow-card">
        {/* Location Search */}
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="Enter suburb, city or postcode"
            value={locationQuery}
            onChange={(e) => handleLocationChange(e?.target?.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => {
              if (locationQuery?.length > 2) setShowSuggestions(true);
            }}
            className="pr-10"
          />
          <Icon 
            name="MapPin" 
            size={20} 
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        {/* Property Type Search */}
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Property type, features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        {/* Search Button */}
        <Button
          variant="default"
          onClick={handleSearch}
          iconName="Search"
          iconPosition="left"
          className="md:px-8"
        >
          <span className="hidden md:inline">Search</span>
        </Button>
      </div>
      {/* Search Suggestions */}
      {showSuggestions && (suggestions?.length > 0 || recentSearches?.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-modal z-50 max-h-80 overflow-y-auto">
          {suggestions?.length > 0 && (
            <div className="p-3">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Suggestions</h4>
              {suggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="flex items-center w-full px-3 py-2 text-left hover:bg-muted rounded-md transition-smooth"
                >
                  <Icon name="MapPin" size={16} className="mr-3 text-muted-foreground" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}

          {recentSearches?.length > 0 && (
            <div className="p-3 border-t border-border">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Recent Searches</h4>
              {recentSearches?.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(search)}
                  className="flex items-center w-full px-3 py-2 text-left hover:bg-muted rounded-md transition-smooth"
                >
                  <Icon name="Clock" size={16} className="mr-3 text-muted-foreground" />
                  <span className="text-sm">{search}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;