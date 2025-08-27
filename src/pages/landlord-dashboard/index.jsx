import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationSystem from '../../components/ui/NotificationSystem';
import MetricsCard from './components/MetricsCard';
import PropertyQuickAccess from './components/PropertyQuickAccess';
import DashboardCalendar from './components/DashboardCalendar';
import ActivityFeed from './components/ActivityFeed';
import PerformanceCharts from './components/PerformanceCharts';
import QuickActions from './components/QuickActions';

const LandlordDashboard = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock data for dashboard metrics
  const metricsData = [
    {
      title: "Total Properties",
      value: "24",
      change: "+2",
      changeType: "positive",
      icon: "Building2",
      trend: [12, 15, 18, 20, 22, 24]
    },
    {
      title: "Occupied Units",
      value: "22",
      change: "92%",
      changeType: "positive",
      icon: "Users",
      trend: [18, 19, 20, 21, 22, 22]
    },
    {
      title: "Monthly Income",
      value: "$45,280",
      change: "+12.5%",
      changeType: "positive",
      icon: "DollarSign",
      trend: [35000, 38000, 41000, 43000, 44000, 45280]
    },
    {
      title: "Maintenance Requests",
      value: "8",
      change: "-3",
      changeType: "positive",
      icon: "Wrench",
      trend: [15, 12, 10, 11, 8, 8]
    }
  ];

  // Mock properties data
  const propertiesData = [
    {
      id: 1,
      address: "123 Collins Street, Melbourne",
      type: "Apartment",
      bedrooms: 2,
      status: "occupied",
      rent: 2800,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      address: "456 Chapel Street, South Yarra",
      type: "Townhouse",
      bedrooms: 3,
      status: "vacant",
      rent: 3500,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      address: "789 Brunswick Street, Fitzroy",
      type: "Apartment",
      bedrooms: 1,
      status: "maintenance",
      rent: 2200,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      address: "321 Toorak Road, Toorak",
      type: "House",
      bedrooms: 4,
      status: "occupied",
      rent: 4200,
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      address: "654 High Street, Prahran",
      type: "Apartment",
      bedrooms: 2,
      status: "occupied",
      rent: 2900,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    }
  ];

  // Mock calendar events
  const calendarEvents = [
    {
      id: 1,
      title: "Rent Due - 123 Collins St",
      date: new Date(2025, 7, 1),
      type: "rent"
    },
    {
      id: 2,
      title: "Maintenance - 456 Chapel St",
      date: new Date(2025, 7, 3),
      type: "maintenance"
    },
    {
      id: 3,
      title: "Lease Renewal - 789 Brunswick St",
      date: new Date(2025, 7, 15),
      type: "lease"
    },
    {
      id: 4,
      title: "Property Inspection - 321 Toorak Rd",
      date: new Date(2025, 7, 20),
      type: "inspection"
    },
    {
      id: 5,
      title: "Rent Due - Multiple Properties",
      date: new Date(2025, 7, 28),
      type: "rent"
    }
  ];

  // Mock activity data
  const activitiesData = [
    {
      id: 1,
      type: "payment",
      title: "Rent Payment Received",
      description: "John Smith paid $2,800 for 123 Collins Street",
      property: "123 Collins Street, Melbourne",
      timestamp: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: 2,
      type: "maintenance",
      title: "Maintenance Request Submitted",
      description: "Plumbing issue reported in Unit 2B",
      property: "456 Chapel Street, South Yarra",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2)
    },
    {
      id: 3,
      type: "application",
      title: "New Rental Application",
      description: "Sarah Johnson applied for vacant unit",
      property: "789 Brunswick Street, Fitzroy",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4)
    },
    {
      id: 4,
      type: "lease",
      title: "Lease Agreement Signed",
      description: "Digital signature completed for new tenant",
      property: "321 Toorak Road, Toorak",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24)
    },
    {
      id: 5,
      type: "inspection",
      title: "Property Inspection Completed",
      description: "Quarterly inspection report submitted",
      property: "654 High Street, Prahran",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48)
    }
  ];

  // Mock notifications
  const notificationsData = [
    {
      id: 1,
      type: "payment",
      title: "Overdue Payment Alert",
      message: "Unit 3A rent payment is 5 days overdue",
      priority: "high",
      timestamp: new Date(Date.now() - 1000 * 60 * 60)
    },
    {
      id: 2,
      type: "maintenance",
      title: "Urgent Maintenance Request",
      message: "Water leak reported - requires immediate attention",
      priority: "high",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3)
    },
    {
      id: 3,
      type: "lease",
      title: "Lease Expiry Reminder",
      message: "3 leases expiring within 30 days",
      priority: "medium",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6)
    }
  ];

  // Mock chart data
  const incomeData = [
    { month: 'Feb', income: 38500 },
    { month: 'Mar', income: 41200 },
    { month: 'Apr', income: 39800 },
    { month: 'May', income: 43100 },
    { month: 'Jun', income: 44200 },
    { month: 'Jul', income: 45280 }
  ];

  const occupancyData = [
    { month: 'Feb', occupancy: 85 },
    { month: 'Mar', occupancy: 88 },
    { month: 'Apr', occupancy: 90 },
    { month: 'May', occupancy: 87 },
    { month: 'Jun', occupancy: 92 },
    { month: 'Jul', occupancy: 92 }
  ];

  const expenseData = [
    { name: 'Maintenance', value: 4500 },
    { name: 'Insurance', value: 2800 },
    { name: 'Property Tax', value: 3200 },
    { name: 'Management', value: 1950 },
    { name: 'Utilities', value: 1200 }
  ];

  const handlePropertySelect = (property) => {
    setSelectedProperty(property);
    navigate('/property-listing-management', { state: { selectedProperty: property } });
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    console.log('Selected date:', date);
  };

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleQuickAction = (actionId) => {
    switch (actionId) {
      case 'add-property': navigate('/property-listing-management');
        break;
      case 'generate-report': console.log('Generate report');
        break;
      case 'collect-rent': console.log('Collect rent');
        break;
      case 'tenant-communication': console.log('Tenant communication');
        break;
      case 'schedule-inspection': console.log('Schedule inspection');
        break;
      case 'maintenance-overview': console.log('Maintenance overview');
        break;
      default:
        console.log('Unknown action:', actionId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <main className={`pt-16 transition-layout ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        <div className="p-4 lg:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Landlord Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's an overview of your property portfolio.
              </p>
            </div>
            <div className="hidden lg:block">
              <NotificationSystem />
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                trend={metric?.trend}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Panel - Property Quick Access */}
            <div className="lg:col-span-4">
              <PropertyQuickAccess
                properties={propertiesData}
                onPropertySelect={handlePropertySelect}
              />
            </div>

            {/* Center Panel - Calendar */}
            <div className="lg:col-span-5">
              <DashboardCalendar
                events={calendarEvents}
                onEventClick={handleEventClick}
                onDateSelect={handleDateSelect}
              />
            </div>

            {/* Right Panel - Activity Feed */}
            <div className="lg:col-span-3">
              <ActivityFeed
                activities={activitiesData}
                notifications={notificationsData}
              />
            </div>
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
            <PerformanceCharts
              incomeData={incomeData}
              occupancyData={occupancyData}
              expenseData={expenseData}
            />
          </div>

          {/* Quick Actions */}
          <QuickActions onActionClick={handleQuickAction} />
        </div>
      </main>
    </div>
  );
};

export default LandlordDashboard;