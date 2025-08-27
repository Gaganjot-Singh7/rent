import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PricingSuggestions = ({ formData, updateFormData }) => {
  const [suggestions, setSuggestions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);

  // Mock pricing data
  const mockSuggestions = {
    recommended: 520,
    range: { min: 480, max: 580 },
    marketData: {
      averageRent: 510,
      medianRent: 505,
      totalListings: 47,
      daysOnMarket: 12
    },
    comparableProperties: [
      {
        id: 1,
        address: "456 George Street, Sydney",
        rent: 500,
        bedrooms: formData?.bedrooms || '2',
        bathrooms: formData?.bathrooms || '1',
        distance: 0.3,
        daysListed: 8
      },
      {
        id: 2,
        address: "789 Pitt Street, Sydney",
        rent: 540,
        bedrooms: formData?.bedrooms || '2',
        bathrooms: formData?.bathrooms || '2',
        distance: 0.5,
        daysListed: 15
      },
      {
        id: 3,
        address: "321 Kent Street, Sydney",
        rent: 495,
        bedrooms: formData?.bedrooms || '2',
        bathrooms: formData?.bathrooms || '1',
        distance: 0.7,
        daysListed: 22
      }
    ],
    factors: [
      { factor: 'Property Type', impact: '+$20', description: 'Apartment premium in CBD' },
      { factor: 'Location', impact: '+$50', description: 'Prime Sydney CBD location' },
      { factor: 'Condition', impact: '+$15', description: 'Recently renovated' },
      { factor: 'Amenities', impact: '+$25', description: 'Modern amenities included' }
    ]
  };

  useEffect(() => {
    if (formData?.address?.suburb && formData?.propertyType && formData?.bedrooms) {
      generatePricingSuggestions();
    }
  }, [formData?.address?.suburb, formData?.propertyType, formData?.bedrooms]);

  const generatePricingSuggestions = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSuggestions(mockSuggestions);
      setIsLoading(false);
    }, 2000);
  };

  const applySuggestion = (rentAmount) => {
    updateFormData('weeklyRent', rentAmount?.toString());
    setSelectedSuggestion(rentAmount);
  };

  const getPriceColor = (price) => {
    if (!suggestions) return 'text-foreground';
    
    if (price < suggestions?.range?.min) return 'text-error';
    if (price > suggestions?.range?.max) return 'text-warning';
    return 'text-success';
  };

  const getPriceLabel = (price) => {
    if (!suggestions) return '';
    
    if (price < suggestions?.range?.min) return 'Below Market';
    if (price > suggestions?.range?.max) return 'Above Market';
    if (price === suggestions?.recommended) return 'Recommended';
    return 'Market Range';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">AI Pricing Suggestions</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={generatePricingSuggestions}
          loading={isLoading}
          iconName="RefreshCw"
          iconPosition="left"
        >
          Refresh
        </Button>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Icon name="Loader2" size={32} className="text-primary animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Analyzing market data...</p>
          </div>
        </div>
      ) : suggestions ? (
        <div className="space-y-6">
          {/* Recommended Price */}
          <div className="text-center p-6 bg-primary/5 rounded-lg border border-primary/20">
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary">Recommended Weekly Rent</p>
              <div className="flex items-center justify-center space-x-2">
                <span className="text-3xl font-bold text-foreground">
                  ${suggestions?.recommended}
                </span>
                <span className="text-muted-foreground">/week</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Based on {suggestions?.marketData?.totalListings} similar properties
              </p>
            </div>
            
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => applySuggestion(suggestions?.recommended)}
              className="mt-4"
              iconName="Check"
              iconPosition="left"
            >
              Apply Recommendation
            </Button>
          </div>

          {/* Price Range */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Market Minimum</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-xl font-semibold text-foreground">
                  ${suggestions?.range?.min}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => applySuggestion(suggestions?.range?.min)}
                  className="w-6 h-6"
                >
                  <Icon name="Plus" size={12} />
                </Button>
              </div>
            </div>
            
            <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
              <p className="text-sm text-success mb-1">Sweet Spot</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-xl font-semibold text-foreground">
                  ${suggestions?.recommended}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => applySuggestion(suggestions?.recommended)}
                  className="w-6 h-6"
                >
                  <Icon name="Plus" size={12} />
                </Button>
              </div>
            </div>
            
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Market Maximum</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-xl font-semibold text-foreground">
                  ${suggestions?.range?.max}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => applySuggestion(suggestions?.range?.max)}
                  className="w-6 h-6"
                >
                  <Icon name="Plus" size={12} />
                </Button>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Average Rent</p>
              <p className="text-lg font-semibold text-foreground">
                ${suggestions?.marketData?.averageRent}
              </p>
            </div>
            
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Median Rent</p>
              <p className="text-lg font-semibold text-foreground">
                ${suggestions?.marketData?.medianRent}
              </p>
            </div>
            
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Active Listings</p>
              <p className="text-lg font-semibold text-foreground">
                {suggestions?.marketData?.totalListings}
              </p>
            </div>
            
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-sm text-muted-foreground">Avg. Days Listed</p>
              <p className="text-lg font-semibold text-foreground">
                {suggestions?.marketData?.daysOnMarket}
              </p>
            </div>
          </div>

          {/* Comparable Properties */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Comparable Properties</h4>
            
            <div className="space-y-3">
              {suggestions?.comparableProperties?.map((property) => (
                <div
                  key={property?.id}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">
                      {property?.address}
                    </p>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                      <span>{property?.bedrooms} bed • {property?.bathrooms} bath</span>
                      <span>{property?.distance} km away</span>
                      <span>{property?.daysListed} days listed</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`font-semibold ${getPriceColor(property?.rent)}`}>
                      ${property?.rent}/week
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {getPriceLabel(property?.rent)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Factors */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Pricing Factors</h4>
            
            <div className="space-y-2">
              {suggestions?.factors?.map((factor, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {factor?.factor}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {factor?.description}
                    </p>
                  </div>
                  
                  <span className={`font-semibold text-sm ${
                    factor?.impact?.startsWith('+') ? 'text-success' : 'text-error'
                  }`}>
                    {factor?.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Price Status */}
          {formData?.weeklyRent && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Your Current Price</p>
                  <p className="text-sm text-muted-foreground">
                    {getPriceLabel(parseInt(formData?.weeklyRent))}
                  </p>
                </div>
                
                <div className="text-right">
                  <p className={`text-xl font-bold ${getPriceColor(parseInt(formData?.weeklyRent))}`}>
                    ${formData?.weeklyRent}/week
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12">
          <Icon name="TrendingUp" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">
            Complete property details to get AI-powered pricing suggestions
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={generatePricingSuggestions}
            iconName="Zap"
            iconPosition="left"
          >
            Generate Suggestions
          </Button>
        </div>
      )}
    </div>
  );
};

export default PricingSuggestions;