import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PropertyDescription = ({ formData, updateFormData, errors }) => {
  const [activeTab, setActiveTab] = useState('description');

  const descriptionTips = [
    "Highlight unique features and selling points",
    "Mention nearby amenities and transport",
    "Include lifestyle benefits",
    "Be honest and accurate",
    "Use descriptive language"
  ];

  const handleDescriptionChange = (e) => {
    const value = e?.target?.value;
    updateFormData('description', value);
  };

  const handleTitleChange = (e) => {
    const value = e?.target?.value;
    updateFormData('title', value);
  };

  const generateSampleDescription = () => {
    const sampleText = `This beautifully presented ${formData?.propertyType || 'property'} offers comfortable living in a sought-after location. Featuring ${formData?.bedrooms || 'multiple'} bedrooms and ${formData?.bathrooms || 'modern'} bathrooms, this property is perfect for ${formData?.bedrooms === '1' ? 'professionals or couples' : 'families or sharers'}.\n\nKey highlights include:\n• Modern kitchen with quality appliances\n• Spacious living areas with natural light\n• Convenient location near shops and transport\n• Well-maintained property with attention to detail\n\nDon't miss this opportunity to secure a quality rental in this desirable area. Contact us today to arrange an inspection.`;
    
    updateFormData('description', sampleText);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Property Description</h3>
      <div className="space-y-6">
        {/* Property Title */}
        <Input
          label="Property Title"
          type="text"
          placeholder="Modern 2BR Apartment in Prime Location"
          value={formData?.title || ''}
          onChange={handleTitleChange}
          error={errors?.title}
          required
          description="Create an engaging title that highlights key features"
          maxLength={100}
        />

        {/* Description Tabs */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              <button
                type="button"
                onClick={() => setActiveTab('description')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-smooth ${
                  activeTab === 'description' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Description
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tips')}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-smooth ${
                  activeTab === 'tips' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Writing Tips
              </button>
            </div>
            
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={generateSampleDescription}
              iconName="Wand2"
              iconPosition="left"
            >
              Generate Sample
            </Button>
          </div>

          {activeTab === 'description' && (
            <div className="space-y-4">
              <div className="relative">
                <textarea
                  placeholder="Describe your property in detail. Include key features, location benefits, and what makes it special..."
                  value={formData?.description || ''}
                  onChange={handleDescriptionChange}
                  rows={12}
                  maxLength={2000}
                  className="w-full px-3 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
                
                <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
                  {(formData?.description || '')?.length}/2000
                </div>
              </div>
              
              {errors?.description && (
                <p className="text-sm text-error">{errors?.description}</p>
              )}
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-3 flex items-center">
                <Icon name="Lightbulb" size={16} className="mr-2 text-warning" />
                Writing Tips for Great Descriptions
              </h4>
              
              <ul className="space-y-2">
                {descriptionTips?.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                <p className="text-sm text-primary-foreground">
                  <strong>Pro Tip:</strong> Properties with detailed, well-written descriptions receive 40% more inquiries than those with basic descriptions.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Keywords */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">
            Keywords & Tags
          </label>
          <Input
            type="text"
            placeholder="modern, renovated, near transport, pet-friendly"
            value={formData?.keywords || ''}
            onChange={(e) => updateFormData('keywords', e?.target?.value)}
            description="Add relevant keywords separated by commas to improve searchability"
          />
        </div>
      </div>
    </div>
  );
};

export default PropertyDescription;