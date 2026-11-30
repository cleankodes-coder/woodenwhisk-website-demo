import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CateringConcierge } from './components/CateringConcierge';
import { DemoProvider } from './context/DemoContext';
import { ManagerAnalyticsPage } from './pages/manager/ManagerAnalyticsPage';
import { ManagerCalendarPage } from './pages/manager/ManagerCalendarPage';
import { ManagerCustomersPage } from './pages/manager/ManagerCustomersPage';
import { ManagerEnquiriesPage } from './pages/manager/ManagerEnquiriesPage';
import { ManagerFollowUpsPage } from './pages/manager/ManagerFollowUpsPage';
import { ManagerNotificationsPage } from './pages/manager/ManagerNotificationsPage';
import { ManagerOrdersPage } from './pages/manager/ManagerOrdersPage';
import { ManagerOverviewPage } from './pages/manager/ManagerOverviewPage';
import { ManagerQuotationsPage } from './pages/manager/ManagerQuotationsPage';
import { ManagerSettingsPage } from './pages/manager/ManagerSettingsPage';
import { AboutPage } from './pages/public/AboutPage';
import { CateringEnquiryPage } from './pages/public/CateringEnquiryPage';
import { CateringPage } from './pages/public/CateringPage';
import { ContactPage } from './pages/public/ContactPage';
import { DemoGuidePage } from './pages/public/DemoGuidePage';
import { FunctionsPage } from './pages/public/FunctionsPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { HomePage } from './pages/public/HomePage';
import { MenuPage } from './pages/public/MenuPage';
import { StaffDashboardPage } from './pages/staff/StaffDashboardPage';

const ScrollToTopAndTitle: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isInternalRoute =
    pathname.startsWith('/staff-demo') || pathname.startsWith('/manager-demo');

  return isInternalRoute ? null : <CateringConcierge />;
};

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <ScrollToTopAndTitle />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/catering" element={<CateringPage />} />
          <Route path="/catering/enquiry" element={<CateringEnquiryPage />} />
          <Route path="/functions" element={<FunctionsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/demo-guide" element={<DemoGuidePage />} />

          {/* Internal Demonstration Routes */}
          <Route path="/staff-demo" element={<StaffDashboardPage />} />
          <Route path="/manager-demo" element={<ManagerOverviewPage />} />
          <Route path="/manager-demo/enquiries" element={<ManagerEnquiriesPage />} />
          <Route path="/manager-demo/quotations" element={<ManagerQuotationsPage />} />
          <Route path="/manager-demo/orders" element={<ManagerOrdersPage />} />
          <Route path="/manager-demo/customers" element={<ManagerCustomersPage />} />
          <Route path="/manager-demo/follow-ups" element={<ManagerFollowUpsPage />} />
          <Route path="/manager-demo/calendar" element={<ManagerCalendarPage />} />
          <Route path="/manager-demo/analytics" element={<ManagerAnalyticsPage />} />
          <Route path="/manager-demo/notifications" element={<ManagerNotificationsPage />} />
          <Route path="/manager-demo/settings" element={<ManagerSettingsPage />} />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </DemoProvider>
  );
}
