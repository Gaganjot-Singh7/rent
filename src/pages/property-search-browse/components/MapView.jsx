import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const MapView = ({ properties, selectedProperty, onPropertySelect, className = '' }) => {
  const [mapCenter, setMapCenter] = useState({ lat: -37.8136, lng: 144.9631 }); // Melbourne
  const [zoom, setZoom] = useState(12);

  // Mock property markers with clustering
  const createPropertyMarkers = () => {
    return properties?.map(property => ({
      id: property?.id,
      lat: property?.coordinates?.lat,
      lng: property?.coordinates?.lng,
      price: property?.price,
      title: property?.title,
      isSelected: selectedProperty?.id === property?.id
    }));
  };

  const handleMarkerClick = (property) => {
    onPropertySelect?.(property);
    setMapCenter({ lat: property?.coordinates?.lat, lng: property?.coordinates?.lng });
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 1, 8));
  };

  const handleRecenter = () => {
    setMapCenter({ lat: -37.8136, lng: 144.9631 });
    setZoom(12);
  };

  // Generate Google Maps embed URL with markers
  const generateMapUrl = () => {
    const baseUrl = "https://www.google.com/maps/embed/v1/view";
    const apiKey = "demo"; // In real app, use environment variable
    const center = `${mapCenter?.lat},${mapCenter?.lng}`;
    
    return `https://www.google.com/maps?q=${center}&z=${zoom}&output=embed`;
  };

  return (
    <div className={`relative h-full bg-muted rounded-lg overflow-hidden ${className}`}>
      {/* Map Container */}
      <div className="relative w-full h-full">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Property Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={generateMapUrl()}
          className="border-0"
        />

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomIn}
            className="bg-card shadow-card"
          >
            <Icon name="Plus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomOut}
            className="bg-card shadow-card"
          >
            <Icon name="Minus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleRecenter}
            className="bg-card shadow-card"
            title="Recenter map"
          >
            <Icon name="RotateCcw" size={16} />
          </Button>
        </div>

        {/* Property Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {createPropertyMarkers()?.map(marker => (
            <div
              key={marker?.id}
              className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${50 + (marker?.lng - mapCenter?.lng) * 1000}%`,
                top: `${50 + (mapCenter?.lat - marker?.lat) * 1000}%`,
              }}
              onClick={() => handleMarkerClick(marker)}
            >
              <div className={`
                px-2 py-1 rounded-full text-xs font-medium shadow-card transition-smooth
                ${marker?.isSelected 
                  ? 'bg-primary text-primary-foreground scale-110' 
                  : 'bg-card text-foreground hover:bg-primary hover:text-primary-foreground'
                }
              `}>
                ${Math.round(marker?.price / 1000)}k
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-card rounded-lg shadow-card p-3">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-muted-foreground">Pending</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span className="text-muted-foreground">Unavailable</span>
            </div>
          </div>
        </div>

        {/* Property Count */}
        <div className="absolute top-4 left-4 bg-card rounded-lg shadow-card px-3 py-2">
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={16} className="text-primary" />
            <span className="text-sm font-medium">
              {properties?.length} properties
            </span>
          </div>
        </div>
      </div>
      {/* Selected Property Card */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-80 max-w-[calc(100%-2rem)]">
          <div className="bg-card rounded-lg shadow-modal border border-border p-4">
            <div className="flex items-start space-x-3">
              <img
                src={selectedProperty?.images?.[0]}
                alt={selectedProperty?.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground truncate">
                  {selectedProperty?.title}
                </h4>
                <p className="text-sm text-muted-foreground truncate">
                  {selectedProperty?.address}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-bold text-primary">
                    ${selectedProperty?.price}/week
                  </span>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{selectedProperty?.bedrooms} bed</span>
                    <span>{selectedProperty?.bathrooms} bath</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onPropertySelect?.(null)}
                className="flex-shrink-0"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;