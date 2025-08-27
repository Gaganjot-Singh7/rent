import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PropertyBasicsForm = ({ formData, updateFormData, errors }) => {
  const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'studio', label: 'Studio' },
    { value: 'duplex', label: 'Duplex' },
    { value: 'villa', label: 'Villa' }
  ];

  const bedroomOptions = [
    { value: '0', label: 'Studio' },
    { value: '1', label: '1 Bedroom' },
    { value: '2', label: '2 Bedrooms' },
    { value: '3', label: '3 Bedrooms' },
    { value: '4', label: '4 Bedrooms' },
    { value: '5', label: '5+ Bedrooms' }
  ];

  const bathroomOptions = [
    { value: '1', label: '1 Bathroom' },
    { value: '1.5', label: '1.5 Bathrooms' },
    { value: '2', label: '2 Bathrooms' },
    { value: '2.5', label: '2.5 Bathrooms' },
    { value: '3', label: '3 Bathrooms' },
    { value: '3.5', label: '3.5 Bathrooms' },
    { value: '4', label: '4+ Bathrooms' }
  ];

  const parkingOptions = [
    { value: '0', label: 'No Parking' },
    { value: '1', label: '1 Space' },
    { value: '2', label: '2 Spaces' },
    { value: '3', label: '3 Spaces' },
    { value: '4', label: '4+ Spaces' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Property Basics</h3>
      <div className="space-y-6">
        {/* Property Address */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            label="Street Address"
            type="text"
            placeholder="123 Main Street"
            value={formData?.address?.street || ''}
            onChange={(e) => updateFormData('address', { ...formData?.address, street: e?.target?.value })}
            error={errors?.address?.street}
            required
            className="lg:col-span-2"
          />
          
          <Input
            label="Suburb"
            type="text"
            placeholder="Sydney"
            value={formData?.address?.suburb || ''}
            onChange={(e) => updateFormData('address', { ...formData?.address, suburb: e?.target?.value })}
            error={errors?.address?.suburb}
            required
          />
          
          <Input
            label="State"
            type="text"
            placeholder="NSW"
            value={formData?.address?.state || ''}
            onChange={(e) => updateFormData('address', { ...formData?.address, state: e?.target?.value })}
            error={errors?.address?.state}
            required
          />
          
          <Input
            label="Postcode"
            type="text"
            placeholder="2000"
            value={formData?.address?.postcode || ''}
            onChange={(e) => updateFormData('address', { ...formData?.address, postcode: e?.target?.value })}
            error={errors?.address?.postcode}
            required
          />
          
          <Input
            label="Country"
            type="text"
            placeholder="Australia"
            value={formData?.address?.country || 'Australia'}
            onChange={(e) => updateFormData('address', { ...formData?.address, country: e?.target?.value })}
            error={errors?.address?.country}
            required
          />
        </div>

        {/* Property Type and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Select
            label="Property Type"
            options={propertyTypes}
            value={formData?.propertyType || ''}
            onChange={(value) => updateFormData('propertyType', value)}
            error={errors?.propertyType}
            required
            placeholder="Select property type"
          />
          
          <Select
            label="Bedrooms"
            options={bedroomOptions}
            value={formData?.bedrooms || ''}
            onChange={(value) => updateFormData('bedrooms', value)}
            error={errors?.bedrooms}
            required
            placeholder="Select bedrooms"
          />
          
          <Select
            label="Bathrooms"
            options={bathroomOptions}
            value={formData?.bathrooms || ''}
            onChange={(value) => updateFormData('bathrooms', value)}
            error={errors?.bathrooms}
            required
            placeholder="Select bathrooms"
          />
          
          <Select
            label="Parking Spaces"
            options={parkingOptions}
            value={formData?.parking || ''}
            onChange={(value) => updateFormData('parking', value)}
            error={errors?.parking}
            placeholder="Select parking"
          />
        </div>

        {/* Property Size */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            label="Floor Area (sqm)"
            type="number"
            placeholder="120"
            value={formData?.floorArea || ''}
            onChange={(e) => updateFormData('floorArea', e?.target?.value)}
            error={errors?.floorArea}
            description="Internal floor area in square meters"
          />
          
          <Input
            label="Land Area (sqm)"
            type="number"
            placeholder="500"
            value={formData?.landArea || ''}
            onChange={(e) => updateFormData('landArea', e?.target?.value)}
            error={errors?.landArea}
            description="Total land area (for houses/townhouses)"
          />
        </div>
      </div>
    </div>
  );
};

export default PropertyBasicsForm;