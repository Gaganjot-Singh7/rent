import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import UserTypeSelector from './UserTypeSelector';
import DocumentUpload from './DocumentUpload';

const RegisterForm = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    userType: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToMarketing: false
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const totalSteps = 3;

  const handleChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleUserTypeChange = (type) => {
    setFormData(prev => ({ ...prev, userType: type }));
    if (errors?.userType) {
      setErrors(prev => ({ ...prev, userType: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.userType) {
        newErrors.userType = 'Please select your user type';
      }
      if (!formData?.firstName?.trim()) {
        newErrors.firstName = 'First name is required';
      }
      if (!formData?.lastName?.trim()) {
        newErrors.lastName = 'Last name is required';
      }
      if (!formData?.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData?.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^(\+61|0)[2-9]\d{8}$/?.test(formData?.phone?.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid Australian phone number';
      }
    }

    if (step === 2) {
      if (!formData?.password) {
        newErrors.password = 'Password is required';
      } else if (formData?.password?.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/?.test(formData?.password)) {
        newErrors.password = 'Password must contain uppercase, lowercase, and number';
      }
      if (!formData?.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!formData?.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the terms and conditions';
      }
    }

    if (step === 3) {
      if (uploadedFiles?.length === 0) {
        newErrors.documents = 'Please upload at least one identity document';
      }
    }

    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateStep(currentStep);
    
    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const newErrors = validateStep(currentStep);

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Navigate based on user type
      if (formData?.userType === 'landlord') {
        navigate('/landlord-dashboard');
      } else {
        navigate('/tenant-dashboard');
      }

      if (onSubmit) {
        onSubmit({ ...formData, documents: uploadedFiles });
      }
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <UserTypeSelector
              selectedType={formData?.userType}
              onTypeChange={handleUserTypeChange}
            />
            {errors?.userType && (
              <p className="text-sm text-error">{errors?.userType}</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData?.firstName}
                onChange={handleChange}
                error={errors?.firstName}
                required
              />
              <Input
                label="Last Name"
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData?.lastName}
                onChange={handleChange}
                error={errors?.lastName}
                required
              />
            </div>
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData?.email}
              onChange={handleChange}
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              placeholder="0412 345 678"
              value={formData?.phone}
              onChange={handleChange}
              error={errors?.phone}
              description="Australian mobile or landline number"
              required
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={formData?.password}
              onChange={handleChange}
              error={errors?.password}
              description="Must be at least 8 characters with uppercase, lowercase, and number"
              required
            />
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData?.confirmPassword}
              onChange={handleChange}
              error={errors?.confirmPassword}
              required
            />
            <div className="space-y-4">
              <Checkbox
                label="I agree to the Terms of Service and Privacy Policy"
                name="agreeToTerms"
                checked={formData?.agreeToTerms}
                onChange={handleChange}
                error={errors?.agreeToTerms}
                required
              />

              <Checkbox
                label="I would like to receive marketing emails and updates"
                name="agreeToMarketing"
                checked={formData?.agreeToMarketing}
                onChange={handleChange}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <DocumentUpload
              onFileUpload={setUploadedFiles}
              uploadedFiles={uploadedFiles}
            />
            {errors?.documents && (
              <p className="text-sm text-error">{errors?.documents}</p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {Array.from({ length: totalSteps }, (_, index) => (
          <React.Fragment key={index}>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-smooth ${
                index + 1 <= currentStep
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>
              <span className={`ml-2 text-sm font-medium hidden sm:block ${
                index + 1 <= currentStep ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {index === 0 && 'Details'}
                {index === 1 && 'Security'}
                {index === 2 && 'Verification'}
              </span>
            </div>
            {index < totalSteps - 1 && (
              <div className={`flex-1 h-0.5 mx-4 transition-smooth ${
                index + 1 < currentStep ? 'bg-primary' : 'bg-border'
              }`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        {renderStep()}

        {errors?.submit && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4">
            <p className="text-sm text-error">{errors?.submit}</p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              type="button"
              variant="default"
              onClick={handleNext}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              variant="default"
              loading={isLoading}
              iconName="UserPlus"
              iconPosition="left"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;