import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import DatabaseViewer from './components/DatabaseViewer';
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";

const LoginPage = lazy(() => import('./pages/login'));
const Dashboard = lazy(() => import('./pages/dashboard'));
const TicketList = lazy(() => import('./pages/ticket-list'));
const TicketDetails = lazy(() => import('./pages/ticket-details'));
const TicketCreate = lazy(() => import('./pages/ticket-create'));
const ProfilePage = lazy(() => import('./pages/profile'));
const ReportsPage = lazy(() => import('./pages/reports'));
const SettingsPage = lazy(() => import('./pages/settings'));

const Routes = ({ toggleTheme, currentTheme }) => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <Navbar toggleTheme={toggleTheme} currentTheme={currentTheme} />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>}>
        <div className="min-h-screen flex flex-col">
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ticket-list" element={<TicketList />} />
            <Route path="/ticket-details" element={<TicketDetails />} />
            <Route path="/ticket-create" element={<TicketCreate />} />
            <Route path="/profile" element={<ProfilePage />} />
          <Route path="/database" element={<DatabaseViewer />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
          </RouterRoutes>
          <Footer />
        </div>
      </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
