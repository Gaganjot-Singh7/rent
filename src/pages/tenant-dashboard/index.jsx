import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import NotificationSystem from '../../components/ui/NotificationSystem';
import PropertyCard from './components/PropertyCard';
import PaymentStatusCard from './components/PaymentStatusCard';
import PaymentHistoryCard from './components/PaymentHistoryCard';
import MaintenanceRequestsCard from './components/MaintenanceRequestsCard';
import DocumentVaultCard from './components/DocumentVaultCard';
import RecentActivityCard from './components/RecentActivityCard';
import QuickActionsCard from './components/QuickActionsCard';
import MobileBottomNav from './components/MobileBottomNav';

const TenantDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock data for tenant dashboard
  const mockProperty = {
    id: 1,
    address: "123 Collins Street, Melbourne VIC 3000",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    rent: 2800,
    leaseStart: "01/03/2024",
    leaseEnd: "28/02/2025",
    type: "2 Bedroom Apartment"
  };

  const mockLandlord = {
    id: 1,
    name: "Sarah Johnson",
    role: "Property Manager",
    phone: "+61 3 9123 4567",
    email: "sarah.johnson@rentals.com.au",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg"
  };

  const mockPaymentStatus = {
    status: 'due', // 'paid', 'due', 'overdue\'nextDueDate: \'01/01/2025',
    amount: 2800
  };

  const mockPaymentHistory = [
    {
      id: 1,
      amount: 2800,
      date: '2024-12-01',
      status: 'completed',
      method: 'Bank Transfer',
      reference: 'PAY-2024-12-001'
    },
    {
      id: 2,
      amount: 2800,
      date: '2024-11-01',
      status: 'completed',
      method: 'Credit Card',
      reference: 'PAY-2024-11-001'
    },
    {
      id: 3,
      amount: 2800,
      date: '2024-10-01',
      status: 'completed',
      method: 'Bank Transfer',
      reference: 'PAY-2024-10-001'
    },
    {
      id: 4,
      amount: 2800,
      date: '2024-09-01',
      status: 'completed',
      method: 'Direct Debit',
      reference: 'PAY-2024-09-001'
    },
    {
      id: 5,
      amount: 2800,
      date: '2024-08-01',
      status: 'completed',
      method: 'Bank Transfer',
      reference: 'PAY-2024-08-001'
    }
  ];

  const mockMaintenanceRequests = [
    {
      id: 'MR-2024-001',
      title: 'Kitchen Faucet Leak',
      description: 'The kitchen faucet has been dripping continuously for the past week. Water pressure seems low as well.',
      status: 'in-progress',
      priority: 'medium',
      createdAt: '2024-12-20',
      assignedTo: 'Mike Thompson',
      location: 'Kitchen',
      images: [
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'MR-2024-002',
      title: 'Air Conditioning Not Working',
      description: 'The air conditioning unit in the living room stopped working yesterday. No cold air coming out.',
      status: 'pending',
      priority: 'high',
      createdAt: '2024-12-25',
      assignedTo: null,
      location: 'Living Room',
      images: [
        'https://images.unsplash.com/photo-1631545806609-c4b4b3b4b3b4?w=400&h=300&fit=crop'
      ]
    },
    {
      id: 'MR-2024-003',
      title: 'Bathroom Light Bulb Replacement',
      description: 'Light bulb in the main bathroom needs replacement.',
      status: 'completed',
      priority: 'low',
      createdAt: '2024-12-15',
      assignedTo: 'David Wilson',
      location: 'Bathroom',
      images: []
    }
  ];

  const mockDocuments = [
    {
      id: 1,
      name: 'Lease Agreement - 123 Collins Street.pdf',
      type: 'lease',
      size: 2456789,
      uploadedAt: '2024-03-01',
      downloadUrl: '#'
    },
    {
      id: 2,
      name: 'Rent Receipt - December 2024.pdf',
      type: 'receipt',
      size: 156789,
      uploadedAt: '2024-12-01',
      downloadUrl: '#'
    },
    {
      id: 3,
      name: 'Property Inspection Report.pdf',
      type: 'inspection',
      size: 3456789,
      uploadedAt: '2024-11-15',
      downloadUrl: '#'
    },
    {
      id: 4,
      name: 'Rental Insurance Policy.pdf',
      type: 'insurance',
      size: 1234567,
      uploadedAt: '2024-03-05',
      downloadUrl: '#'
    },
    {
      id: 5,
      name: 'Move-in Checklist.pdf',
      type: 'inspection',
      size: 987654,
      uploadedAt: '2024-03-01',
      downloadUrl: '#'
    },
    {
      id: 6,
      name: 'Maintenance Notice - Kitchen.pdf',
      type: 'notice',
      size: 234567,
      uploadedAt: '2024-12-20',
      downloadUrl: '#'
    }
  ];

  const mockRecentActivity = [
    {
      id: 1,
      type: 'maintenance',
      title: 'Maintenance Request Updated',
      description: 'Your kitchen faucet repair has been assigned to Mike Thompson',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      actionRequired: false,
      actionable: true
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Reminder',
      description: 'Your rent payment of $2,800 is due in 3 days',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      actionRequired: true,
      actionable: true
    },
    {
      id: 3,
      type: 'message',
      title: 'New Message from Landlord',
      description: 'Sarah Johnson sent you a message about the upcoming inspection',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      actionRequired: false,
      actionable: true
    },
    {
      id: 4,
      type: 'document',
      title: 'Document Uploaded',
      description: 'Maintenance notice for kitchen repairs has been added to your vault',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      actionRequired: false,
      actionable: false
    },
    {
      id: 5,
      type: 'notice',
      title: 'Property Inspection Scheduled',
      description: 'Routine inspection scheduled for January 15, 2025',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      actionRequired: false,
      actionable: true
    },
    {
      id: 6,
      type: 'payment',
      title: 'Payment Processed',
      description: 'Your December rent payment of $2,800 has been processed successfully',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 26), // 26 days ago
      actionRequired: false,
      actionable: false
    }
  ];

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Tenant Dashboard - RentSync</title>
        <meta name="description" content="Manage your rental property, payments, and communicate with your landlord through RentSync tenant dashboard." />
      </Helmet>
      <Header />
      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar 
            isCollapsed={sidebarCollapsed} 
            onToggleCollapse={toggleSidebar}
          />
        </div>

        <main className={`flex-1 transition-layout ${
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
        } mt-16 pb-20 md:pb-6`}>
          <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Welcome back, Alex!
                </h1>
                <p className="text-muted-foreground">
                  Manage your rental, payments, and stay connected with your landlord
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <NotificationSystem />
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Primary Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Property Information */}
                <PropertyCard 
                  property={mockProperty}
                  landlord={mockLandlord}
                />

                {/* Payment Status */}
                <PaymentStatusCard 
                  paymentStatus={mockPaymentStatus?.status}
                  nextDueDate={mockPaymentStatus?.nextDueDate}
                  amount={mockPaymentStatus?.amount}
                />

                {/* Maintenance Requests */}
                <MaintenanceRequestsCard requests={mockMaintenanceRequests} />

                {/* Quick Actions - Mobile Only */}
                <div className="lg:hidden">
                  <QuickActionsCard />
                </div>
              </div>

              {/* Right Column - Secondary Content */}
              <div className="space-y-6">
                {/* Quick Actions - Desktop */}
                <div className="hidden lg:block">
                  <QuickActionsCard />
                </div>

                {/* Payment History */}
                <PaymentHistoryCard payments={mockPaymentHistory} />

                {/* Document Vault */}
                <DocumentVaultCard documents={mockDocuments} />

                {/* Recent Activity */}
                <RecentActivityCard activities={mockRecentActivity} />
              </div>
            </div>
          </div>
        </main>
      </div>
      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default TenantDashboard;