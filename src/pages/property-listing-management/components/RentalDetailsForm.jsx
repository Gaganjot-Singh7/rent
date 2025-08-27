import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const RentalDetailsForm = ({ formData, updateFormData, errors }) => {
  const leaseTermOptions = [
    { value: '6', label: '6 months' },
    { value: '12', label: '12 months' },
    { value: '18', label: '18 months' },
    { value: '24', label: '24 months' },
    { value: 'flexible', label: 'Flexible' }
  ];

  const availabilityOptions = [
    { value: 'immediate', label: 'Available Now' },
    { value: 'specific', label: 'Specific Date' }
  ];

  const furnishingOptions = [
    { value: 'unfurnished', label: 'Unfurnished' },
    { value: 'semi-furnished', label: 'Semi-furnished' },
    { value: 'fully-furnished', label: 'Fully Furnished' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Rental Details</h3>
      <div className="space-y-6">
        {/* Pricing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Input
            label="Weekly Rent (AUD)"
            type="number"
            placeholder="450"
            value={formData?.weeklyRent || ''}
            onChange={(e) => updateFormData('weeklyRent', e?.target?.value)}
            error={errors?.weeklyRent}
            required
            description="Rent amount per week in Australian dollars"
          />
          
          <Input
            label="Bond Amount (AUD)"
            type="number"
            placeholder="1800"
            value={formData?.bondAmount || ''}
            onChange={(e) => updateFormData('bondAmount', e?.target?.value)}
            error={errors?.bondAmount}
            required
            description="Security deposit amount (usually 4 weeks rent)"
          />
        </div>

        {/* Availability */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Select
            label="Availability"
            options={availabilityOptions}
            value={formData?.availability?.type || ''}
            onChange={(value) => updateFormData('availability', { ...formData?.availability, type: value })}
            error={errors?.availability?.type}
            required
            placeholder="Select availability"
          />
          
          {formData?.availability?.type === 'specific' && (
            <Input
              label="Available Date"
              type="date"
              value={formData?.availability?.date || ''}
              onChange={(e) => updateFormData('availability', { ...formData?.availability, date: e?.target?.value })}
              error={errors?.availability?.date}
              required
            />
          )}
        </div>

        {/* Lease Terms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Select
            label="Minimum Lease Term"
            options={leaseTermOptions}
            value={formData?.minLeaseTerm || ''}
            onChange={(value) => updateFormData('minLeaseTerm', value)}
            error={errors?.minLeaseTerm}
            required
            placeholder="Select minimum lease term"
          />
          
          <Select
            label="Furnishing"
            options={furnishingOptions}
            value={formData?.furnishing || ''}
            onChange={(value) => updateFormData('furnishing', value)}
            error={errors?.furnishing}
            required
            placeholder="Select furnishing level"
          />
        </div>

        {/* Additional Costs */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Additional Costs</h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-3">
              <Checkbox
                label="Utilities Included"
                checked={formData?.utilitiesIncluded || false}
                onChange={(e) => updateFormData('utilitiesIncluded', e?.target?.checked)}
                description="Electricity, gas, water included in rent"
              />
              
              <Checkbox
                label="Internet Included"
                checked={formData?.internetIncluded || false}
                onChange={(e) => updateFormData('internetIncluded', e?.target?.checked)}
                description="High-speed internet included"
              />
            </div>
            
            <div className="space-y-3">
              <Checkbox
                label="Pets Allowed"
                checked={formData?.petsAllowed || false}
                onChange={(e) => updateFormData('petsAllowed', e?.target?.checked)}
                description="Pets welcome with approval"
              />
              
              <Checkbox
                label="Smoking Allowed"
                checked={formData?.smokingAllowed || false}
                onChange={(e) => updateFormData('smokingAllowed', e?.target?.checked)}
                description="Smoking permitted on property"
              />
            </div>
          </div>
        </div>

        {/* Inspection Times */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Inspection Availability</h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Input
              label="Inspection Contact"
              type="text"
              placeholder="Property Manager Name"
              value={formData?.inspectionContact || ''}
              onChange={(e) => updateFormData('inspectionContact', e?.target?.value)}
              error={errors?.inspectionContact}
              description="Name of person handling inspections"
            />
            
            <Input
              label="Contact Phone"
              type="tel"
              placeholder="0412 345 678"
              value={formData?.inspectionPhone || ''}
              onChange={(e) => updateFormData('inspectionPhone', e?.target?.value)}
              error={errors?.inspectionPhone}
              description="Phone number for inspection bookings"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentalDetailsForm;