import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import form components
import FormWizard from './components/FormWizard';
import PropertyBasicsForm from './components/PropertyBasicsForm';
import RentalDetailsForm from './components/RentalDetailsForm';
import AmenitiesForm from './components/AmenitiesForm';
import PropertyDescription from './components/PropertyDescription';
import ImageUpload from './components/ImageUpload';
import LocationMap from './components/LocationMap';
import PricingSuggestions from './components/PricingSuggestions';
import ListingPreview from './components/ListingPreview';

const PropertyListingManagement = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Property basics
    address: {
      street: '',
      suburb: '',
      state: '',
      postcode: '',
      country: 'Australia'
    },
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    parking: '',
    floorArea: '',
    landArea: '',
    
    // Rental details
    weeklyRent: '',
    bondAmount: '',
    availability: {
      type: '',
      date: ''
    },
    minLeaseTerm: '',
    furnishing: '',
    utilitiesIncluded: false,
    internetIncluded: false,
    petsAllowed: false,
    smokingAllowed: false,
    inspectionContact: '',
    inspectionPhone: '',
    
    // Amenities
    amenities: {},
    
    // Description
    title: '',
    description: '',
    keywords: '',
    
    // Images
    images: [],
    
    // Location
    coordinates: null,
    locationNotes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const steps = [
    {
      id: 'basics',
      label: 'Property Basics',
      title: 'Property Information',
      description: 'Enter basic property details including address, type, and size',
      icon: 'Home',
      component: PropertyBasicsForm
    },
    {
      id: 'rental',
      label: 'Rental Details',
      title: 'Rental Information',
      description: 'Set pricing, availability, and lease terms for your property',
      icon: 'DollarSign',
      component: RentalDetailsForm
    },
    {
      id: 'amenities',
      label: 'Amenities',
      title: 'Property Features',
      description: 'Select amenities and features that make your property attractive',
      icon: 'Star',
      component: AmenitiesForm
    },
    {
      id: 'description',
      label: 'Description',
      title: 'Property Description',
      description: 'Write a compelling description to attract potential tenants',
      icon: 'FileText',
      component: PropertyDescription
    },
    {
      id: 'images',
      label: 'Images',
      title: 'Property Photos',
      description: 'Upload high-quality photos to showcase your property',
      icon: 'Camera',
      component: ImageUpload
    },
    {
      id: 'location',
      label: 'Location',
      title: 'Location & Map',
      description: 'Verify property location and add nearby amenities',
      icon: 'MapPin',
      component: LocationMap
    }
  ];

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear related errors
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const validateCurrentStep = () => {
    const currentStepId = steps?.[currentStep]?.id;
    const stepErrors = {};

    switch (currentStepId) {
      case 'basics':
        if (!formData?.address?.street) stepErrors.address = { ...stepErrors?.address, street: 'Street address is required' };
        if (!formData?.address?.suburb) stepErrors.address = { ...stepErrors?.address, suburb: 'Suburb is required' };
        if (!formData?.address?.state) stepErrors.address = { ...stepErrors?.address, state: 'State is required' };
        if (!formData?.address?.postcode) stepErrors.address = { ...stepErrors?.address, postcode: 'Postcode is required' };
        if (!formData?.propertyType) stepErrors.propertyType = 'Property type is required';
        if (!formData?.bedrooms) stepErrors.bedrooms = 'Number of bedrooms is required';
        if (!formData?.bathrooms) stepErrors.bathrooms = 'Number of bathrooms is required';
        break;
        
      case 'rental':
        if (!formData?.weeklyRent) stepErrors.weeklyRent = 'Weekly rent is required';
        if (!formData?.bondAmount) stepErrors.bondAmount = 'Bond amount is required';
        if (!formData?.availability?.type) stepErrors.availability = { type: 'Availability is required' };
        if (formData?.availability?.type === 'specific' && !formData?.availability?.date) {
          stepErrors.availability = { ...stepErrors?.availability, date: 'Available date is required' };
        }
        if (!formData?.minLeaseTerm) stepErrors.minLeaseTerm = 'Minimum lease term is required';
        if (!formData?.furnishing) stepErrors.furnishing = 'Furnishing level is required';
        break;
        
      case 'description':
        if (!formData?.title) stepErrors.title = 'Property title is required';
        if (!formData?.description) stepErrors.description = 'Property description is required';
        if (formData?.description && formData?.description?.length < 50) {
          stepErrors.description = 'Description should be at least 50 characters';
        }
        break;
        
      case 'images':
        if (!formData?.images || formData?.images?.length === 0) {
          stepErrors.images = 'At least one property image is required';
        }
        break;
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep() && currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepChange = (stepIndex) => {
    if (stepIndex <= currentStep || validateCurrentStep()) {
      setCurrentStep(stepIndex);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Mock save operation
    setTimeout(() => {
      setIsSaving(false);
      console.log('Draft saved:', formData);
    }, 1500);
  };

  const isCurrentStepValid = () => {
    // For preview purposes, don't validate
    return true;
  };

  const CurrentStepComponent = steps?.[currentStep]?.component;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <main className={`transition-layout ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'} pt-16`}>
        <div className="p-4 lg:p-6">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            <Link to="/landlord-dashboard" className="hover:text-foreground transition-smooth">
              Dashboard
            </Link>
            <Icon name="ChevronRight" size={16} />
            <Link to="/property-listing-management" className="hover:text-foreground transition-smooth">
              Properties
            </Link>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">Add Listing</span>
          </nav>

          {/* Form Wizard */}
          <FormWizard
            currentStep={currentStep}
            totalSteps={steps?.length}
            steps={steps}
            onStepChange={handleStepChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onSave={handleSave}
            isValid={isCurrentStepValid()}
            isSaving={isSaving}
          />

          {/* Main Content */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Form Section */}
            <div className="xl:col-span-2 space-y-6">
              <CurrentStepComponent
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
              />
              
              {/* Pricing Suggestions - Show on rental step */}
              {currentStep === 1 && (
                <PricingSuggestions
                  formData={formData}
                  updateFormData={updateFormData}
                />
              )}
            </div>

            {/* Preview Section */}
            <div className="xl:col-span-1">
              <ListingPreview formData={formData} />
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="xl:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                iconName="ChevronLeft"
                iconPosition="left"
              >
                Previous
              </Button>

              <div className="flex items-center space-x-2">
                {steps?.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-smooth ${
                      index === currentStep ? 'bg-primary' : 
                      index < currentStep ? 'bg-success' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>

              {currentStep === steps?.length - 1 ? (
                <Button
                  variant="default"
                  onClick={() => console.log('Publish listing')}
                  disabled={!isCurrentStepValid()}
                  iconName="Send"
                  iconPosition="left"
                >
                  Publish
                </Button>
              ) : (
                <Button
                  variant="default"
                  onClick={handleNext}
                  disabled={!isCurrentStepValid()}
                  iconName="ChevronRight"
                  iconPosition="right"
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PropertyListingManagement;