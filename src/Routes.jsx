import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PropertySearchBrowse from './pages/property-search-browse';
import PropertyListingManagement from './pages/property-listing-management';
import LandlordDashboard from './pages/landlord-dashboard';
import UserRegistrationLogin from './pages/user-registration-login';
import TenantDashboard from './pages/tenant-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandlordDashboard />} />
        <Route path="/property-search-browse" element={<PropertySearchBrowse />} />
        <Route path="/property-listing-management" element={<PropertyListingManagement />} />
        <Route path="/landlord-dashboard" element={<LandlordDashboard />} />
        <Route path="/user-registration-login" element={<UserRegistrationLogin />} />
        <Route path="/tenant-dashboard" element={<TenantDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
