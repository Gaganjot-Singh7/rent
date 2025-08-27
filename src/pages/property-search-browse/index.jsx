import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import SearchBar from './components/SearchBar';
import FilterChips from './components/FilterChips';
import PropertyCard from './components/PropertyCard';
import FilterPanel from './components/FilterPanel';
import MapView from './components/MapView';
import SortDropdown from './components/SortDropdown';
import SavedSearches from './components/SavedSearches';

const PropertySearchBrowse = () => {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [showSavedSearches, setShowSavedSearches] = useState(false);
  const [currentSort, setCurrentSort] = useState('relevance');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [filters, setFilters] = useState({
    priceRange: { min: 0, max: 5000 },
    bedrooms: '',
    bathrooms: '',
    propertyType: '',
    amenities: [],
    petFriendly: false,
    furnished: false,
    parking: false,
    radius: 10
  });

  const [searchParams, setSearchParams] = useState({
    query: '',
    location: 'Melbourne CBD'
  });

  // Mock properties data
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Modern 2BR Apartment with City Views",
      address: "123 Collins Street, Melbourne VIC 3000",
      price: 650,
      rentPeriod: "week",
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      propertyType: "Apartment",
      availability: "available",
      availableDate: "2025-01-15",
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560449752-2dd9b55c3b5d?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop"
      ],
      amenities: ["Air Conditioning", "Balcony", "Gym", "Pool"],
      hasVirtualTour: true,
      featured: true,
      isSaved: false,
      distance: 0.5,
      coordinates: { lat: -37.8136, lng: 144.9631 }
    },
    {
      id: 2,
      title: "Charming Victorian House in Richmond",
      address: "456 Swan Street, Richmond VIC 3121",
      price: 850,
      rentPeriod: "week",
      bedrooms: 3,
      bathrooms: 2,
      parking: 2,
      propertyType: "House",
      availability: "available",
      availableDate: "2025-02-01",
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop"
      ],
      amenities: ["Garden", "Parking", "Dishwasher", "Laundry"],
      hasVirtualTour: false,
      featured: false,
      isSaved: true,
      distance: 3.2,
      coordinates: { lat: -37.8197, lng: 144.9944 }
    },
    {
      id: 3,
      title: "Luxury Studio in South Yarra",
      address: "789 Toorak Road, South Yarra VIC 3141",
      price: 450,
      rentPeriod: "week",
      bedrooms: 1,
      bathrooms: 1,
      parking: 0,
      propertyType: "Studio",
      availability: "pending",
      availableDate: "2025-01-20",
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
      ],
      amenities: ["Air Conditioning", "Internet", "Security"],
      hasVirtualTour: true,
      featured: false,
      isSaved: false,
      distance: 2.1,
      coordinates: { lat: -37.8397, lng: 144.9911 }
    },
    {
      id: 4,
      title: "Spacious 4BR Townhouse in Carlton",
      address: "321 Lygon Street, Carlton VIC 3053",
      price: 1200,
      rentPeriod: "week",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      propertyType: "Townhouse",
      availability: "available",
      availableDate: "2025-01-10",
      images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
      ],
      amenities: ["Garden", "Parking", "Laundry", "Internet"],
      hasVirtualTour: false,
      featured: true,
      isSaved: false,
      distance: 1.8,
      coordinates: { lat: -37.7963, lng: 144.9614 }
    },
    {
      id: 5,
      title: "Waterfront Apartment in Docklands",
      address: "555 Collins Street, Docklands VIC 3008",
      price: 750,
      rentPeriod: "week",
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      propertyType: "Apartment",
      availability: "available",
      availableDate: "2025-02-15",
      images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop"
      ],
      amenities: ["Pool", "Gym", "Balcony", "Security"],
      hasVirtualTour: true,
      featured: false,
      isSaved: false,
      distance: 1.2,
      coordinates: { lat: -37.8183, lng: 144.9536 }
    },
    {
      id: 6,
      title: "Cozy 1BR Unit in Fitzroy",
      address: "123 Brunswick Street, Fitzroy VIC 3065",
      price: 380,
      rentPeriod: "week",
      bedrooms: 1,
      bathrooms: 1,
      parking: 0,
      propertyType: "Apartment",
      availability: "available",
      availableDate: "2025-01-25",
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
      ],
      amenities: ["Internet", "Laundry"],
      hasVirtualTour: false,
      featured: false,
      isSaved: true,
      distance: 2.5,
      coordinates: { lat: -37.7982, lng: 144.9784 }
    }
  ]);

  const [filteredProperties, setFilteredProperties] = useState(properties);

  // Filter and sort properties
  useEffect(() => {
    let filtered = [...properties];

    // Apply filters
    if (filters?.priceRange?.min > 0 || filters?.priceRange?.max < 5000) {
      filtered = filtered?.filter(p => 
        p?.price >= filters?.priceRange?.min && p?.price <= filters?.priceRange?.max
      );
    }

    if (filters?.bedrooms) {
      filtered = filtered?.filter(p => p?.bedrooms >= filters?.bedrooms);
    }

    if (filters?.bathrooms) {
      filtered = filtered?.filter(p => p?.bathrooms >= filters?.bathrooms);
    }

    if (filters?.propertyType) {
      filtered = filtered?.filter(p => p?.propertyType === filters?.propertyType);
    }

    if (filters?.amenities?.length > 0) {
      filtered = filtered?.filter(p => 
        filters?.amenities?.some(amenity => p?.amenities?.includes(amenity))
      );
    }

    if (filters?.petFriendly) {
      filtered = filtered?.filter(p => p?.amenities?.includes('Pet Friendly'));
    }

    if (filters?.furnished) {
      filtered = filtered?.filter(p => p?.amenities?.includes('Furnished'));
    }

    if (filters?.parking) {
      filtered = filtered?.filter(p => p?.parking > 0);
    }

    // Apply sorting
    switch (currentSort) {
      case 'price-low':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'date-new':
        filtered?.sort((a, b) => new Date(b.availableDate) - new Date(a.availableDate));
        break;
      case 'date-old':
        filtered?.sort((a, b) => new Date(a.availableDate) - new Date(b.availableDate));
        break;
      case 'distance':
        filtered?.sort((a, b) => a?.distance - b?.distance);
        break;
      case 'bedrooms':
        filtered?.sort((a, b) => b?.bedrooms - a?.bedrooms);
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredProperties(filtered);
  }, [filters, currentSort, properties]);

  const handleSearch = (params) => {
    setSearchParams(params);
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleLocationSearch = (location) => {
    setSearchParams(prev => ({ ...prev, location }));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRemoveFilter = (filterKey) => {
    setFilters(prev => {
      const updated = { ...prev };
      if (Array.isArray(updated?.[filterKey])) {
        updated[filterKey] = [];
      } else if (typeof updated?.[filterKey] === 'object') {
        updated[filterKey] = { min: 0, max: 5000 };
      } else {
        updated[filterKey] = '';
      }
      return updated;
    });
  };

  const handleClearAllFilters = () => {
    setFilters({
      priceRange: { min: 0, max: 5000 },
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
      amenities: [],
      petFriendly: false,
      furnished: false,
      parking: false,
      radius: 10
    });
  };

  const handleSaveProperty = (propertyId) => {
    setProperties(prev => 
      prev?.map(p => 
        p?.id === propertyId ? { ...p, isSaved: true } : p
      )
    );
  };

  const handleUnsaveProperty = (propertyId) => {
    setProperties(prev => 
      prev?.map(p => 
        p?.id === propertyId ? { ...p, isSaved: false } : p
      )
    );
  };

  const handleCreateAlert = (alertData) => {
    console.log('Creating search alert:', alertData);
  };

  const loadMoreProperties = () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    // Simulate loading more properties
    setTimeout(() => {
      setLoading(false);
      setHasMore(false); // For demo, stop loading after first attempt
    }, 1000);
  };

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement?.scrollTop
        >= document.documentElement?.offsetHeight - 1000
      ) {
        loadMoreProperties();
      }
    };

    if (viewMode === 'list') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [viewMode, loading, hasMore]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Property Search & Browse - RentSync</title>
        <meta name="description" content="Find your perfect rental property in Melbourne. Browse apartments, houses, and more with advanced filters and map view." />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Search Section */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <SearchBar
              onSearch={handleSearch}
              onLocationSearch={handleLocationSearch}
            />
          </div>
        </div>

        {/* Filter Chips */}
        <div className="bg-muted/50 border-b border-border">
          <div className="container mx-auto px-4 py-3">
            <FilterChips
              activeFilters={filters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAllFilters}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar - Desktop Only */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                <FilterPanel
                  isOpen={true}
                  onClose={() => {}}
                  filters={filters}
                  onFiltersChange={handleFilterChange}
                  onApplyFilters={handleFilterChange}
                  onClearFilters={handleClearAllFilters}
                />
                
                <SavedSearches
                  onCreateAlert={handleCreateAlert}
                />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {/* Controls Bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <h1 className="text-2xl font-bold text-foreground">
                    Properties in {searchParams?.location}
                  </h1>
                  <span className="text-muted-foreground">
                    {filteredProperties?.length} results
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    onClick={() => setIsFilterPanelOpen(true)}
                    iconName="Filter"
                    iconPosition="left"
                    className="lg:hidden"
                  >
                    Filters
                  </Button>

                  {/* Saved Searches Button - Mobile */}
                  <Button
                    variant="outline"
                    onClick={() => setShowSavedSearches(true)}
                    iconName="Bookmark"
                    iconPosition="left"
                    className="lg:hidden"
                  >
                    Saved
                  </Button>

                  {/* Sort Dropdown */}
                  <SortDropdown
                    currentSort={currentSort}
                    onSortChange={setCurrentSort}
                  />

                  {/* View Toggle */}
                  <div className="flex border border-border rounded-lg overflow-hidden">
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className="rounded-none"
                    >
                      <Icon name="List" size={16} />
                    </Button>
                    <Button
                      variant={viewMode === 'map' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('map')}
                      className="rounded-none"
                    >
                      <Icon name="Map" size={16} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content */}
              {viewMode === 'list' ? (
                <div className="space-y-6">
                  {/* Property Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProperties?.map((property) => (
                      <PropertyCard
                        key={property?.id}
                        property={property}
                        onSave={handleSaveProperty}
                        onUnsave={handleUnsaveProperty}
                      />
                    ))}
                  </div>

                  {/* Loading Skeleton */}
                  {loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {[...Array(6)]?.map((_, index) => (
                        <div key={index} className="bg-card rounded-lg border border-border overflow-hidden animate-pulse">
                          <div className="h-48 bg-muted"></div>
                          <div className="p-4 space-y-3">
                            <div className="h-4 bg-muted rounded w-3/4"></div>
                            <div className="h-3 bg-muted rounded w-1/2"></div>
                            <div className="flex space-x-4">
                              <div className="h-3 bg-muted rounded w-16"></div>
                              <div className="h-3 bg-muted rounded w-16"></div>
                              <div className="h-3 bg-muted rounded w-16"></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* No Results */}
                  {filteredProperties?.length === 0 && !loading && (
                    <div className="text-center py-12">
                      <Icon name="Search" size={64} className="mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        No properties found
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Try adjusting your search criteria or filters
                      </p>
                      <Button
                        variant="outline"
                        onClick={handleClearAllFilters}
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-[600px] lg:h-[700px]">
                  <MapView
                    properties={filteredProperties}
                    selectedProperty={selectedProperty}
                    onPropertySelect={setSelectedProperty}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filter Panel */}
        <FilterPanel
          isOpen={isFilterPanelOpen}
          onClose={() => setIsFilterPanelOpen(false)}
          filters={filters}
          onFiltersChange={handleFilterChange}
          onApplyFilters={handleFilterChange}
          onClearFilters={handleClearAllFilters}
          className="lg:hidden"
        />

        {/* Mobile Saved Searches */}
        {showSavedSearches && (
          <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
            <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-lg shadow-modal max-h-[80vh] overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground">Saved Searches</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSavedSearches(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              <div className="p-4 overflow-y-auto">
                <SavedSearches
                  onCreateAlert={handleCreateAlert}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PropertySearchBrowse;