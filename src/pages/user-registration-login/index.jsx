import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLogin from './components/SocialLogin';
import TrustSignals from './components/TrustSignals';

const UserRegistrationLogin = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [language, setLanguage] = useState('en');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Simulate social login
  };

  const handleFormSubmit = (data) => {
    console.log('Form submitted:', data);
  };

  const languages = [
    { code: 'en', label: 'English', flag: '🇦🇺' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Building2" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">RentSync</span>
            </Link>

            {/* Language Selector */}
            <div className="flex items-center space-x-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e?.target?.value)}
                className="text-sm border border-border rounded-md px-3 py-1 bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {languages?.map((lang) => (
                  <option key={lang?.code} value={lang?.code}>
                    {lang?.flag} {lang?.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          {/* Welcome Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {activeTab === 'login' ? 'Welcome back' : 'Join RentSync'}
            </h1>
            <p className="text-muted-foreground">
              {activeTab === 'login' ?'Sign in to your account to continue' :'Create your account to get started'
              }
            </p>
          </div>

          {/* Auth Form Container */}
          <div className="bg-card border border-border rounded-lg shadow-card p-6 sm:p-8">
            <AuthTabs activeTab={activeTab} onTabChange={handleTabChange} />

            {activeTab === 'login' ? (
              <LoginForm onSubmit={handleFormSubmit} />
            ) : (
              <RegisterForm onSubmit={handleFormSubmit} />
            )}

            {/* Social Login - Only show for login */}
            {activeTab === 'login' && (
              <div className="mt-6">
                <SocialLogin onSocialLogin={handleSocialLogin} />
              </div>
            )}

            {/* Footer Links */}
            <div className="mt-6 text-center">
              {activeTab === 'login' ? (
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <button
                    onClick={() => setActiveTab('register')}
                    className="text-primary hover:text-primary/80 font-medium transition-smooth"
                  >
                    Create one here
                  </button>
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <button
                    onClick={() => setActiveTab('login')}
                    className="text-primary hover:text-primary/80 font-medium transition-smooth"
                  >
                    Sign in here
                  </button>
                </p>
              )}
            </div>
          </div>

          {/* Trust Signals */}
          <TrustSignals />

          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Need help? Contact our support team
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a
                href="mailto:support@rentsync.com.au"
                className="text-primary hover:text-primary/80 transition-smooth flex items-center space-x-1"
              >
                <Icon name="Mail" size={16} />
                <span>Email Support</span>
              </a>
              <a
                href="tel:1800123456"
                className="text-primary hover:text-primary/80 transition-smooth flex items-center space-x-1"
              >
                <Icon name="Phone" size={16} />
                <span>1800 123 456</span>
              </a>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} RentSync. All rights reserved.
            </p>
            <div className="mt-4 flex justify-center space-x-6 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-smooth">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-smooth">
                Terms of Service
              </Link>
              <Link to="/help" className="text-muted-foreground hover:text-foreground transition-smooth">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserRegistrationLogin;