import React from 'react';
import { Helmet } from 'react-helmet';
import WelcomeHeader from './components/WelcomeHeader';
import LoginForm from './components/LoginForm';
import TrustSignals from './components/TrustSignals';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Sign In - HelpDesk Mini</title>
        <meta name="description" content="Sign in to your HelpDesk Mini account to manage support tickets and customer inquiries." />
      </Helmet>
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-xl shadow-elevated p-8">
            {/* Welcome Header */}
            <WelcomeHeader />

            {/* Login Form */}
            <LoginForm />

            {/* Trust Signals */}
            <TrustSignals />
          </div>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} HelpDesk Mini. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;