import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FormWizard = ({ 
  currentStep, 
  totalSteps, 
  steps, 
  onStepChange, 
  onNext, 
  onPrevious, 
  onSave,
  isValid,
  isSaving 
}) => {
  const getStepIcon = (step, index) => {
    if (index < currentStep) return 'Check';
    if (index === currentStep) return step?.icon;
    return step?.icon;
  };

  const getStepStatus = (index) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'active';
    return 'pending';
  };

  const getStepStyles = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground border-success';
      case 'active':
        return 'bg-primary text-primary-foreground border-primary';
      case 'pending':
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {steps?.[currentStep]?.title || 'Property Listing'}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Step {currentStep + 1} of {totalSteps}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onSave}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
          >
            Save Draft
          </Button>
        </div>
      </div>
      {/* Progress Steps */}
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-6 right-6 h-0.5 bg-border">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
          />
        </div>

        {/* Step Indicators */}
        <div className="relative flex justify-between">
          {steps?.map((step, index) => {
            const status = getStepStatus(index);
            const isClickable = index <= currentStep;
            
            return (
              <div key={index} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => isClickable && onStepChange(index)}
                  disabled={!isClickable}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-smooth ${
                    getStepStyles(status)
                  } ${isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}`}
                >
                  <Icon 
                    name={getStepIcon(step, index)} 
                    size={20} 
                  />
                </button>
                <div className="mt-3 text-center max-w-24">
                  <p className={`text-xs font-medium ${
                    status === 'active' ? 'text-primary' : 
                    status === 'completed'? 'text-success' : 'text-muted-foreground'
                  }`}>
                    {step?.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Step Description */}
      {steps?.[currentStep]?.description && (
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground">
            {steps?.[currentStep]?.description}
          </p>
        </div>
      )}
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
        <Button
          type="button"
          variant="outline"
          onClick={onPrevious}
          disabled={currentStep === 0}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>

        <div className="flex items-center space-x-2">
          {currentStep === totalSteps - 1 ? (
            <Button
              type="button"
              variant="default"
              onClick={() => console.log('Publish listing')}
              disabled={!isValid}
              iconName="Send"
              iconPosition="left"
            >
              Publish Listing
            </Button>
          ) : (
            <Button
              type="button"
              variant="default"
              onClick={onNext}
              disabled={!isValid}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next Step
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormWizard;